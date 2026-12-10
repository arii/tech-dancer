import { test, expect } from '@playwright/test';
import { MERCH_PRODUCTS } from '../src/data/merch';

const metadataCases = [
  [
    "/",
    "BoomTick – West Coast Swing Guides & Gear by Ariel Anders",
    "BoomTick is Ariel Anders' West Coast Swing blog: event packing lists, dance shoe DIY, competition notes and the gear she uses, plus dance merch.",
  ],
  [
    "/about",
    "Ariel Anders, PhD – Roboticist & West Coast Swing Dancer",
    "Ariel Anders, PhD is a roboticist and West Coast Swing dancer. Read her dance background, her robotics work and why she writes BoomTick.",
  ],
  [
    "/services",
    "Web Design & Digital Systems for SF Creatives | BoomTick",
    "Websites, automated booking and intake workflows, local SEO and custom AI apps for San Francisco service businesses, private practices and creators.",
  ],
  [
    "/wcs-navigator",
    "WCS Navigator: Local Dance Convention Itinerary Planner",
    "Paste a West Coast Swing schedule, pick sessions, calculate your arrival buffer and export a calendar on your device.",
  ],
  [
    "/blog/2026-06-14-the-story-behind-the-merch-page",
    "The Story Behind the BoomTick Merch | BoomTick.blog",
    "How a last-minute scramble to get shirts printed for Jack & Jill Orama turned into a fun side project making dance tees.",
  ],
  [
    "/blog/2026-06-15-ultimate-wcs-event-survival-guide",
    "West Coast Swing Event Survival Guide | BoomTick.blog",
    "A hub for West Coast Swing conventions: packing essentials, DIY dance shoes, recovery routines and how WSDC points are calculated.",
  ],
  [
    "/blog/2026-06-20-ultimate-wcs-home-practice-space",
    "Renter-Friendly WCS Home Practice Space | BoomTick.blog",
    "Learn how to build a renter-friendly WCS practice space at home using drywall-safe, stick-on mirrors to easily drill basics and check styling.",
  ],
  [
    "/blog/2026-10-22-my-favorite-credit-cards-for-hyatt-hosted-west-coast-swing-events",
    "Best Credit Cards for Hyatt WCS Events | BoomTick.blog",
    "How two Chase cards, one $95 and one $795, cover the hotel bill at Hyatt-hosted West Coast Swing dance weekends.",
  ],
  [
    "/blog/2026-11-04-the-heart-rate-monitor-behind-my-remote-workouts",
    "The Heart Rate Monitor for My Zoom Workouts | BoomTick.blog",
    "I train over Zoom and my trainer can't see my effort on camera, so I stream my heart rate to him live. Here's the chest strap that makes it work.",
  ],
  [
    "/research/2026-07-10-latest-version-check-skill",
    "VersionTruth: Fixing AI Version Hallucinations | BoomTick",
    "A follow-up to the actions/checkout@v4 hallucination study — this time, shipping VersionTruth, a live API and skill that keeps coding agents grounded.",
  ],
  [
    "/research/confidently-incorrect-v4",
    "AI Agent Errors: actions/checkout@v4 Downgrades | BoomTick",
    "An exploration of AI's out-of-distribution data errors, where models confidently recommend outdated versions of software due to training data cutoffs.",
  ],
  [
    "/gear/2024-06-01-norcal-pride-bear-shirt",
    "NorCal Best Cal Pride Bear Shirt | BoomTick.blog",
    "The iconic California bear, redesigned with Pride colors for the West Coast Swing community.",
  ],
  [
    "/gear/2024-06-01-norcal-pride-gate-shirt",
    "NorCal BestCal Golden Gate Pride Shirt | BoomTick.blog",
    "Classic Golden Gate bridge design with a vibrant rainbow twist for NorCal dancers.",
  ],
  [
    "/gear/2024-06-01-sunscreen",
    "Coppertone Glow Sunscreen Spray SPF 50 | BoomTick.blog",
    "Stay protected during outdoor social events and pool parties with this shimmering sunscreen spray.",
  ],
  [
    "/gear/2026-12-01-urban-decay-moondust",
    "Urban Decay Moondust Eyeshadow, Space Cowboy | BoomTick",
    "Moondust eyeshadow works on many complexions and looks great worn understated.",
  ],
  [
    "/gear/slot-era-tote-bag",
    "Slot Era WCS Canvas Tote Bag, Black 15x15 | BoomTick.blog",
    "Durable 15\" x 15\" black canvas tote with the Slot Era dancer graphic. 100% spun polyester, sturdy enough for dance shoes, water bottles and convention gear.",
  ],
  [
    "/terms",
    "Terms of Service | BoomTick.blog",
    "BoomTick Terms of Service: acceptance of terms, service descriptions, user conduct, intellectual property, limitation of liability, and contact details.",
  ],
  [
    "/blog/2026-04-18-halloween-costumes",
    "Halloween Costumes You Can Dance In | BoomTick",
    "Easy DIY pumpkin costume: orange outfit, pumpkin headband and stick-on jack-o’-lantern face. No sewing or felt cutting, and cute enough for Halloween dancing.",
  ],
  [
    "/blog/2026-04-18-make-shoe-dance",
    "Make Any Shoe a Dance Shoe | BoomTick",
    "Turn sneakers or flats into dance shoes with adhesive suede. This DIY improves spins, reduces joint strain, and lasts through long social dance weekends.",
  ],
  [
    "/blog/2026-06-01-general-health-home-care",
    "General Health & Home Care for Dancers | BoomTick",
    "Build a post-event recovery routine with targeted foam rolling, muscle maintenance, and self-care for active West Coast Swing dancers.",
  ],
  [
    "/blog/how-much-a-wcs-weekend-costs",
    "How Much Does a West Coast Swing Weekend Cost?",
    "Budget a West Coast Swing weekend: passes, Jack & Jill entries, hotel shares, rides, and the meals that don't show up at registration.",
  ],
  [
    "/blog/sharing-a-hotel-room-at-wcs-events",
    "Sharing a Hotel Room at West Coast Swing Events",
    "Find a roommate for a West Coast Swing event and agree on beds, quiet hours, check-in, and how to split the hotel bill before you book.",
  ],
  [
    "/blog/west-coast-wcs-event-calendar-2027",
    "2027 West Coast Swing Event Calendar | BoomTick.blog",
    "Plan 2027 West Coast Swing weekends in California, Oregon, and Washington with organizer dates and WSDC calendar discrepancies.",
  ],
  [
    "/blog/2026-06-01-theme-wear-costumes-accessories",
    "West Coast Swing Theme Wear & Costumes | BoomTick",
    "Find accessories and props for themed West Coast Swing socials, including space and glow parties.",
  ],
  [
    "/research/ai-devops-pipeline",
    "Stop Asking the LLM to Review Everything | BoomTick",
    "A hybrid review pipeline with GitHub Actions, Gemini, GitHub Models, and Playwright makes first-pass review repeatable without replacing human review.",
  ],
  [
    "/research/wcs-navigator-architecture",
    "WCS Navigator Architecture Deep Dive | BoomTick",
    "Search-first UI, preflight footprint analysis, auto-advancing cards, dynamic rules, TaskMaker debug telemetry and stateless in-memory calendar streaming.",
  ],
  [
    "/gear/2026-11-04-magene-h64-heart-rate-monitor",
    "Magene H64 Heart Rate Monitor | WCS Guide",
    "Magene H64 chest-strap monitor with Bluetooth and ANT+. Its standard Bluetooth Heart Rate Profile works with the HRM dashboard and other compliant apps.",
  ],
  [
    "/gear/slot-era-mug",
    "Slot Era Black Ceramic Mug | WCS Guide",
    "11oz black ceramic mug with colorful Slot Era BoomTick branding. A funny WCS gift for birthdays or holidays, from event mornings to late-night reviews.",
  ],
  [
    "/gear/slot-era-tank-top",
    "Slot Era WCS Women's Racerback Tank Top | WCS Guide",
    "Fitted racerback tank with colorful retro Slot Era design and BoomTick branding. A funny WCS dancer gift for birthdays, holidays, or summer events.",
  ],
] as const;

