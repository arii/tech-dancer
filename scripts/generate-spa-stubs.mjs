import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { JSDOM } from 'jsdom';
import { getBasePath } from './base-path.js';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
import { AFFILIATE_DISCLOSURE_PATH, rehypeAffiliateLinks } from '../src/lib/affiliateLinks.ts';
import { getAllRoutes } from '../src/lib/routes-discovery.ts';
import { routes as ROUTE_CONFIGS, TOP_NAV_ROUTES } from '../src/config/routes.ts';
import { BLOG_METADATA, GEAR_METADATA, HOME_HEADING, HOME_METADATA, getRouteMetadataOverride, resolvePageTitle } from '../src/config/route-metadata.ts';
import { RESEARCH_TOOLS } from '../src/config/research-tools.ts';
import { HEADER_BRAND, HOME_CALL_TO_ACTION } from '../src/config/site-brand.ts';
import { STATIC_SCHEMAS } from '../src/config/constants.ts';
import { generateBlogCollectionSchema, generateEditorialArticleSchema, generateGearBreadcrumbs, generateGearCatalogSchema, generateResearchArticleSchema, isMerchResource } from '../src/utils/schema.ts';
import { normalizeAsset } from '../src/lib/content/assets.ts';
import { parseFrontmatter, resolveContentSlug } from '../src/lib/content/frontmatter.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DIST_DIR = path.resolve(__dirname, '../dist');
const INDEX_HTML = path.join(DIST_DIR, 'index.html');
const BASE_URL = 'https://boomtick.blog';

// Shared sr-only treatment (visually hidden, accessible to screen readers) so
// the stub markup is zero-impact pre-hydration: no layout shift, no CLS.
const SR_ONLY_ATTRS = `class="sr-only" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0;"`;

// Automatically discover all routes
const { stubs: STUB_ROUTES, noindex: NOINDEX_ROUTES, sitemap: SITEMAP_ROUTES } = getAllRoutes();
const NOINDEX_ROUTE_SET = new Set(NOINDEX_ROUTES);

// Filter out root path as it already has index.html
const filteredRoutes = STUB_ROUTES.filter(route => route !== '/');

// Build map for static route metadata
const staticRouteMetaMap = new Map();
ROUTE_CONFIGS.forEach(r => {
  if (r.path && !r.path.includes(':') && r.path !== '*') {
    const isRoot = r.path === '/';
    const isServices = r.path === '/services';
    staticRouteMetaMap.set(r.path, {
      title: isRoot
        ? 'BoomTick.blog - West Coast Swing & AI Engineering'
        : (isServices
          ? 'Web Design & Digital Systems for San Francisco Creatives | BoomTick'
          : (r.label ? `${r.label} | BoomTick.blog` : 'BoomTick.blog - West Coast Swing & AI Engineering')),
      description: isServices
        ? 'Digital business systems and web design for San Francisco creatives, artists, and independent studios. Fast websites, booking systems, ecommerce, and workflow automation.'
        : 'West Coast Swing dance resources, custom apparel, gear guides, WCS Navigator event scheduling, and creator digital operations.',
      image: `${BASE_URL}/assets/home/wcs-travel-pack.webp`
    });
  }
});

// Build map for research tool metadata
RESEARCH_TOOLS.forEach(tool => {
  const toolRoute = tool.canonicalPath || `/research/${tool.id}`;
  staticRouteMetaMap.set(toolRoute, {
    title: `${tool.title} | BoomTick Research`,
    description: tool.description,
    image: tool.image ? (tool.image.startsWith('http') ? tool.image : `${BASE_URL}${tool.image.startsWith('/') ? '' : '/'}${tool.image}`) : `${BASE_URL}/assets/home/wcs-travel-pack.webp`
  });
});

