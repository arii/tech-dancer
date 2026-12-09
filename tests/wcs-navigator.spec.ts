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
  await expect(page.getByRole('alert')).toHaveText(/Local AI extraction failed: Chrome local AI is unavailable/);
  await expect(page.getByRole('region', { name: 'Extracted sessions' })).toHaveCount(0);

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

test('shows verified event presets without inventing session times', async ({ page }) => {
  await page.goto('./research/wcs-navigator');
  const preset = page.getByRole('combobox', { name: 'Event preset' });
  await preset.selectOption('open-2026');
  await expect(page.getByRole('link', { name: 'Event source' })).toHaveAttribute('href', 'https://theopenswing.com/');
  await page.getByRole('button', { name: 'Use local parser' }).click();
  await expect(page.getByRole('checkbox', { name: /Doors open.*2026-11-25 · 17:00/ })).toBeVisible();
  await preset.selectOption('boogie-2027');
  await expect(page.getByText(/No session times are included/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Use local parser' })).toBeDisabled();
  await page.getByRole('textbox', { name: 'Schedule text' }).fill('Friday\n8:00 PM | Undated social');
  await page.getByRole('button', { name: 'Use local parser' }).click();
  await expect(page.getByRole('alert')).toHaveText(/Local parser failed: No dated sessions found/);
});
