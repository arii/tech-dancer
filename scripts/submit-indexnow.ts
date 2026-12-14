import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getIndexNowKey } from './generate-indexnow.js';
import { CONTENT_DIR_MAP } from './content-loader.js';
import { parseFrontmatter, resolveContentSlug } from '../src/lib/content/frontmatter.js';
import { getAllRoutes } from '../src/lib/routes-discovery.js';

function git(...args: string[]) {
  return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

function getChangedRoutes(routes: string[], base: string | undefined) {
  if (!base) return routes;
  if (!/^[0-9a-f]{40}$/.test(base)) throw new Error('INDEXNOW_BASE_SHA must be a full Git commit SHA.');
  const files = git('diff', '--no-renames', '--name-only', '-z', base, 'HEAD').split('\0').filter(Boolean);

  if (files.some(file => /^(?:src\/|public\/|scripts\/|api\/|package\.json$|pnpm-lock\.yaml$|index\.html$|vite\.config\.|vercel\.json$)/.test(file))) {
    return routes;
  }

  const changed = new Set<string>();
  for (const file of files) {
    if (!file.startsWith('content/')) continue;
    const entry = Object.entries(CONTENT_DIR_MAP).find(([, directory]) => file.startsWith(directory + '/'));
    if (!entry || !file.endsWith('.md')) return routes;
    const [prefix] = entry;
    const section = prefix === '/blog-internal' ? '/blog' : prefix;
    changed.add('/');
    changed.add(section);
    if (git('ls-tree', '--name-only', 'HEAD', '--', file).trim()) {
      const { data } = parseFrontmatter(git('show', `HEAD:${file}`));
      changed.add(`${section}/${resolveContentSlug(file, data.slug)}`);
    }
  }
  return routes.filter(route => changed.has(route));
}

function detail(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  const cause = error instanceof Error && error.cause instanceof Error ? `: ${error.cause.message}` : '';
  return message + cause;
}

async function submitIndexNow() {
  const key = getIndexNowKey();
  if (!key) throw new Error('Missing INDEXNOW_KEY; configure the key used by the production build.');

  const site = new URL(process.env.INDEXNOW_APP_URL || 'https://boomtick.blog');
  if (!['https:', 'http:'].includes(site.protocol) || site.href !== site.origin + '/') {
    throw new Error('INDEXNOW_APP_URL must be an HTTP(S) origin with no credentials, path, query, or fragment.');
  }
  const keyLocation = new URL(`/${key}.txt`, site).href;
  const verification = await fetch(keyLocation, { redirect: 'manual', signal: AbortSignal.timeout(15_000) });
  if (verification.status !== 200) throw new Error(`Live key file returned HTTP ${verification.status}; expected 200.`);
  if (await verification.text() !== key) throw new Error('Live key file body does not exactly match INDEXNOW_KEY.');

  const changed = getChangedRoutes(getAllRoutes().sitemap, process.env.INDEXNOW_BASE_SHA);
  if (!changed.length) {
    console.log('IndexNow not submitted: no changed indexable URLs.');
    return;
  }

  const urlList = changed.map(route => new URL(route, site).href);
  const response = await fetch('https://www.bing.com/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: site.hostname, key, keyLocation, urlList }),
    redirect: 'error',
    signal: AbortSignal.timeout(30_000),
  });
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`IndexNow rejected ${urlList.length} URLs for ${site.hostname} (HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ''}).`);
  }
  const outcome = response.status === 202 ? 'queued; key validation pending' : 'accepted';
  console.log(`Bing IndexNow ${outcome}: ${urlList.length} URLs for ${site.hostname} (HTTP ${response.status}).`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  submitIndexNow().catch(error => {
    const key = getIndexNowKeyForRedaction();
    const message = detail(error);
    console.error(`IndexNow failed: ${key ? message.replaceAll(key, '[redacted]') : message}`);
    process.exitCode = 1;
  });
}

function getIndexNowKeyForRedaction() {
  return process.env.INDEXNOW_KEY?.trim() || process.env.VITE_INDEXNOW_KEY?.trim();
}
