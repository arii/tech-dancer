import { expect, test } from '@playwright/test';

test.use({ launchOptions: { args: ['--disable-blink-features=AIPromptAPI'] } });

const routes = [
  'wcs-navigator',
  'services',
  'merch',
  'blog',
  'gear',
  'about',
  'research',
  'blog/2026-06-16-wsdc-points-tier-calculation',
];
const widths = [1440, 1280, 1150, 1024, 768, 390];

for (const route of routes) {
  for (const width of widths) {
    test(`${route} has no horizontal overflow or clipped cards at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`./${route}`);
      await expect(page.locator('main')).toBeVisible();
      await page.evaluate(() => document.fonts.ready);

      const dimensions = await page.evaluate(() => ({
        viewport: window.innerWidth,
        html: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
      }));
      expect(dimensions.html).toBeLessThanOrEqual(dimensions.viewport);
      expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport);

      const clippedCards = await page.locator('main article').evaluateAll(cards => cards.flatMap(card => {
        const bounds = card.getBoundingClientRect();
        if (!bounds.width || (bounds.left >= -1 && bounds.right <= window.innerWidth + 1)) return [];
        return [card.textContent?.trim().slice(0, 100) ?? 'card'];
      }));
      expect(clippedCards).toEqual([]);
    });
  }
}

for (const width of [1280, 1440]) {
  test(`Merch featured cards have equal widths at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./merch');
    await page.waitForSelector('main article');
    const widths = await page.locator('main article').evaluateAll(cards => cards.slice(0, 3).map(card => card.getBoundingClientRect().width));
    expect(widths).toHaveLength(3);
    expect(widths[1]).toBeCloseTo(widths[0], 0);
    expect(widths[2]).toBeCloseTo(widths[0], 0);
  });
}

test('mobile bottom navigation keeps every destination inside the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./services');
  const navigation = page.getByRole('navigation', { name: 'Mobile Bottom Navigation' });
  const tools = navigation.getByRole('link', { name: 'Experiments', exact: true });
  await expect(tools).toBeVisible();
  await expect(tools).toContainText('Tools');
  const bounds = await tools.boundingBox();
  expect(bounds).not.toBeNull();
  expect(bounds!.x).toBeGreaterThanOrEqual(0);
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(390);
});

test('search trigger is labeled, restores focus, and ignores editable fields', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('./');
  const navigation = page.getByRole('navigation', { name: 'Main Navigation' });
  const opener = navigation.getByRole('button', { name: 'Search', exact: true });
  await expect(opener).toBeVisible();
  await expect(opener).toContainText('Ctrl K');
  await opener.click();
  const input = page.getByPlaceholder('Search BoomTick guides, gear, and posts');
  await expect(input).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(opener).toBeFocused();

  await page.goto('./gear');
  const gearSearch = page.getByPlaceholder('Search gear...');
  await gearSearch.fill('shoes');
  await gearSearch.press('Control+k');
  await expect(page.getByTestId('search-dialog')).toHaveCount(0);
  await expect(gearSearch).toHaveValue('shoes');
});

test.describe('Navigator availability and table accessibility', () => {
  test('local parsing is primary and unavailable Chrome AI is explained', async ({ page }) => {
    await page.goto('./wcs-navigator');
    await expect(page.getByRole('status')).toHaveText(/Chrome local AI is unavailable/);
    await expect(page.getByRole('button', { name: 'Use local parser' })).toHaveClass(/bg-accent/);
    await expect(page.getByRole('button', { name: 'Use Chrome local AI' })).toBeDisabled();
    await expect(page.getByText('No API fees. Schedule text and PDFs stay on your device.')).toBeVisible();
    await expect(page.getByText(/Chrome local AI is unavailable here/)).toBeVisible();
  });

  test('WSDC tables have one labeled scroll region', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('./blog/2026-06-16-wsdc-points-tier-calculation');
    const region = page.getByRole('region', { name: 'Scrollable data table' }).first();
    await expect(region).toBeVisible();
    await expect(region.locator('table')).toBeVisible();
    await expect(page.getByText('Swipe horizontally to see all columns.').first()).toBeVisible();
  });
});
