import fs from 'fs';
import { execFileSync } from 'node:child_process';
import { match } from 'path-to-regexp';
import vercel from '../../vercel.json';
import path from 'path';
import { CONTENT_DIR_MAP, getContentSlugs } from '../../scripts/content-loader.ts';
import { routes } from '../config/routes.ts';
import { RESEARCH_TOOLS } from '../config/research-tools.ts';

/**
 * Resolves the canonical path for a route or tool.
 */
function resolveCanonical(path: string, config?: { canonicalPath?: string }): string {
  return config?.canonicalPath || path;
}

/**
 * Gets the modification time of a source file.
 */
function getFileLastMod(filePath: string): string {
  try {
    // filePath is derived from internal route config, safe from traversal
    // nosemgrep: javascript.lang.security.audit.path-traversal.path-join-resolve-traversal.path-join-resolve-traversal
    const committed = execFileSync('git', ['log', '-1', '--format=%cI', '--', filePath], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (committed) return new Date(committed).toISOString();
  } catch {
    // Source archives do not necessarily include Git history.
  }
  return fs.statSync(path.resolve(process.cwd(), filePath)).mtime.toISOString();
}

/**
 * Discovers all application routes from various sources.
 * Centralizes discovery logic to prevent duplication and drift.
 *
 * Used by:
 * - vite.config.ts (for sitemap generation)
 * - scripts/generate-spa-stubs.mjs (for SPA 200 OK stubs)
 * - src/config/routes.ts (potential for runtime validation)
 */
export function getAllRoutes() {
  // 3. Dynamic content routes discovered from file system
  const contentRoutes = Object.entries(CONTENT_DIR_MAP).flatMap(([prefix, dir]) => {
    const actualPrefix = prefix === '/blog-internal' ? '/blog' : prefix;
    return getContentSlugs(dir, actualPrefix)
      .filter(item => !item.slug.startsWith('/events'))
      .map(item => ({
        path: item.slug,
        lastmod: item.lastmod
      }));
  });

  // Group content by directory to find the latest modification for listing pages
  const contentLastModMap: Record<string, string> = {};
  Object.entries(CONTENT_DIR_MAP).forEach(([prefix, dir]) => {
    const items = getContentSlugs(dir, prefix);
    if (items.length > 0) {
      contentLastModMap[prefix] = items.reduce((latest, current) =>
        current.lastmod > latest ? current.lastmod : latest, items[0].lastmod);
    }
  });

  // 1. Static routes from configuration (excluding parameterized and catch-all)
  // Use canonicalPath if available
  const allStaticRoutes = routes
    .filter(r => r.path !== '*' && !r.path.includes(':') && !r.path.startsWith('/events') && !r.loader)
    .map(r => {
      let lastmod;
      if (contentLastModMap[r.path]) {
        lastmod = contentLastModMap[r.path];
      } else if (r.path === '/') {
        // For home page, use the latest modification of any content
        lastmod = Object.values(contentLastModMap).reduce((latest, current) =>
          current > latest ? current : latest, getFileLastMod('src/pages/Home.tsx'));
      } else {
        // Fallback to the component file's modification time
        const fileName = r.path === '/shipping' ? 'ShippingPolicy'
          : r.path === '/wcs-navigator' ? 'WCSNavigator'
          : r.path.slice(1).split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('');
        lastmod = getFileLastMod(`src/pages/${fileName}.tsx`);
      }

      return {
        path: resolveCanonical(r.path, r),
        lastmod,
        sitemap: r.sitemap !== false,
        stub: (r as { stub?: boolean }).stub !== false
      };
    });

  // 2. Dynamic research tool routes
  // Use canonicalPath if available to avoid duplicates (e.g. /wcs-navigator vs /research/wcs-navigator)
  const toolRoutes = RESEARCH_TOOLS.map(tool => ({
    path: resolveCanonical(`/research/${tool.id}`, tool),
    lastmod: getFileLastMod('src/config/research-tools.ts'),
    sitemap: false
  }));

  // Gear item pages are short product notes and tool pages are interactive apps;
  // both are kept out of search so indexed pages are the long-form articles.
  // A tool path that is also a published study renders the article, so it stays indexed.
  const contentPaths = new Set(contentRoutes.map(r => r.path));
  const noindexPaths = new Set([
    ...contentRoutes.filter(r => r.path.startsWith('/gear/')).map(r => r.path),
    ...toolRoutes.map(r => r.path).filter(path => !contentPaths.has(path))
  ]);

  const contentRoutesMapped = contentRoutes.map(r => ({ ...r, sitemap: !noindexPaths.has(r.path), stub: true }));
  const toolRoutesMapped = toolRoutes.map(r => ({ ...r, stub: true }));

  const allRoutesRaw = [...allStaticRoutes, ...toolRoutesMapped, ...contentRoutesMapped];
  const redirects = vercel.redirects
    .filter(rule => !('has' in rule))
    .map(rule => match(rule.source.replace(/:(\w+)\*/g, '{*$1}')));
  const sitemapPaths = new Set(allRoutesRaw
    .filter(r => r.sitemap && !noindexPaths.has(r.path) && !redirects.some(redirect => redirect(r.path)))
    .map(r => r.path));

  // Deduplicate by path, retaining the latest source date.
  // The `stub` property indicates whether a dummy `index.html` file (a SPA stub) should be generated for this route
  // during the build process to support direct navigation without 404ing on static hosts like GitHub pages.
  // It defaults to true for most paths, but can be disabled.
  const uniqueRoutesMap = new Map<string, { lastmod: string, sitemap: boolean, stub?: boolean }>();
  allRoutesRaw.forEach(r => {
    const existing = uniqueRoutesMap.get(r.path);
    if (!existing || r.lastmod > existing.lastmod) {
      uniqueRoutesMap.set(r.path, {
        lastmod: r.lastmod,
        sitemap: sitemapPaths.has(r.path),
        stub: (r as { stub?: boolean }).stub !== false
      });
    }
  });

  const uniqueRoutes = Array.from(uniqueRoutesMap.entries()).map(([path, info]) => ({
    path,
    ...info
  }));

  const sitemapRoutes = uniqueRoutes.filter(r => r.sitemap);

  return {
    static: allStaticRoutes.filter(r => r.sitemap).map(r => r.path),
    tools: toolRoutes.map(r => r.path),
    content: contentRoutes.map(r => r.path),
    stubs: uniqueRoutes.filter(r => r.stub).map(r => r.path),
    sitemap: sitemapRoutes.map(r => r.path),
    noindex: Array.from(noindexPaths),
    all: sitemapRoutes.map(r => r.path),
    detailed: sitemapRoutes
  };
}
