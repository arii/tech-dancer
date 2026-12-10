import { test, expect } from '@playwright/test';

test('Chase affiliate link is disclosed in static HTML and the rendered article', async ({ page, request }) => {
  const path = './blog/2026-10-22-my-favorite-credit-cards-for-hyatt-hosted-west-coast-swing-events';
  const response = await request.get(path + '/index.html');
  expect(response.ok()).toBe(true);
  const html = await response.text();
  expect(html).toContain('rel="sponsored nofollow noopener"');
  expect(html).toContain('I may also earn a referral bonus from Chase links.');
  expect(html).toContain('/privacy#affiliate-disclosure');

  await page.goto(path);
  const link = page.locator('article a[href*="referyourchasecard.com"]').first();
  await expect(link).toHaveAttribute('rel', 'sponsored nofollow noopener');
  await expect(page.locator('article .affiliate-disclosure')).toBeVisible();
  expect(await link.evaluate(anchor => {
    const disclosure = anchor.closest('article')?.querySelector('.affiliate-disclosure');
    return Boolean(disclosure && disclosure.compareDocumentPosition(anchor) & Node.DOCUMENT_POSITION_FOLLOWING);
  })).toBe(true);
  await page.locator('article .affiliate-disclosure a').click();
  await expect(page).toHaveURL(/\/privacy#affiliate-disclosure$/);
  const section = page.locator('#affiliate-disclosure');
  await expect(section.getByRole('heading', { name: 'Affiliate Disclosure', level: 2 })).toBeVisible();
  await expect(section).toContainText('Printful fulfills');
  await expect(page.locator('main')).toContainText('Google Tag Manager');
  await expect(page.locator('main a[href="mailto:ari@boomtick.blog"]')).toBeVisible();
  await expect(page.locator('footer').getByRole('link', { name: 'Affiliate Disclosure' })).toHaveCount(0);

  const privacy = await request.get('./privacy/index.html');
  expect(privacy.ok()).toBe(true);
  const privacyHtml = await privacy.text();
  expect(privacyHtml).toContain('id="affiliate-disclosure"');
  for (const text of ['Printful referral link', 'cookies or referral identifiers', 'check out with Printful', 'Necessary cookies']) {
    expect(privacyHtml).toContain(text);
    await expect(page.locator('main')).toContainText(text);
  }
  const sitemap = await request.get('./sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toMatch(/\/affiliate-disclosure\/?<\/loc>/);
});

test('configured AdSense loads on the blog but not on a noindex merch detail page', async ({ page, request }) => {
  await page.route('https://pagead2.googlesyndication.com/**', route => route.abort());
  await page.goto('./blog');
  const configured = await page.locator('meta[name="google-adsense-account"]').count();
  test.skip(configured === 0, 'Build with VITE_ADSENSE_CLIENT to exercise script loading');
  await expect(page.locator('script#adsbygoogle-loader')).toHaveCount(1);

  const adRequests: string[] = [];
  page.on('request', request => {
    if (request.url().includes('/pagead/js/adsbygoogle.js')) adRequests.push(request.url());
  });
  const stub = await request.get('./gear/slot-era-tote-bag/index.html');
  expect(await stub.text()).not.toContain('google-adsense-account');
  await page.goto('./gear/slot-era-tote-bag');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('script#adsbygoogle-loader')).toHaveCount(0);
  await expect(page.locator('meta[name="google-adsense-account"]')).toHaveCount(0);
  expect(adRequests).toEqual([]);
});

test('AdSense is removed when an SPA navigation enters a noindex route and restored on return', async ({ page }) => {
  let loaderRequests = 0;
  await page.route('**/pagead/js/adsbygoogle.js?*', route => {
    loaderRequests++;
    return route.abort();
  });
  await page.goto('./merch');
  const account = page.locator('head meta[name="google-adsense-account"]');
  test.skip(await account.count() === 0, 'Build with VITE_ADSENSE_CLIENT to exercise script loading');
  const loader = page.locator('script#adsbygoogle-loader');
  await expect(loader).toHaveCount(1);
  await expect.poll(() => loaderRequests).toBe(1);

  await page.getByRole('link', { name: /view product details for Slot Era WCS Tote Bag/i }).first().click();
  await expect(page).toHaveURL(/\/gear\/slot-era-tote-bag$/);
  await expect(page.locator('head meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(loader).toHaveCount(0);
  await expect(account).toHaveCount(0);
  expect(loaderRequests).toBe(1);

  await page.goBack();
  await expect(page).toHaveURL(/\/merch$/);
  await expect(loader).toHaveCount(1);
  await expect(account).toHaveCount(1);
  await expect.poll(() => loaderRequests).toBe(2);
});

test('an affiliate notice discloses its Amazon link before the card', async ({ page }) => {
  await page.goto('./blog/2026-06-01-event-travel-packing');
  const body = page.locator('main .prose-counters');
  const disclosure = body.locator('.affiliate-disclosure');
  const link = body.getByTestId('affiliate-card').first().getByRole('link');
  await expect(link).toHaveAttribute('rel', 'sponsored nofollow noopener');
  await expect(disclosure).toBeVisible();
  expect(await link.evaluate(anchor => {
    const disclosure = anchor.closest('.prose-counters')?.querySelector('.affiliate-disclosure');
    return Boolean(disclosure && disclosure.compareDocumentPosition(anchor) & Node.DOCUMENT_POSITION_FOLLOWING);
  })).toBe(true);
});

test.describe('Merch Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('./merch');
  });

  test('should load the merch page with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/West Coast Swing Dance Merch/);
    await expect(page.getByRole('heading', { name: /West Coast Swing Dance Merch/i })).toBeVisible();
  });

  test('should display referral banners with correct links', async ({ page }) => {
    const referralLinks = page.locator('a[href*="printful.com/give-5-get-5"]');
    await expect(referralLinks).toHaveCount(2);

    for (const link of await referralLinks.all()) {
      await expect(link).toHaveAttribute('rel', 'sponsored nofollow noopener');
      await expect(link).toHaveAttribute('target', '_blank');
    }
  });

  test('should display product cards', async ({ page }) => {
    const productCards = page.getByTestId('product-card');
    await expect(productCards.first()).toBeVisible();
    expect(await productCards.count()).toBeGreaterThanOrEqual(14);

    // Assert existence of the new Slot Era products specifically
    await expect(page.getByRole('link', { name: /Slot Era WCS Women's Racerback Tank Top/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /Slot Era WCS Tote Bag/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /Slot Era Black Ceramic Mug/i }).first()).toBeVisible();
  });

  test('should display product sections for each collection', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /Featured Picks/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Slot Era Merchandise Collection/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Lead, Follow, and Switch Dance Shirts/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /NorCal BestCal Pride Apparel/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Rainbow Pride Dance Apparel/i })).toBeVisible();

    const productCards = page.getByTestId('product-card');
    expect(await productCards.count()).toBeGreaterThanOrEqual(14);
  });

  test('should have correct attributes on Printful external links', async ({ page }) => {
    const printfulLinks = page.locator('a[href*="boomtick.printful.me"]');
    await expect(printfulLinks.first()).toBeVisible();

    for (const link of await printfulLinks.all()) {
      await expect(link).toHaveAttribute('rel', 'sponsored nofollow noopener');
      await expect(link).toHaveAttribute('target', '_blank');
    }
  });

  test('should render Order on Printful Store button on gear landing pages', async ({ page }) => {
    await page.goto('/gear/2024-06-01-norcal-gate-crop-hoodie');
    await expect(page.getByRole('heading', { name: /Golden Gate Crop Hoodie/i })).toBeVisible();
    const buyButton = page.getByRole('link', { name: /Order on (Official )?Printful Store/i });
    await expect(buyButton).toBeVisible();
    await expect(buyButton).toHaveAttribute('href', 'https://boomtick.printful.me/product/norcal-bestcal-golden-gate-crop-hoodie');
    await expect(buyButton).toHaveAttribute('target', '_blank');
  });
});