for (const [route, title, description, hydratedDescription = description] of metadataCases) {
  test(`${route} has matching prerendered and client metadata`, async ({ browser, page, baseURL }) => {
    const url = new URL(`.${route}`, baseURL);
    const stubUrl = new URL(`.${route === '/' ? '' : route}/index.html`, baseURL);
    const prerendered = await browser.newPage({ javaScriptEnabled: false });
    try {
      const response = await prerendered.goto(stubUrl.href);
      expect(response?.status()).toBe(200);
      await expect(prerendered.locator('head title[data-prerendered]')).toHaveCount(1);
      await page.goto(url.href);
      await expect(page.locator('head title[data-rh]:not([data-prerendered])')).toHaveCount(1);
      for (const surface of [prerendered, page]) {
        await expect(surface).toHaveTitle(title);
        expect((await surface.title()).length).toBeLessThanOrEqual(60);
        for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
          await expect(surface.locator(selector)).toHaveAttribute('content', surface === page ? hydratedDescription : description);
        }
        for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
          await expect(surface.locator(selector)).toHaveAttribute('content', title);
        }
      }
    } finally {
      await prerendered.close();
    }
  });
}

test('homepage has google-site-verification meta tag', async ({ page }) => {
  await page.goto('./');
  const metaTag = page.locator('meta[name="google-site-verification"]').first();
  await expect(metaTag).toHaveAttribute('content', 'FGbpuhF_c3YUFon1LzrzqmW1jvVPFygugss24n0wn5k');
});

