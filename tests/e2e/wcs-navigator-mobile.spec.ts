import { expect, test } from '@playwright/test';

for (const width of [375, 390, 414]) {
  test.describe('WCS Navigator at ' + width + 'px', () => {
    test.use({ viewport: { width, height: 844 } });

    test('plans a local itinerary without horizontal overflow', async ({ page }) => {
      await page.goto('./research/wcs-navigator');
      await expect(page.getByRole('heading', { name: 'WCS Navigator' })).toBeVisible();
      const assertNoOverflow = () => expect.poll(
        () => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth),
      ).toBe(false);
      await assertNoOverflow();

      await page.getByRole('textbox', { name: 'Schedule text' }).fill(
        '2027-10-01\n18:00 | ' + 'LongWorkshopName'.repeat(15) + ' | Studio A',
      );
      await page.getByRole('button', { name: 'Use local parser' }).click();
      await page.getByRole('checkbox', { name: /LongWorkshopName/ }).check();
      const calendar = page.getByRole('button', { name: 'Download .ics' });
      await expect(calendar).toBeEnabled();
      expect((await calendar.boundingBox())?.height).toBeGreaterThanOrEqual(44);
      await assertNoOverflow();
    });
  });
}