// Title, description and h1 the React pages render, applied so the raw HTML
// Googlebot fetches matches the hydrated DOM (#4989). Update when a page changes.
const STATIC_SEO_OVERRIDES = {
  "/": { ...HOME_METADATA, heading: HOME_HEADING.join(' ') },
  "/blog": BLOG_METADATA,
  "/gear": { ...GEAR_METADATA, title: resolvePageTitle("/gear", GEAR_METADATA.title) },
  "/about": {"title": "About Ariel Anders | Roboticist & WCS Dancer | BoomTick.blog", "description": "Learn about Ariel Anders, PhD: West Coast Swing dancer, roboticist, and creator of BoomTick. Discover dance lifestyle insights and robotics projects.", "heading": "Ariel Anders, PhD"},
  "/merch": {"title": "West Coast Swing Dance Merch & Shirts | BoomTick.blog", "description": "Shop official BoomTick apparel for West Coast Swing dancers. Explore premium tees, crop hoodies, tanks, and accessories for leads, follows, and switch dancers.", "heading": "West Coast Swing Dance Merch"},
  "/privacy": {"description": "BoomTick Privacy Policy detailing data collection, authentication usage, non-sharing guarantees, security measures, and developer contact information."},
  "/terms": {"description": "BoomTick Terms of Service detailing acceptance of terms, service descriptions, user conduct, intellectual property, limitation of liability, and contact details."},
  "/shipping": {"title": "Shipping & Fulfillment Policy | BoomTick.blog", "description": "Learn about BoomTick shipping times, Printful made-to-order production timelines, variable rate calculation at checkout, and delivery estimates.", "heading": "Shipping & Fulfillment Policy"},
  "/return-policy": {"title": "Return & Refund Policy | BoomTick.blog", "description": "Review BoomTick return policy, replacement guidelines for damaged or misprinted orders, 30-day claim instructions, and custom apparel size guidance.", "heading": "Return & Refund Policy"},
  "/services": {"title": "Web Design & Digital Systems for San Francisco Creatives | BoomTick.blog", "description": "High-performance websites, automated booking & intake workflows, local SEO, custom AI applications, and cloud architecture for service businesses, private practices, and independent creators.", "heading": "Ariel Anders Consulting: Digital business systems for independent creatives"},
  "/wcs-navigator": {"title": "WCS Navigator — AI Dance Convention Itinerary & Calendar Optimizer | BoomTick.blog", "description": "Google Search-style AI agent for West Coast Swing conventions. Pre-scans multi-room schedules, computes backward flight buffer math, and streams calendar files.", "heading": "WCS Navigator"},
  "/research": {"description": "Experiments and live testing ground by Ariel Anders, PhD, featuring WCS Navigator, an AI convention schedule planner."},
};
Object.entries(STATIC_SEO_OVERRIDES).forEach(([route, override]) => {
  const base = staticRouteMetaMap.get(route);
  if (base) staticRouteMetaMap.set(route, { ...base, ...override });
});

// Load markdown metadata
const markdownMetaMap = new Map();
const gearCatalog = [];
const BLOG_CATEGORIES = new Set(['Gear', 'Travel', 'Guide', 'Event', 'Merch', 'Resources', 'Opinion']);
const BANNED_PHRASES = /seamless|deep dive|unlock|important to note|fast-paced|elevate|game.changer|in conclusion/i;
const AUTHOR_TODO = /\bTODO\(author\)/i;

