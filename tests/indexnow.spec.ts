import { execFile } from 'node:child_process';
import { lookup } from 'node:dns/promises';
import { promisify } from 'node:util';
import { test, expect } from '@playwright/test';

const run = promisify(execFile);
const fixtureKey = 'indexnow-integration-fixture-5048';

async function previewOrigin(baseURL: string) {
  const url = new URL(baseURL);
  if (url.hostname === 'localhost') {
    const { address, family } = await lookup(url.hostname);
    url.hostname = family === 6 ? `[${address}]` : address;
  }
  return url.origin;
}

test('production build serves the exact IndexNow verification file', async ({ request }) => {
  test.skip(process.env.INDEXNOW_TEST_BUILD !== '1', 'Requires a production build with the fixture key.');
  const response = await request.get(`/${fixtureKey}.txt`, { maxRedirects: 0 });
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toMatch(/^text\/plain\b/);
  expect(await response.text()).toBe(fixtureKey);
});

test('IndexNow CLI exits nonzero when the key is missing', async () => {
  await expect(run('pnpm', ['run', 'indexnow:submit'], {
    env: { ...process.env, INDEXNOW_KEY: '', VITE_INDEXNOW_KEY: '' },
  })).rejects.toMatchObject({ code: 1, stderr: expect.stringContaining('Missing INDEXNOW_KEY') });
});

test('IndexNow CLI exits nonzero and explains when the live key is missing', async ({ baseURL }) => {
  const missingKey = 'indexnow-integration-missing-5048';
  const origin = await previewOrigin(baseURL!);
  await expect(run('pnpm', ['run', 'indexnow:submit'], {
    env: { ...process.env, INDEXNOW_KEY: missingKey, INDEXNOW_APP_URL: origin },
  })).rejects.toMatchObject({
    code: 1,
    stderr: expect.stringMatching(/Live key file (?:returned HTTP \d+|body does not exactly match)/),
  });
});

for (const status of [200, 202, 403]) {
  test(`IndexNow CLI reports Bing HTTP ${status} without exposing the key`, async ({ baseURL }) => {
    test.skip(process.env.INDEXNOW_TEST_BUILD !== '1', 'Requires a production build with the fixture key.');
    const origin = await previewOrigin(baseURL!);
    const intercept = `
      const realFetch = globalThis.fetch;
      globalThis.fetch = (url, options) => {
        if (url !== 'https://www.bing.com/indexnow') return realFetch(url, options);
        const payload = JSON.parse(options.body);
        const origin = process.env.INDEXNOW_APP_URL;
        if (options.method !== 'POST' || payload.host !== new URL(origin).hostname ||
            payload.key !== process.env.INDEXNOW_KEY ||
            payload.keyLocation !== origin + '/' + payload.key + '.txt' ||
            !payload.urlList.includes(origin + '/') ||
            !payload.urlList.every(url => new URL(url).origin === origin)) {
          throw new Error('Unexpected IndexNow submission payload');
        }
        return Promise.resolve(new Response(null, { status: ${status} }));
      };
    `;
    const submission = run(process.execPath, [
      `--import=data:text/javascript,${encodeURIComponent(intercept)}`,
      '--import=tsx',
      'scripts/submit-indexnow.ts',
    ], {
      env: { ...process.env, INDEXNOW_KEY: fixtureKey, INDEXNOW_APP_URL: origin, INDEXNOW_BASE_SHA: '' },
    });

    if (status === 403) {
      await expect(submission).rejects.toMatchObject({ code: 1, stderr: expect.stringContaining('HTTP 403') });
    } else {
      const { stdout } = await submission;
      expect(stdout).toContain(status === 200 ? 'accepted' : 'validation pending');
      expect(stdout).toContain(`HTTP ${status}`);
      expect(stdout).not.toContain(fixtureKey);
    }
  });
}
