import { expect, test } from '@playwright/test';

const pointsRoute = '/blog/2026-06-16-wsdc-points-tier-calculation';
const calendarRoute = '/blog/west-coast-wcs-event-calendar-2027';
const routes = [
  '/',
  '/about',
  '/blog',
  pointsRoute,
  calendarRoute,
  '/research',
  '/merch',
  '/wcs-navigator',
  '/privacy',
  '/services',
];
const viewports = [{ width: 1440, height: 900 }, { width: 390, height: 844 }];
const missingPage = /^(Page|Post|Review|Project|Experiment) Not Found$|^Page removed$/i;

for (const viewport of viewports) {
  test.describe(`site integrity at ${viewport.width}px`, () => {
    test.use({ viewport });

    test('renders all audited routes without UX regressions', async ({ context, baseURL }) => {
      test.setTimeout(120_000);
      const localhostPreview = baseURL && ['localhost', '127.0.0.1'].includes(new URL(baseURL).hostname);
      await context.addInitScript(() => {
        const metric = { largest: 0, current: 0, first: -Infinity, last: -Infinity };
        Object.assign(window, { siteShiftMetric: metric });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as (PerformanceEntry & { hadRecentInput: boolean; value: number })[]) {
            if (entry.hadRecentInput) continue;
            const at = entry.startTime;
            if (at - metric.last > 1000 || at - metric.first > 5000) {
              metric.first = at;
              metric.current = 0;
            }
            metric.current += entry.value;
            metric.last = at;
            metric.largest = Math.max(metric.largest, metric.current);
          }
        }).observe({ type: 'layout-shift', buffered: true });
      });

      for (const route of routes) {
        await test.step(route, async () => {
          const page = await context.newPage();
          const errors: string[] = [];
          page.on('console', (event) => {
            if (event.type() === 'error') errors.push(`${event.text()} (${event.location().url})`);
          });
          page.on('pageerror', (error) => {
            // CookieYes rejects unregistered localhost previews, not the production domain.
            if (localhostPreview && error.message.startsWith('Looks like your website URL has changed.')) {
              const frameUrl = error.stack?.match(/^\s+at (?:[^\n(]+ \()?((?:https?):\/\/[^\s)]+):\d+:\d+\)?$/m)?.[1];
              const source = frameUrl ? URL.parse(frameUrl) : null;
              if (source?.origin === 'https://cdn-cookieyes.com' && source.pathname.startsWith('/client_data/')) return;
            }
            errors.push(error.message);
          });

          try {
            const response = await page.goto(route, { waitUntil: 'load' });
            expect(response?.status(), route).toBe(200);
            const main = page.getByRole('main');
            await expect(main.getByRole('heading', { level: 1 }).first()).toBeVisible();
            await expect(main.getByText(missingPage)).toHaveCount(0);
            await page.evaluate(() => {
              for (const image of document.images) image.loading = 'eager';
            });
            await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete));
            const snapshot = await page.evaluate(async () => {
              await document.fonts.ready;
              await new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())));
              return {
                broken: Array.from(document.images).filter((image) => !image.naturalWidth)
                  .map((image) => image.currentSrc || image.src),
                scrollWidth: document.documentElement.scrollWidth,
                cls: (window as Window & { siteShiftMetric: { largest: number } }).siteShiftMetric.largest,
              };
            });
            expect.soft(snapshot.broken, `${route}: broken images`).toEqual([]);
            expect.soft(snapshot.scrollWidth, `${route}: horizontal overflow`).toBeLessThanOrEqual(viewport.width);
            expect.soft(errors, `${route}: console or page errors`).toEqual([]);
            expect.soft(snapshot.cls, `${route}: CLS`).toBeLessThan(0.1);
            if (route === pointsRoute || route === calendarRoute) {
              expect.soft(snapshot.cls, `${route}: CLS`).toBeLessThan(0.05);
              await expect(main).not.toContainText('TODO(author)');
            }
            if (route === pointsRoute) {
              await expect(main.getByRole('table').first().getByRole('row')).toHaveCount(7);
              await expect(main.getByRole('table').first()).toContainText('1 each, 6th–12th');
              expect((await page.title()).length).toBeLessThanOrEqual(60);
            }
            if (route === calendarRoute) {
              await expect(main.getByRole('table').getByRole('row')).toHaveCount(9);
              await expect(main).toContainText('Last verified: 2026-12-09');
              await expect(main).toContainText('Dates differ on WSDC');
            }
            if (route === '/about') {
              const photo = main.getByRole('img', { name: /performing a West Coast Swing extension/i });
              await expect.soft(photo.locator('..')).toHaveCSS('aspect-ratio', '4 / 5');
            }
            console.log(`${viewport.width}px ${route}: width ${snapshot.scrollWidth}, CLS ${snapshot.cls.toFixed(4)}, images/errors ${snapshot.broken.length}/${errors.length}`);
          } finally {
            await page.close();
          }
        });
      }
    });
  });
}

test('the calendar uses its explicit slug in the sitemap and prerendered HTML', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  expect(xml).toContain(`${calendarRoute}</loc>`);
  expect(xml).not.toContain('/blog/2026-12-09-west-coast-wcs-event-calendar-2027</loc>');
  const calendar = await request.get(calendarRoute);
  expect(calendar.ok()).toBe(true);
  expect(await calendar.text()).toContain('2027 West Coast Swing Event Calendar');
});

test('site integrity: rendered internal links resolve to pages and anchors', async ({ browser, baseURL }) => {
  test.setTimeout(150_000);
  if (!baseURL) throw new Error('baseURL is required');
  const origin = new URL(baseURL).origin;
  const urls = new Map<string, Set<string>>();
  const context = await browser.newContext({ viewport: viewports[0], baseURL });
  try {
    const page = await context.newPage();
    for (const route of routes) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await page.getByRole('main').getByRole('heading', { level: 1 }).first().waitFor();
      for (const href of await page.locator('a[href]').evaluateAll((links) =>
        links.map((link) => (link as HTMLAnchorElement).href)
      )) {
        const url = new URL(href);
        if (url.origin !== origin) continue;
        const hash = url.hash;
        url.hash = '';
        const anchors = urls.get(url.href) ?? new Set<string>();
        if (hash) anchors.add(decodeURIComponent(hash.slice(1)));
        urls.set(url.href, anchors);
      }
    }

    const queue = Array.from(urls);
    await Promise.all(Array.from({ length: 4 }, async () => {
      const target = await context.newPage();
      try {
        for (let entry = queue.shift(); entry; entry = queue.shift()) {
          const [url, anchors] = entry;
          const response = await target.goto(url, { waitUntil: 'domcontentloaded' });
          expect.soft(response?.ok(), url).toBe(true);
          const main = target.getByRole('main');
          const notFound = main.getByText(missingPage);
          await expect(main.getByRole('heading').or(notFound).first(), url).toBeVisible({ timeout: 15_000 });
          await expect.soft(notFound, url).toHaveCount(0);
          for (const id of anchors) {
            const found = await target.evaluate((anchor) => document.getElementById(anchor) !== null, id);
            expect.soft(found, `${url}#${id}`).toBe(true);
          }
        }
      } finally {
        await target.close();
      }
    }));
    expect(urls.size).toBeGreaterThan(routes.length);
    console.log(`Verified ${urls.size} unique internal link destinations`);
  } finally {
    await context.close();
  }
});