function loadMarkdownMeta(dirPath, routePrefix) {
  const fullPath = path.resolve(process.cwd(), dirPath);
  if (!fs.existsSync(fullPath)) return;

  const files = fs.readdirSync(fullPath);
  files.forEach(file => {
    if (!file.endsWith('.md')) return;
    const filePath = path.join(fullPath, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    const { data, content: body } = parseFrontmatter(content);
    if (routePrefix === '/blog' && !BLOG_CATEGORIES.has(data.category)) {
      throw new Error(`Content Compass: ${filePath} has an unapproved blog category: ${data.category ?? '(missing)'}`);
    }

    if (data.draft === true) return;
    // Unlisted posts are filtered out at runtime (the post page renders
    // "not found"), so they get no stub and no sitemap entry either.
    if (data.unlisted === true) return;

    const slug = resolveContentSlug(file, data.slug);
    const route = `${routePrefix}/${slug}`;

    let img = data.image || '/assets/home/wcs-travel-pack.webp';
    if (!img.startsWith('http')) {
      img = `${BASE_URL}${img.startsWith('/') ? '' : '/'}${img}`;
    }

    let computedTitle = '';
    if (routePrefix === '/blog') {
      computedTitle = String(data.title || 'Untitled');
    } else if (routePrefix === '/gear') {
      computedTitle = String(data.seoTitle || data.title || 'Untitled');
    } else if (data.seoTitle) {
      computedTitle = data.seoTitle.includes('BoomTick') ? data.seoTitle : `${data.seoTitle} | BoomTick`;
    } else if (data.title) {
      computedTitle = `${data.title} | BoomTick`;
    } else {
      computedTitle = 'BoomTick';
    }

    const article = {
      slug,
      title: String(data.title || 'Untitled'),
      excerpt: String(data.excerpt || data.description || ''),
      content: body || '',
      image: normalizeAsset(data.image),
      imageAlt: data.imageAlt ? String(data.imageAlt) : undefined,
      date: String(data.date || ''),
      updated: data.updated,
      author: String(data.author || 'Ariel Anders').replace(/,?\s*PhD/i, '').trim(),
      tags: Array.isArray(data.tags) ? data.tags : [],
    };
    const section = routePrefix === '/blog' ? 'blog' : routePrefix === '/gear'
      ? (isMerchResource({ ...data, tags: article.tags }) ? 'merch' : 'gear') : null;

    if (routePrefix === '/gear' && !data.shopUrl) {
      gearCatalog.push({ ...data, ...article });
    }
    markdownMetaMap.set(route, {
      schema: section ? generateEditorialArticleSchema(article, section)
        : routePrefix === '/research' ? generateResearchArticleSchema({
          ...article,
          tags: Array.isArray(data.tags) ? data.tags : undefined,
        }, data.authorImage) : undefined,
      title: computedTitle,
      canonicalPath: data.canonicalPath ? String(data.canonicalPath) : undefined,
      seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
      description: section ? String(data.seoDescription || article.excerpt) : (data.seoDescription || data.excerpt || data.description || 'BoomTick.blog West Coast Swing & AI research article.'),
      image: img,
      rawTitle: data.title || slug,
      rawExcerpt: data.excerpt || data.description || '',
      date: data.date || '',
      updated: data.updated || data.date || '',
      author: data.author || 'Ariel Anders',
      category: data.category || '',
      body
    });
  });
}

loadMarkdownMeta('content/posts', '/blog');
loadMarkdownMeta('content/blog', '/blog');
loadMarkdownMeta('content/resources', '/gear');
loadMarkdownMeta('content/studies', '/research');
gearCatalog.sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));

// Page text for the static pages, saved from the rendered pages so the raw
// HTML carries the real sections (#4990). Files live in scripts/prerender-static/.
// Refresh them when the page copy changes.
const STATIC_BODY_ROUTES = {
  '/privacy': 'privacy.html',
  '/terms': 'terms.html',
  '/shipping': 'shipping.html',
  '/return-policy': 'return-policy.html',
  '/about': 'about.html',
  '/services': 'services.html',
  '/merch': 'merch.html'
};
const staticBodyHtmlMap = new Map();
Object.entries(STATIC_BODY_ROUTES).forEach(([route, file]) => {
  const filePath = path.join(path.dirname(fileURLToPath(import.meta.url)), 'prerender-static', file);
  staticBodyHtmlMap.set(route, fs.readFileSync(filePath, 'utf-8').trim());
});

