import { describe, it, expect, beforeAll } from 'vitest';
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { JSDOM } from 'jsdom';
import { HOME_METADATA, getRouteMetadataOverride } from '../../src/config/route-metadata';

const BASE_URL = 'https://boomtick.blog';

function parseHead(html: string) {
  const doc = new JSDOM(html).window.document;
  return {
    title: doc.querySelector('title'),
    description: doc.querySelector('meta[name="description"]'),
    canonicals: [...doc.querySelectorAll('link[rel="canonical"]')],
    ogTitle: doc.querySelector('meta[property="og:title"]'),
    ogDescription: doc.querySelector('meta[property="og:description"]'),
    twitterTitle: doc.querySelector('meta[name="twitter:title"]'),
  };
}

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const INDEX_HTML = path.join(DIST_DIR, 'index.html');
const ABOUT_INDEX_HTML = path.join(DIST_DIR, 'about', 'index.html');
const RESEARCH_INDEX_HTML = path.join(DIST_DIR, 'research', 'index.html');

function findIndexHtmlFiles(dir: string): string[] {
  let results: string[] = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(findIndexHtmlFiles(filePath));
    } else if (file === 'index.html') {
      results.push(filePath);
    }
  }
  return results;
}

describe('SPA Stubs & Root Meta Tag Generation', () => {
  beforeAll(() => {
    const env = { ...process.env };
    // The Vite config disables sitemap generation in Vitest, not in a production build.
    delete env.VITEST;
    execFileSync('pnpm', ['run', 'build'], { env, stdio: 'inherit' });
  }, 120000);

  it('injects route-specific metadata for the root route in dist/index.html', () => {
    expect(fs.existsSync(INDEX_HTML)).toBe(true);
    const head = parseHead(fs.readFileSync(INDEX_HTML, 'utf-8'));

    // Parsed values must equal the Home contract in route-metadata.ts, so a
    // copy change updates one source instead of breaking stale literals here.
    expect(head.title?.getAttribute('data-rh')).toBe('true');
    expect(head.title?.getAttribute('data-prerendered')).toBe('true');
    expect(head.title?.textContent).toBe(HOME_METADATA.title);
    expect(head.description?.getAttribute('content')).toBe(HOME_METADATA.description);
    expect(head.canonicals).toHaveLength(1);
    expect(head.canonicals[0]?.getAttribute('href')).toBe(`${BASE_URL}/`);
    expect(head.ogTitle?.getAttribute('content')).toBe(HOME_METADATA.title);
    expect(head.ogDescription?.getAttribute('content')).toBe(HOME_METADATA.description);
    expect(head.twitterTitle?.getAttribute('content')).toBe(HOME_METADATA.title);
  });

  it('ensures sub-routes maintain their custom metadata without root tag pollution', () => {
    expect(fs.existsSync(ABOUT_INDEX_HTML)).toBe(true);
    const about = parseHead(fs.readFileSync(ABOUT_INDEX_HTML, 'utf-8'));
    const aboutMeta = getRouteMetadataOverride('/about');

    expect(aboutMeta).toBeDefined();
    expect(about.title?.textContent).toBe(aboutMeta?.title);
    expect(about.description?.getAttribute('content')).toBe(aboutMeta?.description);
    expect(about.canonicals).toHaveLength(1);
    expect(about.canonicals[0]?.getAttribute('href')).toBe(`${BASE_URL}/about`);

    expect(fs.existsSync(RESEARCH_INDEX_HTML)).toBe(true);
    const research = parseHead(fs.readFileSync(RESEARCH_INDEX_HTML, 'utf-8'));

    expect(research.title?.textContent).toBe('Experiments | BoomTick.blog');
    expect(research.canonicals).toHaveLength(1);
    expect(research.canonicals[0]?.getAttribute('href')).toBe(`${BASE_URL}/research`);
  });

  it('verifies strictly single title, meta description, and canonical tags before and after hydration across generated stubs', () => {
    const indexFiles = findIndexHtmlFiles(DIST_DIR).filter(p => !p.includes('previews/index.html'));
    expect(indexFiles.length).toBeGreaterThan(10);

    for (const filePath of indexFiles) {
      const relativePath = path.relative(DIST_DIR, filePath);
      const content = fs.readFileSync(filePath, 'utf-8');

      // Check pre-rendered HTML DOM (before client-side hydration)
      const dom = new JSDOM(content);
      const doc = dom.window.document;

      const titles = doc.querySelectorAll('title');
      const descriptions = doc.querySelectorAll('meta[name="description"]');
      const canonicals = doc.querySelectorAll('link[rel="canonical"]');

      expect(titles.length, `Pre-rendered duplicate title found in ${relativePath}`).toBe(1);
      expect(descriptions.length, `Pre-rendered duplicate meta description found in ${relativePath}`).toBe(1);
      expect(canonicals.length, `Pre-rendered duplicate canonical link found in ${relativePath}`).toBe(1);

      // Verify that data-prerendered="true" and data-rh="true" are present
      expect(titles[0].getAttribute('data-prerendered')).toBe('true');
      expect(titles[0].getAttribute('data-rh')).toBe('true');

      // Simulate client-side mount / hydration cleanup (useLayoutEffect behavior from SEO.tsx)
      // and client-side Helmet tag injection
      const prerenderedTags = doc.querySelectorAll('head [data-prerendered="true"]');
      prerenderedTags.forEach(el => el.remove());

      const hydratedTitle = doc.createElement('title');
      hydratedTitle.setAttribute('data-rh', 'true');
      hydratedTitle.textContent = titles[0].textContent;
      doc.head.appendChild(hydratedTitle);

      const hydratedDesc = doc.createElement('meta');
      hydratedDesc.setAttribute('data-rh', 'true');
      hydratedDesc.setAttribute('name', 'description');
      hydratedDesc.setAttribute('content', descriptions[0].getAttribute('content') || '');
      doc.head.appendChild(hydratedDesc);

      const hydratedCanonical = doc.createElement('link');
      hydratedCanonical.setAttribute('data-rh', 'true');
      hydratedCanonical.setAttribute('rel', 'canonical');
      hydratedCanonical.setAttribute('href', canonicals[0].getAttribute('href') || '');
      doc.head.appendChild(hydratedCanonical);

      // Verify exactly 1 title, meta description, and canonical link remain in the DOM after hydration
      const postCleanupTitles = doc.querySelectorAll('title');
      const postCleanupDescriptions = doc.querySelectorAll('meta[name="description"]');
      const postCleanupCanonicals = doc.querySelectorAll('link[rel="canonical"]');

      expect(postCleanupTitles.length, `Post-hydration title count in ${relativePath}`).toBe(1);
      expect(postCleanupDescriptions.length, `Post-hydration meta description count in ${relativePath}`).toBe(1);
      expect(postCleanupCanonicals.length, `Post-hydration canonical link count in ${relativePath}`).toBe(1);
    }
  }, 30000);

  it('verifies every generated route stub in dist/ contains a valid semantic <h1> tag under 150 characters', () => {
    const indexFiles = findIndexHtmlFiles(DIST_DIR);
    expect(indexFiles.length).toBeGreaterThan(10); // Expect all discovered sitemap route stubs

    for (const filePath of indexFiles) {
      const relativePath = path.relative(DIST_DIR, filePath);
      const content = fs.readFileSync(filePath, 'utf-8');

      const dom = new JSDOM(content);
      const h1Element = dom.window.document.querySelector('h1');
      expect(h1Element, `Missing static <h1> tag in pre-rendered stub: ${relativePath}`).not.toBeNull();

      if (h1Element) {
        const textOnly = (h1Element.textContent || '').trim();
        expect(textOnly.length, `Heading text empty in ${relativePath}`).toBeGreaterThan(0);
        expect(textOnly.length, `Heading text exceeds 150 chars in ${relativePath}: "${textOnly}"`).toBeLessThanOrEqual(150);
      }
    }
  }, 30000);

  it('prerenders real visible article body text into post stubs', () => {
    const POST_SLUG = '2026-04-18-halloween-costumes';
    const postPath = path.join(DIST_DIR, 'blog', POST_SLUG, 'index.html');
    expect(fs.existsSync(postPath)).toBe(true);
    const postHtml = fs.readFileSync(postPath, 'utf-8');

    const source = fs.readFileSync(
      path.resolve(process.cwd(), 'content', 'posts', `${POST_SLUG}.md`),
      'utf-8'
    );
    // A section heading from deep in the markdown body must appear as visible text
    const body = source.slice(source.indexOf('---', 4) + 3);
    const headingLine = body.split('\n').map((l) => l.trim()).find((l) => l.startsWith('## '));
    expect(headingLine, 'test premise: post has a ## section heading').toBeDefined();

    const dom = new JSDOM(postHtml);
    const article = dom.window.document.querySelector('main#main-content .prerender article');
    expect(article, 'post stub must carry a visible prerendered article').not.toBeNull();
    expect(article!.textContent).toContain(headingLine!.replace(/^## /, ''));
    expect((article!.textContent || '').length).toBeGreaterThan(500);

    // The article h1 is visible, not sr-only clipped
    const h1 = article!.querySelector('h1');
    expect(h1).not.toBeNull();
    expect(h1!.getAttribute('class') || '').not.toContain('sr-only');
  });

  it('prerenders a visible post list with links on the /blog stub', () => {
    const blogHtml = fs.readFileSync(path.join(DIST_DIR, 'blog', 'index.html'), 'utf-8');
    const dom = new JSDOM(blogHtml);
    const links = dom.window.document.querySelectorAll(
      'main#main-content .prerender ul.prerender-list a[href^="/blog/"]'
    );
    expect(links.length).toBeGreaterThan(10);
  });

  it('excludes unlisted posts from the sitemap and from generated stubs', () => {
    const sitemap = fs.readFileSync(path.join(DIST_DIR, 'sitemap.xml'), 'utf-8');
    const UNLISTED = fs.readdirSync('content/posts')
      .filter(file => file.endsWith('.md') && /^unlisted: true$/m.test(fs.readFileSync(path.join('content/posts', file), 'utf8')))
      .map(file => file.slice(0, -3));
    for (const slug of UNLISTED) {
      // Test premise: the posts are still marked unlisted in frontmatter
      const postSource = fs.readFileSync(
        path.resolve(process.cwd(), 'content', 'posts', `${slug}.md`),
        'utf-8'
      );
      expect(postSource).toContain('unlisted: true');

      expect(sitemap, `sitemap must not advertise unlisted ${slug}`).not.toContain(slug);
      expect(fs.existsSync(path.join(DIST_DIR, 'blog', slug, 'index.html'))).toBe(false);
    }
  });
});
