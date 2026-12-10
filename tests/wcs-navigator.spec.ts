import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test.use({ launchOptions: { args: ['--disable-blink-features=AIPromptAPI'] } });

test('plans a pasted schedule on-device and downloads a valid itinerary', async ({ page }) => {
  const cloudCalls: string[] = [];
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.hostname.endsWith('.run.app') || /^\/api\/v1\/(?:discover|generate)/.test(url.pathname) ||
      request.postData()?.includes('Novice Jack & Jill')) cloudCalls.push(request.url());
  });
  await page.goto('./wcs-navigator');
  expect(await page.evaluate(() => 'LanguageModel' in globalThis)).toBe(false);
  await expect(page.getByRole('status')).toHaveText(/Chrome local AI is unavailable/);
  await expect(page.getByRole('link', { name: /setup instructions/i })).toBeVisible();

  const input = page.getByRole('textbox', { name: 'Schedule text' });
  await input.fill([
    'Example convention program',
    'Friday, October 1, 2027',
    '5:30 PM – 6:15 PM | Novice Jack & Jill, Prelims | Ballroom A; East | Novice | Competition',
    '11:30–1 PM | Connection Workshop | Studio B',
    '2027-10-02 | 23:30-01:00 | Late Night Social | Ballroom A',
    '28:00 | Invalid time row',
  ].join('\n'));

  await page.getByRole('button', { name: 'Use Chrome local AI' }).click();
  await expect(page.getByRole('status')).toHaveText(/Chrome local AI is unavailable/);
  await expect(page.getByRole('region', { name: 'Extracted sessions' })).toBeVisible();

  await page.getByRole('button', { name: 'Use local parser' }).click();
  await expect(page.getByText('Extracted with: Local parser.', { exact: false })).toBeVisible();
  await expect(page.getByText('1 timed lines could not be parsed')).toBeVisible();
  await expect(page.getByRole('checkbox', { name: /Connection Workshop.*11:30.*13:00/ })).toBeVisible();
  await page.getByRole('combobox', { name: 'Session type' }).selectOption('Competition');
  await expect(page.getByRole('checkbox')).toHaveCount(1);
  await page.getByRole('checkbox', { name: /Novice Jack & Jill/ }).check();
  await page.getByRole('combobox', { name: 'Session type' }).selectOption('');
  const search = page.getByRole('textbox', { name: /Search title/ });
  await search.fill('Ballroom A');
  await expect(page.getByRole('checkbox')).toHaveCount(2);
  await page.getByRole('checkbox', { name: /Late Night Social/ }).check();
  await page.getByRole('spinbutton', { name: /Arrival buffer/ }).fill('60');
  await expect(page.getByText(/Arrive by 2027-10-01 · 16:30/)).toBeVisible();

  const calendarEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download .ics' }).click();
  const calendar = await calendarEvent;
  expect(calendar.suggestedFilename()).toBe('wcs-itinerary.ics');
  const raw = await readFile(await calendar.path(), 'utf8');
  expect(raw.split('\r\n').every(line => Buffer.byteLength(line) <= 75)).toBe(true);
  const unfolded = raw.replace(/\r\n /g, '');
  expect(unfolded).toMatch(/^BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:/);
  expect(unfolded).toMatch(/END:VCALENDAR\r\n$/);
  expect(unfolded.match(/BEGIN:VEVENT/g)).toHaveLength(2);
  expect(unfolded.match(/UID:[a-f0-9]{64}@boomtick\.blog/g)).toHaveLength(2);
  expect(unfolded.match(/DTSTAMP:\d{8}T\d{6}Z/g)).toHaveLength(2);
  expect(unfolded).toContain('DTSTART:20271001T173000\r\nDTEND:20271001T181500');
  expect(unfolded).toContain('DTSTART:20271002T233000\r\nDTEND:20271003T010000');
  expect(unfolded).toContain('SUMMARY:Novice Jack & Jill\\, Prelims');
  expect(unfolded).toContain('LOCATION:Ballroom A\\; East');
  expect(unfolded).not.toContain('Connection Workshop');

  const markdownEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download Markdown' }).click();
  const markdown = await markdownEvent;
  expect(markdown.suggestedFilename()).toBe('wcs-itinerary.md');
  expect(await readFile(await markdown.path(), 'utf8')).toContain('Late Night Social');

  await page.reload();
  await expect(input).toHaveValue(/Novice Jack & Jill/);
  await expect(page.getByRole('checkbox', { name: /Novice Jack & Jill/ })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: /Late Night Social/ })).toBeChecked();
  await expect(page.getByRole('spinbutton', { name: /Arrival buffer/ })).toHaveValue('60');
  expect(cloudCalls).toEqual([]);
});

