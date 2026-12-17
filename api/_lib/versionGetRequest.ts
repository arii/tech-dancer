import type { VercelRequest, VercelResponse } from '@vercel/node';
import { type Ecosystem, MAX_PARAM_LENGTH } from './versions.js';

const VALID: Ecosystem[] = ['npm', 'node', 'gh-action'];

interface VersionGetParams {
  ecosystem: Ecosystem;
  name?: string;
}

/**
 * Shared ecosystem/name/candidate rules for the GET endpoints and the
 * batch endpoint (#5072). Inputs are untrusted: non-string fields are
 * validation failures, never coerced. Returns the first error message
 * or null when the fields are usable.
 */
export function validateVersionFields(
  ecosystem: unknown,
  name: unknown,
  candidate: unknown,
  requireCandidate: boolean,
): string | null {
  if (typeof ecosystem !== 'string' || !VALID.includes(ecosystem as Ecosystem)) {
    return `ecosystem must be one of: ${VALID.join(', ')}`;
  }
  if (requireCandidate && (typeof candidate !== 'string' || candidate.length === 0)) {
    return 'candidate is required, e.g. candidate=v4';
  }
  if (candidate !== undefined && typeof candidate !== 'string') {
    return 'candidate must be a string';
  }
  if (typeof candidate === 'string' && candidate.length > MAX_PARAM_LENGTH) {
    return `candidate must be ${MAX_PARAM_LENGTH} characters or fewer`;
  }
  if (name !== undefined && typeof name !== 'string') {
    return 'name must be a string';
  }
  if (typeof name === 'string' && name.length > MAX_PARAM_LENGTH) {
    return `name must be ${MAX_PARAM_LENGTH} characters or fewer`;
  }
  if (ecosystem !== 'node' && !name) {
    return `name is required for ecosystem=${ecosystem}`;
  }
  return null;
}

export function prepareVersionGetRequest(req: VercelRequest, res: VercelResponse, requireCandidate: true): (VersionGetParams & {candidate: string}) | null;
export function prepareVersionGetRequest(req: VercelRequest, res: VercelResponse, requireCandidate?: false): VersionGetParams | null;
/** Retain the GET endpoints' shared headers, coercion, and validation order. */
export function prepareVersionGetRequest(req: VercelRequest, res: VercelResponse, requireCandidate = false): (VersionGetParams & {candidate?: string}) | null {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate=3600');

  if (req.method === 'OPTIONS') { res.status(204).end(); return null; }
  if (req.method !== 'GET') { res.status(405).json({error: 'GET only'}); return null; }

  const ecosystem = String(req.query.ecosystem ?? '') as Ecosystem;
  const name = req.query.name ? String(req.query.name) : undefined;
  const candidate = requireCandidate && req.query.candidate ? String(req.query.candidate) : undefined;
  const error = validateVersionFields(ecosystem, name, candidate, requireCandidate);
  if (error) { res.status(400).json({error}); return null; }
  return {ecosystem, name, ...(requireCandidate ? {candidate} : {})};
}
