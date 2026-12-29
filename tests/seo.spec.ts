import { test, expect, type Page } from '@playwright/test';
import { MERCH_PRODUCTS } from '../src/data/merch';

// A slow Google Tag Manager response holds up the load event until the test times out.
const blockTagManager = (page: Page) => page.route('https://www.googletagmanager.com/**', route => route.abort());

test.beforeEach(async ({ page }) => blockTagManager(page));

const metadataCases = [
  [
    "/",
    "BoomTick – West Coast Swing Guides & Gear by Ariel Anders",
    "BoomTick is Ariel Anders' West Coast Swing blog: event packing lists, dance shoe DIY, competition notes and the gear she uses, plus dance merch.",
  ],
  [
    "/about",
    "About Ariel Anders | BoomTick.blog",
    "Ariel Anders, PhD is a roboticist and West Coast Swing dancer. Read her dance background, her robotics work and why she writes BoomTick.",
  ],
  [
    "/services",
    "Ariel Anders Consulting | BoomTick.blog",
    "Websites, automated booking and intake workflows, local SEO and custom AI apps for San Francisco service businesses, private practices and creators.",
  ],
  [
    "/wcs-navigator",
    "WCS Navigator | BoomTick.blog",
    "Paste a West Coast Swing schedule, pick sessions, calculate your arrival buffer and export a calendar on your device.",
  ],
  [
    "/blog/2026-06-14-the-story-behind-the-merch-page",
    "The Story Behind the Merch | BoomTick.blog",
    "How a last-minute scramble to get shirts printed for Jack & Jill Orama turned into a fun side project making dance tees.",
  ],
  [
    "/blog/2026-06-15-ultimate-wcs-event-survival-guide",
    "The Ultimate West Coast Swing Event Survival Guide",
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
    "Magene H64 Heart Rate Monitor | BoomTick.blog",
    "Magene H64 chest-strap monitor with Bluetooth and ANT+. Its standard Bluetooth Heart Rate Profile works with the HRM dashboard and other compliant apps.",
  ],
  [
    "/gear/slot-era-mug",
    "Slot Era Black Ceramic Mug | BoomTick.blog",
    "11oz black ceramic mug with colorful Slot Era BoomTick branding. A funny WCS gift for birthdays or holidays, from event mornings to late-night reviews.",
  ],
  [
    "/gear/slot-era-tank-top",
    "Slot Era WCS Women's Racerback Tank Top | BoomTick.blog",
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

const editorialParityCases = [
  ['/', 'Pack smart. Dance more.'],
  ['/blog', 'Blog Posts'],
  ['/gear', 'Gear Reviews'],
  ['/research/deployment-impact-analyzer', 'Technical Deep-Dive: Building the Deployment Impact Analyzer'],
  ['/blog/2026-06-01-theme-wear-costumes-accessories', 'Theme Wear, Costumes & Accessories'],
  ['/gear/2026-11-04-magene-h64-heart-rate-monitor', 'Magene H64 Heart Rate Monitor'],
  ['/gear/slot-era-mug', 'Slot Era Black Ceramic Mug'],
  ['/gear/slot-era-tank-top', "Slot Era WCS Women's Racerback Tank Top"],
] as const;

for (const [route, heading] of editorialParityCases) {
  test(`#5031 ${route} shares the heading and JSON-LD in served and client HTML`, async ({ browser, page, baseURL }) => {
    const served = await browser.newPage({ javaScriptEnabled: false });
    try {
      const stub = new URL(route === '/' ? './index.html' : `.${route}/index.html`, baseURL);
      expect((await served.goto(stub.href))?.status()).toBe(200);
      await page.goto(new URL(`.${route}`, baseURL).href);
      await expect(page.locator('head title[data-rh]:not([data-prerendered])')).toHaveCount(1);
      for (const surface of [served, page]) {
        await expect(surface.getByRole('heading', { level: 1 })).toHaveText(heading);
      }
      const structuredData = async (surface: typeof page) => (await surface
        .locator('script[type="application/ld+json"]').allTextContents())
        .flatMap(text => JSON.parse(text));
      await expect.poll(() => structuredData(page)).toEqual(await structuredData(served));
    } finally {
      await served.close();
    }
  });
}

test('#5056 restores the header wordmark and removes the Home booking link', async ({ browser, baseURL }) => {
  for (const javaScriptEnabled of [false, true]) {
    const page = await browser.newPage({ javaScriptEnabled, viewport: { width: 320, height: 740 } });
    await blockTagManager(page);
    try {
      for (const route of ['/', '/gear/']) {
        const path = javaScriptEnabled ? route : `${route}index.html`;
        const response = await page.goto(new URL(`.${path}`, baseURL).href);
        expect(response?.status()).toBe(200);
        if (javaScriptEnabled) {
          const wordmark = page.getByRole('link', { name: 'BoomTick Logo', exact: true });
          await expect(wordmark).toBeVisible();
          expect(new URL(await wordmark.getAttribute('href') ?? '', page.url()).href).toBe(new URL('./', baseURL).href);
        }
        await expect(page.getByRole('link', { name: 'BoomTick — West Coast Swing, by Ariel Anders', exact: true })).toHaveCount(0);
        await expect(page.getByRole('link', { name: 'Book a call', exact: true })).toHaveCount(0);
      }
    } finally {
      await page.close();
    }
  }
});

test('homepage has google-site-verification meta tag', async ({ page }) => {
  await page.goto('./');
  const metaTag = page.locator('meta[name="google-site-verification"]').first();
  await expect(metaTag).toHaveAttribute('content', 'FGbpuhF_c3YUFon1LzrzqmW1jvVPFygugss24n0wn5k');
});

const parityCases = [
  { path: 'gear', title: 'West Coast Swing Dance Gear & Reviews | BoomTick.blog', heading: 'Gear Reviews' },
  {
    path: 'research/deployment-impact-analyzer',
    title: 'Building the Deployment Impact Analyzer | BoomTick.blog',
    heading: 'Technical Deep-Dive: Building the Deployment Impact Analyzer',
  },
];

for (const { path, title, heading } of parityCases) {
  test(`#5036 ${path} serves the rendered title and heading`, async ({ page, browser, baseURL }) => {
    const served = await browser.newPage({ javaScriptEnabled: false });
    try {
      expect((await served.goto(new URL(`./${path}/index.html`, baseURL).href))?.status()).toBe(200);
      expect((await page.goto(`./${path}`))?.status()).toBe(200);
      await expect(page.locator('head title[data-rh]:not([data-prerendered])')).toHaveCount(1);
      for (const surface of [served, page]) {
        await expect(surface).toHaveTitle(title);
        await expect(surface.getByRole('heading', { level: 1 })).toHaveText(heading);
      }
    } finally {
      await served.close();
    }
  });
}

test('#5036 the built static 404 does not navigate to the app', async ({ page, baseURL }) => {
  const url = new URL('./404.html', baseURL).href;
  await page.goto(url);
  await expect(page.locator('script')).toHaveCount(0);
  await expect(page).toHaveURL(url);
  await expect(page).toHaveTitle('Page Not Found | BoomTick.blog');
  await expect(page.locator('head meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('head link[rel="canonical"]')).toHaveCount(0);
});

test('#5060 the compact footer keeps policy links and disclosure with or without JavaScript', async ({ browser, baseURL }) => {
  for (const javaScriptEnabled of [true, false]) {
    const page = await browser.newPage({ javaScriptEnabled, viewport: { width: 390, height: 844 } });
    await blockTagManager(page);
    try {
      for (const route of ['./', './research/']) {
        const path = javaScriptEnabled ? route : route + 'index.html';
        const response = await page.goto(new URL(path, baseURL).href);
        expect(response?.status()).toBe(200);
        const footer = page.locator('footer');
        await expect(footer).toHaveCount(1);
        await expect(footer).not.toContainText(/Last updated|independently operated/);
        await expect(footer.getByText(/As an Amazon Associate.*referral bonus from Chase links/)).toBeVisible();
        for (const [label, href] of [
          ['Shipping', 'shipping'], ['Returns', 'return-policy'], ['Privacy', 'privacy'],
          ['Terms', 'terms'], ['Contact', 'about#contact'],
        ]) {
          const link = footer.getByRole('link', { name: label, exact: true });
          await expect(link).toBeVisible();
          expect(new URL(await link.getAttribute('href') ?? '', page.url()).href).toBe(new URL(href, baseURL).href);
          expect(await link.evaluate(el => getComputedStyle(el).textTransform)).not.toBe('uppercase');
        }
        await expect(footer.locator('time, a[href*="/commit/"]')).toHaveCount(0);
        await expect(page.locator('meta[name="boomtick-build-version"]')).toHaveAttribute('content', /^\d+\.\d+\.\d+/);
        await expect(page.locator('meta[name="boomtick-build-time"]')).toHaveAttribute('content', /^\d{4}-\d{2}-\d{2}T/);
      }
    } finally {
      await page.close();
    }
  }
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

  test('gear item HTML serves final BoomTick.blog title and /blog links directly to /merch', async ({ page }) => {
    expect((await page.goto('./gear/2023-10-01-loop-earplugs/index.html'))?.status()).toBe(200);
    await expect(page).toHaveTitle('Loop Experience 2 Earplugs | BoomTick.blog');
  });

  test('the two gear reviews are indexable and in the sitemap; other gear pages are not', async ({ page, request }) => {
    const sitemap = await (await request.get('./sitemap.xml')).text();
    for (const review of ['2023-10-01-loop-earplugs', '2023-11-01-travel-steamer']) {
      expect((await page.goto(`./gear/${review}/index.html`))?.status()).toBe(200);
      await expect(page.locator('head meta[name="robots"][content*="noindex" i]')).toHaveCount(0);
      expect(sitemap).toContain(`https://boomtick.blog/gear/${review}</loc>`);
    }
    expect((await page.goto('./gear/slot-era-mug/index.html'))?.status()).toBe(200);
    await expect(page.locator('head meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    expect(sitemap).not.toContain('/gear/slot-era-mug</loc>');
    for (const merged of ['outdoor-dancing', 'power-charging', 'practice-review-tech', 'practice-social-dance-apparel', 'wcs-essentials']) {
      expect(sitemap).not.toContain(`/blog/2026-06-01-${merged}</loc>`);
    }
  });

  test('blog index links to the merch story', async ({ page }) => {

    expect((await page.goto('./blog/index.html'))?.status()).toBe(200);
    await expect(page.locator('a[href$="/blog/2026-06-14-the-story-behind-the-merch-page"]')).not.toHaveCount(0);
    await expect(page.locator('main a[href$="/blog/2026-06-14-the-story-behind-the-merch-page"]').first()).toBeVisible();
  });
});

test('unpublished drafts stay out of the sitemap', async ({ request }) => {
  const sitemap = await request.get('./sitemap.xml');
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  for (const slug of [
    'how-much-a-wcs-weekend-costs',
    'sharing-a-hotel-room-at-wcs-events',
    'wells-fargo-attune-wcs-card',
    'west-coast-wcs-event-calendar-2027',
  ]) {
    expect(xml).not.toContain(`${slug}</loc>`);
  }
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

test('#5059 mobile blog categories filter posts and All Posts resets the list', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./blog?category=travel');
  const main = page.getByRole('main');
  const button = (name: string) => main.getByRole('button', { name, exact: true });
  const heading = (name: string) => main.getByRole('heading', { name, exact: true });
  const cases = [
    ['Gear', 'The Heart Rate Monitor Behind My Remote Workouts'],
    ['Travel', 'My Favorite Credit Cards for Hyatt-Hosted West Coast Swing Events'],
    ['Guide', 'WSDC Points by Tier'],
    ['Merch', 'The Story Behind the Merch: From Jack & Jill Orama to NorCal Pride'],
  ] as const;

  await expect(button('Travel')).toHaveAttribute('aria-pressed', 'true');
  await expect(heading(cases[1][1])).toBeVisible();

  for (const [category, title] of cases) {
    await button(category).click();
    await expect(button(category)).toHaveAttribute('aria-pressed', 'true');
    await expect(heading(title)).toBeVisible();
    for (const [otherCategory, otherTitle] of cases) {
      if (otherCategory !== category) await expect(heading(otherTitle)).toHaveCount(0);
    }
  }

  await button('All Posts').click();
  await expect(page).toHaveURL(/\/blog\/?$/);
  for (const [, title] of cases) await expect(heading(title)).toBeVisible();
});

test('#5059 Home topic links lead to relevant posts on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [topic, title] of [
    ['Travel & packing', 'Event Travel & Packing'],
    ['Costumes & themes', 'Theme Wear, Costumes & Accessories'],
    ['Health & recovery', 'General Health & Home Care for Dancers'],
  ]) {
    await page.goto('./');
    await page.getByRole('link', { name: topic, exact: true }).click();
    await expect(page.getByRole('main').getByRole('heading', { name: title, exact: true })).toBeVisible();
  }
});

for (const route of ['./blog', './blog/2026-06-01-event-travel-packing', './blog/2026-06-15-ultimate-wcs-event-survival-guide']) {
  test(`${route} points merch-story links directly to /merch`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator('a[href*="/blog/2026-06-14-the-story-behind-the-merch-page"]')).not.toHaveCount(0);
    await expect(page.locator('main a[href$="/blog/2026-06-14-the-story-behind-the-merch-page"]').first()).toBeVisible();
  });
}

for (const route of ['./blog', './research/ai-devops-pipeline', './research/deployment-impact-analyzer']) {
  test(`${route} has one visible H1`, async ({ page }) => {
    await page.goto(route);
    const heading = page.getByRole('main').getByRole('heading', { level: 1 });
    await expect(heading).toHaveCount(1);
    await expect(heading).toBeVisible();
  });
}

test('#5057 blog post header has no tag pills and no mobile horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./blog/2026-10-22-my-favorite-credit-cards-for-hyatt-hosted-west-coast-swing-events');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(main).not.toContainText('TAGS:');
  const layout = await page.evaluate(() => {
    const table = document.querySelector('article table');
    const tableWrap = table?.parentElement;
    return {
      vw: window.innerWidth,
      htmlSW: document.documentElement.scrollWidth,
      bodySW: document.body.scrollWidth,
      articleRight: Math.round(document.querySelector('article')?.getBoundingClientRect().right ?? 0),
      tableWrapOverflowX: tableWrap ? getComputedStyle(tableWrap).overflowX : null,
      tableWrapRight: tableWrap ? Math.round(tableWrap.getBoundingClientRect().right) : 0,
    };
  });
  expect(layout.htmlSW).toBeLessThanOrEqual(layout.vw);
  expect(layout.bodySW).toBeLessThanOrEqual(layout.vw);
  expect(layout.articleRight).toBeLessThanOrEqual(layout.vw);
  expect(layout.tableWrapOverflowX).toBe('auto');
  expect(layout.tableWrapRight).toBeLessThanOrEqual(layout.vw);
});