function getRouteMetadata(route) {
  if (markdownMetaMap.has(route)) {
    return markdownMetaMap.get(route);
  }
  if (staticRouteMetaMap.has(route)) {
    return staticRouteMetaMap.get(route);
  }

  // Fallbacks by prefix
  if (route.startsWith('/blog/')) {
    const slugName = route.replace('/blog/', '').replace(/-/g, ' ');
    return {
      title: slugName.charAt(0).toUpperCase() + slugName.slice(1),
      description: 'West Coast Swing guide, tips, and insights on BoomTick.',
      image: `${BASE_URL}/assets/home/wcs-travel-pack.webp`
    };
  }

  if (route.startsWith('/gear/')) {
    const slugName = route.replace('/gear/', '').replace(/-/g, ' ');
    return {
      title: slugName.charAt(0).toUpperCase() + slugName.slice(1),
      description: 'West Coast Swing gear review and dancer recommendation.',
      image: `${BASE_URL}/assets/home/wcs-travel-pack.webp`
    };
  }

  return {
    title: 'BoomTick - West Coast Swing & DevAI Research',
    description: 'West Coast Swing dance resources, custom apparel, gear guides, WCS Navigator event scheduling, and creator digital operations.',
    image: `${BASE_URL}/assets/home/wcs-travel-pack.webp`
  };
}

export function cleanInjectedHtml(html) {
  const dom = new JSDOM(html);
  const doc = dom.window.document;

  const toRemove = doc.head.querySelectorAll(
    'title, meta[name="description"], meta[name="robots"], link[rel="canonical"], meta[property^="og:"], meta[name^="twitter:"], script[type="application/ld+json"], link[rel="preload"][as="image"], style[data-prerendered="true"], noscript[data-prerendered="true"]'
  );
  toRemove.forEach(el => el.remove());

  const rootEl = doc.getElementById('root');
  if (rootEl) {
    // Reset to the pristine build placeholder so stub generation is
    // idempotent: a rerun must not inherit a previously injected skeleton.
    rootEl.innerHTML = '';
  }

  return dom.serialize();
}

// Keep the stub in the HTML without flashing it before React replaces #root.
// Visitors without JavaScript get the readable fallback.
const PRERENDER_STYLE_TAG = `<style data-prerendered="true">
@media (scripting: enabled){.prerender,.prerender-brand,.prerender-footer{display:none}}
</style>
<noscript data-prerendered="true"><style>
.prerender-brand{display:block}
.prerender{position:static;width:auto;height:auto;overflow:visible;clip:auto;max-width:44rem;margin:0 auto;padding:2rem 1.25rem;color:#e5e7eb;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.65}
.prerender-footer{display:block;max-width:44rem;margin:0 auto;padding:0 1.25rem 2rem}
.prerender h1{font-size:1.75rem;line-height:1.25;margin:0 0 .5rem;color:#f9fafb}
.prerender h2{font-size:1.3rem;margin:1.5rem 0 .5rem;color:#f3f4f6}
.prerender h3{font-size:1.1rem;margin:1.25rem 0 .5rem;color:#f3f4f6}
.prerender p{margin:.75rem 0}
.prerender ul,.prerender ol{padding-left:1.25rem;margin:.75rem 0}
.prerender li{margin:.5rem 0}
.prerender a{color:#7dd3fc}
.prerender a.prerender-booking{display:inline-block;padding:.75rem 1rem;border-radius:.375rem;background:var(--raw-color-accent);color:var(--raw-color-bg);font-weight:bold}
.prerender img{max-width:100%;height:auto;border-radius:.5rem}
.prerender-byline{color:#9ca3af;font-size:.875rem;margin:0 0 1rem}
.prerender-lead{font-size:1.1rem;color:#d1d5db}
.prerender pre{background:#111827;padding:1rem;overflow-x:auto;border-radius:.5rem}
.prerender code{font-family:ui-monospace,SFMono-Regular,monospace;font-size:.875em}
.prerender table{border-collapse:collapse}
.prerender th,.prerender td{border:1px solid #374151;padding:.375rem .75rem}
.prerender-list{list-style:none;padding:0}
.prerender-list li{margin:0 0 1.25rem}
.prerender-list h2{margin:0 0 .25rem;font-size:1.15rem}
</style></noscript>`;

// Render one markdown document to plain, sanitized, visible HTML. This uses
// the same markdown engine and plugins as the app's MarkdownRenderer, without
// its app-specific custom components (those add interactivity, not text).
export function renderMarkdownBody(markdown) {
  return renderToStaticMarkup(
    React.createElement(
      ReactMarkdown,
      {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeRaw, rehypeSanitize, [rehypeAffiliateLinks, { disclosurePath: getBasePath() + AFFILIATE_DISCLOSURE_PATH.slice(1) }]]
      },
      markdown
    )
  );
}

