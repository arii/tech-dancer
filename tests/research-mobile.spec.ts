import { test, expect } from '@playwright/test';

test.describe('Research Tools Mobile UX', () => {
  test.use({ viewport: { width: 390, height: 844 } }); // iPhone 12

  test('should render WCS Navigator on mobile without horizontal overflow', async ({ page }) => {
    test.setTimeout(90000);

    // Relative path respects baseURL with BASE_PATH in CI
    await page.goto('research/wcs-navigator');
    await page.getByRole('textbox', { name: 'Schedule text' }).waitFor({ state: 'visible', timeout: 45000 });

    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth))
      .toBe(false);
  });
});

test('research page lists WCS Navigator as its only tool card', async ({ page }) => {
  await page.goto('research');

  const toolTitles = page.locator('#experiments').getByRole('heading', { level: 3 });
  await expect(toolTitles).toHaveCount(1);
  await expect(toolTitles.first()).toHaveText('WCS Navigator');
  await expect(page.locator('#experiments-list')).toHaveCount(0);
});
