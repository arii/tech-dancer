interface RouteMetadataOverride {
  title: string;
  description?: string;
}

export const SITE_NAME = 'BoomTick.blog';

export const GEAR_METADATA = {
  title: 'West Coast Swing Dance Gear & Reviews',
  heading: 'Gear Reviews',
  description: 'Discover top-rated dance shoes, travel steamers, recovery gear, and competition essentials curated for West Coast Swing dancers by Ariel Anders.',
};

export const HOME_HEADING = ['Pack smart.', 'Dance more.'] as const;

export const HOME_METADATA = {
  title: "BoomTick – West Coast Swing Guides & Gear by Ariel Anders",
  description: "BoomTick is Ariel Anders' West Coast Swing blog: event packing lists, dance shoe DIY, competition notes and the gear she uses, plus dance merch.",
};

export const BLOG_METADATA = {
  title: 'West Coast Swing Dance Articles & Tips',
  description: 'Explore practical West Coast Swing tips, competition travel advice, dance shoe DIY guides, and community insights written by Ariel Anders, PhD.',
  heading: 'Blog Posts',
};

const routeMetadata = new Map<string, RouteMetadataOverride>(Object.entries({
  "/": HOME_METADATA,
  "/about": {
    title: "About Ariel Anders | BoomTick.blog",
    description: "Ariel Anders, PhD is a roboticist and West Coast Swing dancer. Read her dance background, her robotics work and why she writes BoomTick.",
  },
  "/services": {
    title: "Ariel Anders Consulting: Digital business systems for independent creatives | BoomTick.blog",
    description: "Websites, automated booking and intake workflows, local SEO and custom AI apps for San Francisco service businesses, private practices and creators.",
  },
  "/wcs-navigator": {
    title: "WCS Navigator | BoomTick.blog",
    description: "Paste a West Coast Swing schedule, pick sessions, calculate your arrival buffer and export a calendar on your device.",
  },
  "/blog/2026-06-14-the-story-behind-the-merch-page": {
    title: "The Story Behind the Merch: From Jack & Jill Orama to NorCal Pride | BoomTick.blog",
  },
  "/blog/2026-06-15-ultimate-wcs-event-survival-guide": {
    title: "The Ultimate West Coast Swing Event Survival Guide | BoomTick.blog",
    description: "A hub for West Coast Swing conventions: packing essentials, DIY dance shoes, recovery routines and how WSDC points are calculated.",
  },
  "/blog/2026-06-20-ultimate-wcs-home-practice-space": {
    title: "Renter-Friendly WCS Home Practice Space | BoomTick.blog",
  },
  "/blog/2026-10-22-my-favorite-credit-cards-for-hyatt-hosted-west-coast-swing-events": {
    title: "Best Credit Cards for Hyatt WCS Events | BoomTick.blog",
    description: "How two Chase cards, one $95 and one $795, cover the hotel bill at Hyatt-hosted West Coast Swing dance weekends.",
  },
  "/blog/2026-11-04-the-heart-rate-monitor-behind-my-remote-workouts": {
    title: "The Heart Rate Monitor for My Zoom Workouts | BoomTick.blog",
    description: "I train over Zoom and my trainer can't see my effort on camera, so I stream my heart rate to him live. Here's the chest strap that makes it work.",
  },
  "/research/2026-07-10-latest-version-check-skill": {
    title: "VersionTruth: Fixing AI Version Hallucinations | BoomTick",
  },
  "/research/confidently-incorrect-v4": {
    title: "AI Agent Errors: actions/checkout@v4 Downgrades | BoomTick",
  },
  "/gear/2024-06-01-norcal-pride-bear-shirt": {
    title: "NorCal Best Cal Pride Bear Shirt | BoomTick.blog",
  },
  "/gear/2024-06-01-norcal-pride-gate-shirt": {
    title: "NorCal BestCal Golden Gate Pride Shirt | BoomTick.blog",
  },
  "/gear/2024-06-01-sunscreen": {
    title: "Coppertone Glow Sunscreen Spray SPF 50 | BoomTick.blog",
  },
  "/gear/2026-12-01-urban-decay-moondust": {
    title: "Urban Decay Moondust Eyeshadow, Space Cowboy | BoomTick",
  },
  "/gear/slot-era-tote-bag": {
    title: "Slot Era WCS Canvas Tote Bag, Black 15x15 | BoomTick.blog",
    description: "Durable 15\" x 15\" black canvas tote with the Slot Era dancer graphic. 100% spun polyester, sturdy enough for dance shoes, water bottles and convention gear.",
  },
  "/gear": {
    title: `${GEAR_METADATA.title} | ${SITE_NAME}`,
    description: GEAR_METADATA.description,
  },
  "/terms": {
    title: "Terms of Service | BoomTick.blog",
    description: "BoomTick Terms of Service: acceptance of terms, service descriptions, user conduct, intellectual property, limitation of liability, and contact details.",
  },
  "/blog/2026-04-18-halloween-costumes": {
    title: "Halloween Costumes You Can Dance In | BoomTick",
    description: "Easy DIY pumpkin costume: orange outfit, pumpkin headband and stick-on jack-o’-lantern face. No sewing or felt cutting, and cute enough for Halloween dancing.",
  },
  "/blog/2026-04-18-make-shoe-dance": {
    title: "Make Any Shoe a Dance Shoe | BoomTick",
    description: "Turn sneakers or flats into dance shoes with adhesive suede. This DIY improves spins, reduces joint strain, and lasts through long social dance weekends.",
  },
  "/blog/2026-06-01-general-health-home-care": {
    title: "General Health & Home Care for Dancers | BoomTick",
    description: "Build a post-event recovery routine with targeted foam rolling, muscle maintenance, and self-care for active West Coast Swing dancers.",
  },
  "/research/ai-devops-pipeline": {
    title: "Stop Asking the LLM to Review Everything | BoomTick",
    description: "A hybrid review pipeline with GitHub Actions, Gemini, GitHub Models, and Playwright makes first-pass review repeatable without replacing human review.",
  },
  "/research/deployment-impact-analyzer": {
    title: `Building the Deployment Impact Analyzer | ${SITE_NAME}`,
  },
  "/research/wcs-navigator-architecture": {
    title: "WCS Navigator Architecture Deep Dive | BoomTick",
    description: "Search-first UI, preflight footprint analysis, auto-advancing cards, dynamic rules, TaskMaker debug telemetry and stateless in-memory calendar streaming.",
  },
  "/gear/2026-11-04-magene-h64-heart-rate-monitor": {
    title: `Magene H64 Heart Rate Monitor | ${SITE_NAME}`,
    description: "Magene H64 chest-strap monitor with Bluetooth and ANT+. Its standard Bluetooth Heart Rate Profile works with the HRM dashboard and other compliant apps.",
  },
  "/gear/slot-era-mug": {
    title: `Slot Era Black Ceramic Mug | ${SITE_NAME}`,
    description: "11oz black ceramic mug with colorful Slot Era BoomTick branding. A funny WCS gift for birthdays or holidays, from event mornings to late-night reviews.",
  },
  "/gear/slot-era-tank-top": {
    title: `Slot Era WCS Women's Racerback Tank Top | ${SITE_NAME}`,
    description: "Fitted racerback tank with colorful retro Slot Era design and BoomTick branding. A funny WCS dancer gift for birthdays, holidays, or summer events.",
  },
}));

export function getRouteMetadataOverride(pathname: string) {
  return routeMetadata.get(pathname);
}

export function resolvePageTitle(pathname: string, title: string, seoTitle?: string) {
  const override = getRouteMetadataOverride(pathname);
  if (override) return override.title;
  if (seoTitle) return seoTitle.includes('BoomTick') ? seoTitle : `${seoTitle} | BoomTick`;
  return `${title} | ${SITE_NAME}`;
}