function formatByline(meta) {
  const parts = [];
  if (meta.date) parts.push(escapeHtml(String(meta.date).slice(0, 10)));
  if (meta.author) parts.push(escapeHtml(meta.author));
  if (meta.category) parts.push(escapeHtml(meta.category));
  return parts.length ? `<p class="prerender-byline">${parts.join(' &middot; ')}</p>` : '';
}

// Full article body for a content route (/blog/*, /gear/*, /research/*).
export function buildArticleHtml(meta) {
  const hero = meta.image
    ? `<p><img src="${escapeHtml(meta.image)}" alt="${escapeHtml(meta.rawTitle || meta.title || '')}" /></p>`
    : '';
  const lead = meta.rawExcerpt
    ? `<p class="prerender-lead">${escapeHtml(meta.rawExcerpt)}</p>`
    : '';
  return `<article><h1>${escapeHtml(meta.rawTitle || meta.title || '')}</h1>`
    + formatByline(meta)
    + hero
    + lead
    + renderMarkdownBody(meta.body || '')
    + `</article>`;
}

// Visible list of content entries for a listing route (/blog, /gear,
// /research) or the home page.
export function buildListingHtml(headingText, description, items, introAction = '') {
  const lis = items.map(item => {
    const date = item.date ? ` <span class="prerender-byline">${escapeHtml(String(item.date).slice(0, 10))}</span>` : '';
    const excerpt = item.excerpt ? `<p>${escapeHtml(item.excerpt)}</p>` : '';
    return `<li><h2><a href="${escapeHtml(item.route)}">${escapeHtml(item.title)}</a></h2>${date}${excerpt}</li>`;
  }).join('\n');
  return `<h1>${escapeHtml(headingText)}</h1>`
    + (description ? `<p class="prerender-lead">${escapeHtml(description)}</p>` : '')
    + introAction
    + `<ul class="prerender-list">${lis}</ul>`;
}

// Landmark skeleton mirroring the hydrated MainLayout shell so crawlers and
// no-JS visitors see the same nav/main/skip-link structure the SPA renders.
// Head-script handling is untouched: only the `#root` body changes, so any
// non-injected head script (e.g. a future AdSense loader) survives stub generation.
export function buildStubNavHtml() {
  const items = [
    { path: '/', label: 'Home' },
    ...TOP_NAV_ROUTES.map((route) => ({ path: route.path, label: route.label })),
  ];
  const links = items
    .map((item) => `<li><a href="${escapeHtml(item.path)}">${escapeHtml(item.label)}</a></li>`)
    .join('');
  return `<nav aria-label="Main Navigation" ${SR_ONLY_ATTRS}><ul>${links}</ul></nav>`;
}

// Choose the visible pre-hydration content for a route: a full article for
// content routes, a real listing for listing routes and the home page, or a
// visible heading + description for other static pages.
export function buildVisibleContentHtml(route, meta, listings = {}) {
  if (meta.bodyHtml) {
    return buildArticleHtml(meta);
  }

  const LISTING_HEADINGS = {
    '/blog': BLOG_METADATA.heading,
    '/gear': GEAR_METADATA.heading,
    '/research': 'Experiments'
  };
  if (LISTING_HEADINGS[route] && (listings[route] || []).length > 0) {
    return buildListingHtml(LISTING_HEADINGS[route], meta.description, listings[route]);
  }
  if (route === '/') {
    // buildListingHtml escapes the heading itself; pass the raw title so a
    // pre-escaped heading is not double-escaped.
    const bookingLink = `<p><a class="prerender-booking" href="${escapeHtml(HOME_CALL_TO_ACTION.href)}">${escapeHtml(HOME_CALL_TO_ACTION.label)}</a></p>`;
    return buildListingHtml(meta.heading || meta.rawTitle || meta.title || '', meta.description, listings['/'] || [], bookingLink);
  }

  if (staticBodyHtmlMap.has(route)) {
    return staticBodyHtmlMap.get(route);
  }

  const headingText = getPreRenderHeading(meta);
  return `<h1>${headingText}</h1>`
    + (meta.description ? `<p class="prerender-lead">${escapeHtml(meta.description)}</p>` : '');
}

