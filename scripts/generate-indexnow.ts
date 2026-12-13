import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function getIndexNowKey(): string | undefined {
  const key = process.env.INDEXNOW_KEY?.trim() || process.env.VITE_INDEXNOW_KEY?.trim();
  if (key && !/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    throw new Error('Invalid IndexNow key: expected 8–128 ASCII letters, digits, or hyphens.');
  }
  return key;
}

function generateIndexNowKeyFile() {
  const key = getIndexNowKey();
  if (!key) {
    if (process.env.VERCEL_ENV === 'production') {
      throw new Error('Missing INDEXNOW_KEY in the Vercel Production build environment.');
    }
    console.log('IndexNow key file not generated: no key configured for this build.');
    return;
  }

  const dist = path.resolve('dist');
  mkdirSync(dist, { recursive: true });
  writeFileSync(path.join(dist, `${key}.txt`), key, 'utf8');
  console.log('Generated IndexNow verification file in the deployment root.');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  generateIndexNowKeyFile();
}
