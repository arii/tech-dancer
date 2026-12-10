import { access, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const target = process.argv[2];
if (!target) throw new Error('Usage: node scripts/redirect-pages-mirror.mjs <build directory>');

const canonicalOrigin = 'https://boomtick.blog';

async function replacePages(directory, segments = []) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      await replacePages(file, [...segments, encodeURIComponent(entry.name)]);
    } else if (entry.name === 'index.html') {
      const destination = `${canonicalOrigin}/${segments.join('/')}`;
      await writeFile(file, `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>BoomTick has moved</title>
    <meta name="robots" content="noindex, follow">
    <link rel="canonical" href="${destination}">
    <meta http-equiv="refresh" content="0; url=${destination}">
  </head>
  <body><p>Continue to <a href="${destination}">BoomTick</a>.</p></body>
</html>
`);
    }
  }
}

await Promise.all(['index.html', 'blog/index.html'].map(file => access(join(target, file))));
await replacePages(target);