export function buildStubRootHtml(contentHtml, footerHtml = '') {
  return `<div id="root">`
    + `<a href="#main-content" ${SR_ONLY_ATTRS}>Skip to Content</a>`
    + `<header class="prerender-brand border-b border-line px-5 py-4"><a class="font-bold" href="${escapeHtml(getBasePath())}">${escapeHtml(HEADER_BRAND)}</a></header>`
    + buildStubNavHtml()
    + `<main id="main-content"><div class="prerender">${contentHtml}</div></main>`
    + footerHtml
    + `</div>`;
}

export function buildStubHtml(cleanedIndexContent, route, meta, listings = {}, footerHtml = '') {
  const metaTags = generateMetadataTags(route, meta);
  const contentHtml = buildVisibleContentHtml(route, meta, listings);

  // Inject meta tags + prerender style into <head>, real content into <div id="root">
  const indexContent = meta.noindex
    ? cleanedIndexContent.replace(/<meta name="google-adsense-account"[^>]*>/g, '')
    : cleanedIndexContent;
  let stubContent = indexContent.replace('</head>', () => `    ${PRERENDER_STYLE_TAG}\n    ${metaTags}\n  </head>`);
  stubContent = stubContent.replace('<div id="root"></div>', () => buildStubRootHtml(contentHtml, footerHtml));
  return stubContent;
}

