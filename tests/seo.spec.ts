import { test, expect } from '@playwright/test';

test('homepage has google-site-verification meta tag', async ({ page }) => {
  await page.goto('./');
  const metaTag = page.locator('meta[name="google-site-verification"]').first();
  await expect(metaTag).toHaveAttribute('content', 'FGbpuhF_c3YUFon1LzrzqmW1jvVPFygugss24n0wn5k');
});

const points = './blog/2026-06-16-wsdc-points-tier-calculation';
const finals = './blog/2026-04-18-why-finals-are-hard';

test('published WSDC article is served, indexed and linked both ways', async ({ page, request }) => {
  const response = await page.goto(points);
  expect(response?.status()).toBe(200);
  await expect(page.locator('main h1')).toHaveText('WSDC Points Tier Calculation & Scoring Explained');
  await expect(page.locator('main a[href$="/2026-04-18-why-finals-are-hard"]').first()).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /^.{1,160}$/);
  await expect(page).toHaveTitle(/WSDC Points Tier Calculation & Scoring Explained/);
  const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents())
    .flatMap(text => JSON.parse(text));
  expect(schemas).toContainEqual(expect.objectContaining({
    '@type': 'BlogPosting',
    author: expect.objectContaining({ '@type': 'Person', url: 'https://boomtick.blog/about' }),
    datePublished: expect.stringContaining('2026-06-16'),
    dateModified: expect.stringContaining('2026-06-16'),
  }));
  const breadcrumb = schemas.find(schema => schema['@type'] === 'BreadcrumbList');
  expect(breadcrumb.itemListElement.every((item: { name: string }) => item.name.trim())).toBe(true);

  await page.goto(finals);
  await expect(page.locator('main a[href$="/2026-06-16-wsdc-points-tier-calculation"]').first()).toBeVisible();

  const sitemap = await (await request.get('./sitemap.xml')).text();
  expect(sitemap).toContain('/blog/2026-06-16-wsdc-points-tier-calculation</loc>');
  expect(sitemap).not.toContain('/blog/2026-06-14-the-story-behind-the-merch-page</loc>');
  expect(sitemap).not.toContain('/gear/slot-era-tote-bag</loc>');
  expect(sitemap).not.toContain('/wcs-navigator</loc>');
  expect(sitemap).not.toContain('/research/wcs-navigator</loc>');
});

test('noindex merch detail does not advertise Product JSON-LD', async ({ page }) => {
  await page.goto('./gear/slot-era-tote-bag');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents())
    .flatMap(text => JSON.parse(text));
  expect(schemas).not.toContainEqual(expect.objectContaining({ '@type': 'Product' }));
});

test('blog filters use the approved categories', async ({ page }) => {
  await page.goto('./blog');
  const main = page.getByRole('main');
  await expect(main.getByRole('button', { name: 'WCS', exact: true })).toHaveCount(0);
  await expect(main.getByRole('button', { name: 'Costumes', exact: true })).toHaveCount(0);
  await main.getByRole('button', { name: 'Guide', exact: true }).click();
  await expect(page).toHaveURL(/category=Guide/i);
  await expect(main.locator('a[href$="/2026-04-18-why-finals-are-hard"]').first()).toBeVisible();
});

for (const route of ['./blog', './research/ai-devops-pipeline', './research/deployment-impact-analyzer']) {
  test(`${route} has one visible H1`, async ({ page }) => {
    await page.goto(route);
    const heading = page.getByRole('main').getByRole('heading', { level: 1 });
    await expect(heading).toHaveCount(1);
    await expect(heading).toBeVisible();
  });
}
