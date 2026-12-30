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

  await expect(page.getByRole('button', { name: 'Use Chrome local AI' })).toBeDisabled();
  await page.getByRole('button', { name: 'Use local parser' }).click();
  await expect(page.getByRole('status')).toHaveText(/Chrome local AI is unavailable/);
  await expect(page.getByRole('region', { name: 'Extracted sessions' })).toBeVisible();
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

test('reads a schedule pasted the way events publish it', async ({ page }) => {
  await page.goto('./wcs-navigator');
  const input = page.getByRole('textbox', { name: 'Schedule text' });
  await input.fill([
    'FRIDAY',
    '10:00am - 11:00am  Intermediate Workshop w/ Jordan (Grand Ballroom)',
    '1:00 - 2:00\tNovice Jack & Jill Prelims\tSalon A',
    '9:00pm',
    'Social Dancing',
    '12:00am - 3:00am Late Night',
    'Saturday, October 2',
    'Noon to 1pm: Lunch',
    'Footwork Magic',
    'Ben Morris',
    '2:00 PM - 3:00 PM',
    '',
    '9:00 PM –',
    '3:00 AM',
    '',
    'Dance Party in the Main Ballroom until 3:00 am',
  ].join('\n'));
  await page.getByRole('button', { name: 'Use local parser' }).click();
  await expect(page.getByRole('alert')).toHaveText(/set the first day of the event/);
  await page.getByLabel(/First day of the event/).fill('2027-09-30');
  await page.getByRole('button', { name: 'Use local parser' }).click();
  await expect(page.getByRole('alert')).toHaveCount(0);
  for (const name of [
    /Intermediate Workshop w\/ Jordan.*2027-10-01 · 10:00 · to 2027-10-01 · 11:00 · Grand Ballroom/,
    /Novice Jack & Jill Prelims.*2027-10-01 · 13:00 · to 2027-10-01 · 14:00 · Salon A · Novice · Competition/,
    /Social Dancing.*2027-10-01 · 21:00 · Social/,
    /Late Night.*2027-10-02 · 00:00 · to 2027-10-02 · 03:00/,
    /Lunch.*2027-10-02 · 12:00 · to 2027-10-02 · 13:00/,
    /Footwork Magic.*2027-10-02 · 14:00 · to 2027-10-02 · 15:00/,
    /Dance Party in the Main Ballroom.*2027-10-02 · 21:00 · to 2027-10-03 · 03:00/,
  ]) await expect(page.getByRole('checkbox', { name })).toBeVisible();
  await expect(page.getByRole('checkbox')).toHaveCount(7);
});

test('reads clock times without am or pm, late nights and a new year', async ({ page }) => {
  await page.goto('./wcs-navigator');
  await page.getByRole('textbox', { name: 'Schedule text' }).fill([
    'December 30, 2027', '7:00 Sunrise Yoga', '12:00 Lunch', '1:00 Workshop', '5:00 Dinner', '8:00 Show',
    'December 31, 2027', '21:00-23:00 Social', '00:00-02:00 Late Night', '02:00-03:00 Breakfast',
    'January 1', '1pm Brunch', '2:00pm - 3:00 Class', 'Sunday passes on sale at the desk', '8:00pm Social', '12:00 Late Jam',
  ].join('\n'));
  await page.getByRole('button', { name: 'Use local parser' }).click();
  for (const name of [
    /Sunrise Yoga\s*2027-12-30 · 07:00/, /Workshop\s*2027-12-30 · 13:00/, /Dinner\s*2027-12-30 · 17:00/, /Show\s*2027-12-30 · 20:00/,
    /Late Night\s*2028-01-01 · 00:00/, /Breakfast\s*2028-01-01 · 02:00 · to 2028-01-01 · 03:00/, /Brunch\s*2028-01-01 · 13:00/,
    /Class\s*2028-01-01 · 14:00 · to 2028-01-01 · 15:00/, /Social\s*2028-01-01 · 20:00/, /Late Jam\s*2028-01-02 · 00:00/,
  ]) await expect(page.getByRole('checkbox', { name })).toBeVisible();
  await expect(page.getByRole('checkbox')).toHaveCount(12);
});

