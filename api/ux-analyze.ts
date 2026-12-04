import type { VercelRequest, VercelResponse } from '@vercel/node';
import { buildGeminiRequest, parseUXAnalyzeInput } from './_lib/uxAnalyze.js';

// The Gemini key lives only in server env (GEMINI_API_KEY) — never in a VITE_* var,
// which would be bundled into the public site.
const DEFAULT_MODEL = 'gemini-3.5-flash';

export const config = { api: { bodyParser: { sizeLimit: '8mb' } } };

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'POST only' });
  }

  // An optional per-request key typed into the UX Auditor page overrides the server key.
  const headerKey = req.headers['x-user-api-key'];
  const apiKey = (typeof headerKey === 'string' && headerKey) || process.env.GEMINI_API_KEY || '';
  if (!apiKey) {
    return res.status(503).json({ error: 'UX analysis is not configured: GEMINI_API_KEY is missing' });
  }

  const parsed = parseUXAnalyzeInput(req.body);
  if ('error' in parsed) return res.status(400).json({ error: parsed.error });

  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  try {
    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify(buildGeminiRequest(parsed.input)),
      },
    );
    const payload: unknown = await upstream.json().catch(() => ({}));
    return res.status(upstream.ok ? 200 : upstream.status).json(payload);
  } catch {
    return res.status(502).json({ error: 'Upstream analysis request failed' });
  }
}