for (const mode of ['diagnostic', 'echo', 'structured'] as const) {
  test('handles local Prompt API output: ' + mode, async ({ page }) => {
    const extractionRequests: string[] = [];
    await page.addInitScript(responseMode => {
      Object.defineProperty(globalThis, 'LanguageModel', {
        value: {
          availability: async () => 'available',
          create: async () => ({
            prompt: async (input: string) => {
              if (responseMode === 'echo') return input;
              if (responseMode === 'diagnostic') {
                return 'On-device model is not available in Chromium, this API is just echoing back the input:\n' + input;
              }
              return JSON.stringify([{
                date: '2027-10-01', start: '17:30', end: '18:15', title: 'AI Workshop',
                room: '', division: '', type: '',
              }]);
            },
            destroy: () => undefined,
          }),
        },
      });
    }, mode);
    await page.goto('./wcs-navigator');
    const status = page.getByRole('status');
    await expect(status).toHaveText('Chrome local AI is ready.');
    await page.getByRole('textbox', { name: 'Schedule text' }).fill('2027-10-01\n5:30 PM | Pasted Workshop');
    page.on('request', request => {
      if (['fetch', 'xhr'].includes(request.resourceType()) || request.postData()?.includes('Pasted Workshop')) {
        extractionRequests.push(request.url());
      }
    });
    await page.getByRole('button', { name: 'Use Chrome local AI' }).click();
    await expect(page.getByRole('checkbox', { name: mode === 'structured' ? /AI Workshop/ : /Pasted Workshop/ })).toBeVisible();
    await expect(page.getByText(/Extracted with:/)).toContainText(mode === 'structured' ? 'Chrome local AI' : 'Local parser');
    await expect(status).toHaveText(mode === 'structured' ? /local AI is ready/ : /local AI is unavailable/);
    await expect(page.getByRole('alert')).toHaveCount(0);
    expect(extractionRequests).toEqual([]);
  });
}

test('shows verified event presets without inventing session times', async ({ page }) => {
  await page.goto('./research/wcs-navigator');
  const preset = page.getByRole('combobox', { name: 'Event preset' });
  await expect(preset.locator('option')).toHaveText([
    'Paste my own schedule',
    'SwingCo — January 7–10, 2027',
    'Monterey SwingFest — January 14–17, 2027',
    'ULTRA Westie Fest — January 29–31, 2027',
    'Easter Swing — March 25–29, 2027',
    'Jack & Jill O’Rama — June 10–14, 2027',
    'Swingtacular — August 5–8, 2027',
    'Boogie by the Bay — September 30–October 3, 2027',
    'Halloween SwingThing — October 21–24, 2027',
  ]);
  await preset.selectOption('halloween-2027');
  await expect(page.getByText(/WSDC listing only/)).toBeVisible();
  await preset.selectOption('boogie-2027');
  await expect(page.getByRole('link', { name: 'Event source' })).toHaveAttribute('href', 'https://boogiebythebay.com/');
  await expect(page.getByText(/No session times are included/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Use local parser' })).toBeDisabled();
  const calendarEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download event dates (.ics)' }).click();
  const calendar = await calendarEvent;
  expect(calendar.suggestedFilename()).toBe('boogie-2027.ics');
  const raw = await readFile(await calendar.path(), 'utf8');
  expect(raw).toMatch(/^BEGIN:VCALENDAR\r\nVERSION:2\.0\r\n/);
  expect(raw).toMatch(/END:VCALENDAR\r\n$/);
  expect(raw.match(/BEGIN:VEVENT/g)).toHaveLength(1);
  expect(raw).toContain('DTSTART;VALUE=DATE:20270930\r\nDTEND;VALUE=DATE:20271004');
  expect(raw).toContain('SUMMARY:Boogie by the Bay');
  expect(raw).toContain('LOCATION:Burlingame\\, CA');
  await page.getByRole('textbox', { name: 'Schedule text' }).fill('Friday\n8:00 PM | Undated social');
  await page.getByRole('button', { name: 'Use local parser' }).click();
  await expect(page.getByRole('alert')).toHaveText(/Local parser failed: No dated sessions found/);
});

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test('cross-links and related thumbnails at ' + viewport.width + 'px', async ({ page, baseURL }) => {
    const errors: string[] = [];
    const localPreview = /^https?:\/\/(?:localhost|127\.0\.0\.1)(?=[:/]|$)/.test(baseURL ?? '');
    const reportError = (text: string) => {
      if (localPreview && text.startsWith('Looks like your website URL has changed.')
        && text.includes('www.cookieyes.com/support')) return;
      errors.push(text);
    };
    page.on('pageerror', error => reportError(error.message));
    page.on('console', message => {
      if (message.type() === 'error') reportError(message.text());
    });
    await page.setViewportSize(viewport);
    await page.addInitScript(() => {
      let cls = 0;
      new PerformanceObserver(list => {
        for (const entry of list.getEntries() as (PerformanceEntry & { hadRecentInput: boolean; value: number })[]) {
          if (!entry.hadRecentInput) cls += entry.value;
        }
        document.documentElement.dataset.cls = String(cls);
      }).observe({ type: 'layout-shift', buffered: true });
    });
    expect((await page.goto('./wcs-navigator'))?.status()).toBe(200);
    await expect(page.getByRole('heading', { name: 'WCS Navigator' })).toBeVisible();
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    expect(await page.evaluate(() => Number(document.documentElement.dataset.cls ?? 0))).toBeLessThan(0.05);
    await page.getByRole('link', { name: '2027 West Coast Swing event calendar', exact: true }).click();
    await expect(page.getByRole('heading', { name: '2027 West Coast Swing Event Calendar', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'WCS Navigator', exact: true })).toHaveAttribute('href', /\/wcs-navigator$/);
    const thumbnails = page.getByText('Related Guides', { exact: true }).locator('..').locator('img');
    expect(await thumbnails.count()).toBeGreaterThan(0);
    for (const image of await thumbnails.all()) {
      await expect(image).toHaveAttribute('loading', 'lazy');
      await expect(image).toHaveAttribute('decoding', 'async');
      await expect(image).toHaveAttribute('width', '64');
      await expect(image).toHaveAttribute('height', '64');
    }
    await page.getByRole('link', { name: 'WCS weekend cost guide', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'How Much Does a West Coast Swing Weekend Cost?', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'WCS Navigator', exact: true })).toHaveAttribute('href', /\/wcs-navigator$/);
    expect(errors).toEqual([]);
  });
}