test('reads a room-grid PDF on the device', async ({ page, browser }) => {
  const sheet = await browser.newPage();
  await sheet.setContent(`<style>table{border-collapse:collapse;font:11px sans-serif}td,th{border:1px solid;padding:6px 14px;text-align:center}</style>
    <table><tr><th>Time</th><th>Main Ballroom</th><th>Studio B</th></tr>
    <tr><td colspan="3">Friday, October 1, 2027</td></tr>
    <tr><td>10:00 AM</td><td>Connection Workshop<br>Jordan Lee</td><td>Novice Jack &amp; Jill Prelims</td></tr>
    <tr><td>11:00 AM</td><td>Musicality Workshop</td><td>Spins Workshop</td></tr>
    <tr><td>1:00 PM</td><td>Strictly Swing Finals</td><td></td></tr>
    <tr><td>9:00 PM</td><td>Social Dancing<br>9:00 PM - 2:00 AM</td><td>Late Lounge</td></tr></table>`);
  const buffer = await sheet.pdf();
  await sheet.close();
  const requests: string[] = [];
  page.on('request', request => {
    if (/Workshop|%PDF/.test(request.postData() ?? '')) requests.push(request.url());
  });
  await page.goto('./wcs-navigator');
  await page.getByLabel(/Schedule PDF/).setInputFiles({ name: 'schedule.pdf', mimeType: 'application/pdf', buffer });
  const input = page.getByRole('textbox', { name: 'Schedule text' });
  await expect(input).toHaveValue(/10:00 AM \| Connection Workshop — Jordan Lee \| Main Ballroom/);
  await expect(input).toHaveValue(/11:00 AM \| Spins Workshop \| Studio B/);
  await page.getByRole('button', { name: 'Use local parser' }).click();
  for (const name of [
    /Connection Workshop — Jordan Lee\s*2027-10-01 · 10:00 · Main Ballroom/,
    /Novice Jack & Jill Prelims\s*2027-10-01 · 10:00 · Studio B · Novice · Competition/,
    /Strictly Swing Finals\s*2027-10-01 · 13:00 · Main Ballroom/,
    /Social Dancing\s*2027-10-01 · 21:00 · to 2027-10-02 · 02:00 · Main Ballroom/,
  ]) await expect(page.getByRole('checkbox', { name })).toBeVisible();
  await expect(page.getByRole('checkbox')).toHaveCount(7);
  expect(requests).toEqual([]);
});

test('sends each day to local AI in small parts and drops invented sessions', async ({ page }) => {
  await page.addInitScript(() => {
    const prompts: string[] = [];
    Object.assign(globalThis, { wcsPrompts: prompts });
    Object.defineProperty(globalThis, 'LanguageModel', {
      value: {
        availability: async () => 'available',
        create: async () => ({
          prompt: async (input: string) => {
            prompts.push(input);
            const rows = [...input.matchAll(/(\d+):00 (Workshop \d+)/g)].map(match => (
              { start: match[1].padStart(2, '0') + ':00', end: '', title: match[2], room: '', division: '', type: '' }));
            return JSON.stringify([...rows, { start: '20:00', end: '', title: 'Invented Champions Showcase', room: '', division: '', type: '' }]);
          },
          destroy: () => undefined,
        }),
      },
    });
  });
  await page.goto('./wcs-navigator');
  await page.getByRole('combobox', { name: 'Event preset' }).selectOption('boogie-2027');
  const day = (name: string, count: number) => [name, ...Array.from({ length: count }, (_, index) =>
    (9 + index % 9) + ':00 Workshop ' + (index + 1) + ' with a long descriptive subtitle that pads the line out')];
  await page.getByRole('textbox', { name: 'Schedule text' }).fill([...day('Friday', 40), ...day('Saturday', 3)].join('\n'));
  await page.getByRole('button', { name: 'Use Chrome local AI' }).click();
  await expect(page.getByText('Extracted with: Chrome local AI.', { exact: false })).toBeVisible();
  const prompts = await page.evaluate(() => (globalThis as unknown as { wcsPrompts: string[] }).wcsPrompts);
  expect(prompts.length).toBeGreaterThan(2);
  expect(Math.max(...prompts.map(prompt => prompt.length))).toBeLessThanOrEqual(1500);
  await expect(page.getByRole('checkbox', { name: /Workshop 40\s*2027-10-01 · 12:00/ })).toBeVisible();
  await expect(page.getByRole('checkbox', { name: /Workshop 3\s*2027-10-02 · 11:00/ })).toBeVisible();
  await expect(page.getByRole('checkbox', { name: /Invented/ })).toHaveCount(0);
  await expect(page.getByText(/timed lines could not be parsed/)).toBeVisible();
});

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
  await expect(page.getByRole('checkbox', { name: /Undated social\s*2027-10-01 · 20:00/ })).toBeVisible();
  await preset.selectOption('');
  await page.getByRole('textbox', { name: 'Schedule text' }).fill('Friday\n8:00 PM | Undated social');
  await page.getByRole('button', { name: 'Use local parser' }).click();
  await expect(page.getByRole('alert')).toHaveText(/Local parser failed: This schedule names weekdays without dates/);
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
    await expect(page.getByRole('link', { name: '2027 West Coast Swing event calendar', exact: true })).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'WCS weekend cost guide', exact: true })).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}