function escapeHtml(str) {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getPreRenderHeading(meta) {
  if (meta.heading) {
    return escapeHtml(meta.heading.slice(0, 150));
  }
  if (meta.rawTitle) {
    return escapeHtml((meta.rawTitle || '').slice(0, 150));
  }
  let title = meta.title || 'BoomTick.blog';
  if (title.includes(' | ')) {
    title = title.split(' | ')[0];
  }
  return escapeHtml(title.slice(0, 150));
}

function generateMetadataTags(route, meta) {
  const canonicalUrl = `${BASE_URL}${route}`;
  const override = getRouteMetadataOverride(route);
  const renderedTitle = route.startsWith('/blog/')
    ? resolvePageTitle(route, meta.title, meta.seoTitle)
    : route.startsWith('/gear/')
      ? resolvePageTitle(route, meta.title)
      : route === '/blog' ? resolvePageTitle(route, meta.title) : (override?.title ?? meta.title ?? '');
  const rawDescription = override?.description ?? meta.description ?? '';
  if (renderedTitle.length > 60) throw new Error(`SEO metadata: ${route} rendered title is ${renderedTitle.length} characters (maximum 60)`);
  if (rawDescription.length > 160) throw new Error(`SEO metadata: ${route} description is ${rawDescription.length} characters (maximum 160)`);
  const title = escapeHtml(renderedTitle);
  const description = escapeHtml(rawDescription);
  const image = meta.image;

  const publisherOrganization = {
    "@id": `${BASE_URL}/#organization`,
    "@type": "Organization",
    "name": "BoomTick",
    "url": BASE_URL,
    "email": "ari@boomtick.blog",
    "telephone": "+1-661-205-2489",
    "areaServed": "San Francisco, CA",
    "description": "West Coast Swing dance resources, custom apparel, gear guides, WCS Navigator event scheduling, and creator digital operations.",
    "knowsAbout": [
      "West Coast Swing",
      "Dance Event Scheduling & Technology",
      "Creator Operations & Automation",
      "Dance Apparel & Gear"
    ],
    "keywords": "West Coast Swing, WCS dance guides, social dancing, dance footwear, WCS competitions",
    "logo": {
      "@type": "ImageObject",
      "name": "BoomTick.blog Logo",
      "url": `${BASE_URL}/favicon.ico`
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "San Francisco",
      "addressRegion": "CA",
      "addressCountry": "US"
    },
    "founder": {
      "@type": "Person",
      "name": "Ariel Anders",
      "jobTitle": "Roboticist & AI Engineer",
      "url": `${BASE_URL}/about`,
      "knowsAbout": [
        "West Coast Swing",
        "Robotics",
        "Artificial Intelligence"
      ],
      "sameAs": [
        "https://arii.github.io",
        "https://github.com/arii",
        "https://www.linkedin.com/in/ariel-anders/",
        "https://www.instagram.com/onasafari/"
      ]
    }
  };

  const schemas = [{ "@context": "https://schema.org", ...publisherOrganization }];

  if (meta.rawTitle) {
    const articleLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": meta.rawTitle,
      "description": meta.rawExcerpt || meta.description,
      "image": image,
      "url": canonicalUrl,
      "author": {
        "@type": "Person",
        "name": meta.author || "Ariel Anders",
        "url": 'https://boomtick.blog/about'
      },
      "publisher": { "@id": `${BASE_URL}/#organization` }
    };
    if (meta.date) {
      articleLd.datePublished = meta.date;
      articleLd.dateModified = meta.updated || meta.date;
    }
    schemas.push(articleLd);
  } else {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": meta.title,
      "description": meta.description,
      "url": canonicalUrl,
      "publisher": { "@id": `${BASE_URL}/#organization` }
    });
  }

  const schema = route === '/' ? STATIC_SCHEMAS.HOME
    : route === '/blog' ? generateBlogCollectionSchema()
    : route === '/gear' ? [generateGearBreadcrumbs(), generateGearCatalogSchema(gearCatalog)]
    : meta.schema ?? schemas;
  const schemaJson = `<script data-rh="true" data-prerendered="true" type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`;

  const tags = [
    `<title data-rh="true" data-prerendered="true">${title}</title>`,
    `<meta data-rh="true" data-prerendered="true" name="description" content="${description}" />`,
    `<link data-rh="true" data-prerendered="true" rel="canonical" href="${canonicalUrl}" />`,
    `<meta data-rh="true" data-prerendered="true" property="og:type" content="website" />`,
    `<meta data-rh="true" data-prerendered="true" property="og:url" content="${canonicalUrl}" />`,
    `<meta data-rh="true" data-prerendered="true" property="og:title" content="${title}" />`,
    `<meta data-rh="true" data-prerendered="true" property="og:description" content="${description}" />`,
    `<meta data-rh="true" data-prerendered="true" property="og:image" content="${image}" />`,
    `<meta data-rh="true" data-prerendered="true" name="twitter:card" content="summary_large_image" />`,
    `<meta data-rh="true" data-prerendered="true" name="twitter:title" content="${title}" />`,
    `<meta data-rh="true" data-prerendered="true" name="twitter:description" content="${description}" />`,
    `<meta data-rh="true" data-prerendered="true" name="twitter:image" content="${image}" />`,
    schemaJson
  ];

  if (meta.noindex) {
    tags.unshift('<meta data-rh="true" data-prerendered="true" name="robots" content="noindex, nofollow" />');
  }

  if (route === '/') {
    tags.unshift('<link rel="preload" as="image" href="/assets/home/wcs-travel-pack-400w.webp" imagesrcset="/assets/home/wcs-travel-pack-400w.webp 400w, /assets/home/wcs-travel-pack.webp 800w" imagesizes="(max-width: 640px) 100vw, 420px" fetchpriority="high" />');
  }

  return tags.join('\n    ');
}

function verifyPublishedCopy(route, html) {
  const content = JSDOM.fragment(html).querySelector('.prerender');
  content.querySelectorAll('[hidden], script, style, template').forEach(node => node.remove());
  const text = content.textContent.replace(/\s+/g, ' ');
  const match = text.match(AUTHOR_TODO) ?? (route.startsWith('/blog/') ? text.match(BANNED_PHRASES) : null);
  if (match) throw new Error(`Content Compass: ${route} contains "${match[0]}"`);
}