test('404 has no canonical and opts out of indexing, with or without JavaScript', async ({ page, browser }) => {
  await page.goto('./missing-seo-route');
  await expect(page.getByRole('heading', { name: 'Page Not Found' })).toBeVisible();
  await expect(page.locator('head meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('head link[rel="canonical"]')).toHaveCount(0);

  const staticPage = await browser.newPage({ javaScriptEnabled: false });
  try {
    await staticPage.goto(new URL('./404.html', page.url()).href);
    await expect(staticPage.getByRole('heading', { name: 'Page Not Found' })).toBeVisible();
    await expect(staticPage.locator('head meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(staticPage.locator('head link[rel="canonical"]')).toHaveCount(0);
  } finally {
    await staticPage.close();
  }
});

test('homepage shows one featured travel-pack image and its guide is reachable', async ({ page }) => {
  await page.goto('./');
  const guide = page.getByRole('link', { name: /The WCS Travel Pack/ });
  await expect(guide).toBeVisible();
  await expect(page.locator('main img[src$="/wcs-travel-pack.webp"]')).toHaveCount(1);
  const response = await page.request.get(new URL(await guide.getAttribute('href') ?? '', page.url()).href);
  expect(response.status()).toBe(200);
});

const points = './blog/2026-06-16-wsdc-points-tier-calculation';
const finals = './blog/2026-04-18-why-finals-are-hard';

test('published WSDC article is served, indexed and linked both ways', async ({ page, request }) => {
  const response = await page.goto(points);
  expect(response?.status()).toBe(200);
  await expect(page.locator('main h1')).toHaveText('WSDC Points by Tier');
  await expect(page.locator('main a[href$="/2026-04-18-why-finals-are-hard"]').first()).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /^.{130,155}$/);
  await expect(page).toHaveTitle(/WSDC Points by Tier/);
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

test.describe('published SEO without scripts', () => {
  test.use({ javaScriptEnabled: false });

  test('WSDC article serves the expanded description in its HTML', async ({ page }) => {
    expect((await page.goto(`${points}/index.html`))?.status()).toBe(200);
    await expect(page.locator('head meta[name="description"]')).toHaveAttribute('content', /^.{130,155}$/);
  });

  test('the indexable merch page lists every catalog product in its body', async ({ page }) => {
    expect((await page.goto('./merch/index.html'))?.status()).toBe(200);
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute('href', 'https://boomtick.blog/merch');
    await expect(page.locator('head meta[name="robots"][content*="noindex" i]')).toHaveCount(0);
    const main = page.getByRole('main');
    for (const product of MERCH_PRODUCTS) {
      await expect(main.getByText(product.title, { exact: true }).first()).toBeVisible();
    }
  });
});

const attune = '/blog/wells-fargo-attune-wcs-card';
const creditCardCompanions = [
  {
    route: '/blog/2026-10-22-my-favorite-credit-cards-for-hyatt-hosted-west-coast-swing-events',
    outbound: 'the Hyatt credit card guide',
    inbound: 'which purchases may earn 4% if you already have Wells Fargo Attune',
  },
  {
    route: '/blog/how-much-a-wcs-weekend-costs',
    outbound: 'West Coast Swing weekend cost guide',
    inbound: 'check which dance and transit purchases may earn 4%',
  },
];

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test(`Attune guide serves valid metadata and reciprocal links at ${viewport.width}px`, async ({ page, request }) => {
    await page.setViewportSize(viewport);
    await page.addInitScript(() => {
      const metrics = Object.assign(window, { attuneLayoutShift: 0 });
      new PerformanceObserver(list => {
        for (const entry of list.getEntries() as Array<PerformanceEntry & { hadRecentInput: boolean; value: number }>) {
          if (!entry.hadRecentInput) metrics.attuneLayoutShift += entry.value;
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });
    const response = await page.goto(`.${attune}`);
    expect(response?.status()).toBe(200);
    const main = page.getByRole('main');
    await expect(main.getByRole('heading', { level: 1 })).toHaveText('Wells Fargo Attune for West Coast Swing');
    await expect(main).toContainText('June 15, 2026');
    await expect(main).not.toContainText('TODO(author)');
    await expect(page.locator('head title[data-rh]:not([data-prerendered])')).toHaveCount(1);
    const title = await page.title();
    expect(title.length).toBeLessThanOrEqual(60);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', title);
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /^.{1,160}$/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://boomtick.blog${attune}`);
    for (const { route, outbound } of creditCardCompanions) {
      const link = main.getByRole('link', { name: outbound, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', route);
    }
    await page.waitForLoadState('networkidle');
    const cls = await page.evaluate(() => (window as Window & { attuneLayoutShift: number }).attuneLayoutShift);
    expect(cls).toBeLessThan(0.05);
    console.log(`Attune ${viewport.width}x${viewport.height}: HTTP 200, title ${title.length}, CLS ${cls.toFixed(4)}`);

    for (const { route, inbound } of creditCardCompanions) {
      expect((await page.goto(`.${route}`))?.status()).toBe(200);
      const link = page.getByRole('main').getByRole('link', { name: inbound, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', attune);
    }
    const sitemap = await request.get('./sitemap.xml');
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain(`${attune}</loc>`);
  });
}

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
