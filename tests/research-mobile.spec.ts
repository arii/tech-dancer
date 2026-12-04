import { test, expect } from '@playwright/test';
import { getVisualTestMasks } from './utils/playwright-helpers';

test.describe('Research Tools Mobile UX', () => {
  test.use({ viewport: { width: 390, height: 844 } }); // iPhone 12

  test('should render WCS Navigator on mobile without horizontal overflow', async ({ page }) => {
    // Increase timeout for slow CI environments
    test.setTimeout(90000);

    // Use relative paths to respect baseURL with BASE_PATH in CI
    await page.goto('research/wcs-navigator');
    await page.waitForLoadState('domcontentloaded');
    await page.getByRole('combobox').first().waitFor({ state: 'visible', timeout: 45000 });

    // Final short sleep to let layout settle
    await page.waitForTimeout(1000);

    const overflowX = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });

    expect(overflowX).toBe(false);

    await page.screenshot({
      path: 'tests/visual.spec.ts-snapshots/mobile-research-wcs-navigator.png',
      fullPage: true,
      mask: getVisualTestMasks(page)
    });
  });
});

test('research page lists WCS Navigator as its only tool card', async ({ page }) => {
  await page.goto('research');

  const toolTitles = page.locator('#experiments').getByRole('heading', { level: 3 });
  await expect(toolTitles).toHaveCount(1);
  await expect(toolTitles.first()).toHaveText('WCS Navigator');
  await expect(page.locator('#experiments-list')).toHaveCount(0);
});