function verifySitemap() {
  const xml = fs.readFileSync(path.join(DIST_DIR, 'sitemap.xml'), 'utf8');
  const document = new JSDOM(xml, { contentType: 'application/xml' }).window.document;
  const base = getBasePath().replace(/\/$/, '');
  const pagesDeployment = process.env.VITE_APP_URL?.replace(/\/$/, '') === 'https://arii.github.io/tech-dancer';
  const expected = new Set(SITEMAP_ROUTES.filter(route => !pagesDeployment || route !== '/blog').map(route => base + route));
  for (const location of document.querySelectorAll('url > loc')) {
    const pathname = new URL(location.textContent).pathname;
    if (!expected.delete(pathname)) throw new Error(`Unexpected or duplicate sitemap route: ${pathname}`);
  }
  if (expected.size) throw new Error(`Missing sitemap routes: ${[...expected].join(', ')}`);
}

async function generateStubs() {
  verifySitemap();
  if (!fs.existsSync(INDEX_HTML)) {
    console.error('dist/index.html not found. Run build first.');
    process.exit(1);
  }

  const rawIndexContent = fs.readFileSync(INDEX_HTML, 'utf-8');
  const indexContent = cleanInjectedHtml(rawIndexContent);
  const buildInfo = JSDOM.fragment(indexContent);
  const version = buildInfo.querySelector('meta[name="boomtick-build-version"]')?.content;
  const buildTime = buildInfo.querySelector('meta[name="boomtick-build-time"]')?.content;
  if (!version || !buildTime || !Number.isFinite(Date.parse(buildTime))) {
    throw new Error('Built index.html is missing valid footer build metadata');
  }
  const date = new Date(buildTime).toISOString();
  const footerHtml = `<footer class="prerender-footer"><p data-testid="footer-version-info">v${escapeHtml(version)} · Last updated `
    + `<time datetime="${date}">${date.slice(0, 10)} (UTC)</time></p></footer>`;

  // Visible listings for listing routes and the home page, from the same
  // markdown metadata (unlisted/draft posts are already excluded).
  const byPrefix = (prefix) => [...markdownMetaMap.entries()]
    .filter(([r]) => r.startsWith(prefix))
    .map(([r, m]) => ({ route: m.canonicalPath || r, title: m.rawTitle || m.title, date: m.date, excerpt: m.rawExcerpt }))
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const blogItems = byPrefix('/blog/');
  const listings = {
    '/blog': blogItems,
    '/gear': byPrefix('/gear/'),
    '/research': byPrefix('/research/'),
    '/': blogItems.slice(0, 5)
  };

  for (const route of filteredRoutes) {
    const dirPath = path.join(DIST_DIR, route);

    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }

    const meta = { ...getRouteMetadata(route), noindex: NOINDEX_ROUTE_SET.has(route) };
    if (meta.body) {
      meta.bodyHtml = true;
    }
    const stubContent = buildStubHtml(indexContent, route, meta, listings, footerHtml);
    verifyPublishedCopy(route, stubContent);

    const targetFile = path.join(dirPath, 'index.html');
    fs.writeFileSync(targetFile, stubContent);
    console.log(`Generated stub for ${route}: ${targetFile}`);
  }

  // Inject metadata for root route ('/') into dist/index.html
  const rootMeta = getRouteMetadata('/');
  const rootStub = buildStubHtml(indexContent, '/', rootMeta, listings, footerHtml);
  verifyPublishedCopy('/', rootStub);
  fs.writeFileSync(INDEX_HTML, rootStub);
  console.log(`Injected root route metadata into ${INDEX_HTML}`);

  console.log('SPA stubs generated successfully.');
}

// Run only when invoked directly (postbuild), so tests can import the builders.
const invokedPath = process.argv[1] ? fs.realpathSync(process.argv[1]) : '';
const modulePath = fs.realpathSync(fileURLToPath(import.meta.url));
if (invokedPath === modulePath) {
  generateStubs().catch(err => {
    console.error('Failed to generate SPA stubs:', err);
    process.exit(1);
  });
}
