/**
 * Server-side half of the UX Auditor's per-viewport Gemini call.
 *
 * The prompt is built here, from validated structured fields, so the endpoint
 * cannot be used as a general-purpose proxy to the server's Gemini key.
 */

export const ANALYSIS_FOCI = [
  'Core Layout & Spacing',
  'Accessibility (WCAG)',
  'Typography',
  'Interactive Density',
] as const;

export const DESIGN_PRESETS = [
  'Flat / Minimal',
  'Modern Semi-Flat (Depth/Shadows)',
  'Unrestricted',
] as const;

// ~6 MB of base64 is plenty for a viewport screenshot.
export const MAX_IMAGE_DATA_LENGTH = 6_000_000;
const MAX_URL_LENGTH = 2048;
const MAX_NAME_LENGTH = 40;
const MAX_VIEWPORT_DIMENSION = 10_000;

export interface UXAnalyzeInput {
  viewport: { name: string; width: number; height: number };
  targetUrl: string;
  foci: (typeof ANALYSIS_FOCI)[number][];
  preset: (typeof DESIGN_PRESETS)[number];
  image: { mimeType: string; data: string } | null;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isDimension = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value > 0 && value <= MAX_VIEWPORT_DIMENSION;

/** Narrow an untrusted request body into UXAnalyzeInput, or explain why not. */
export function parseUXAnalyzeInput(body: unknown): { input: UXAnalyzeInput } | { error: string } {
  if (!isRecord(body)) return { error: 'JSON body required' };

  const { viewport, targetUrl, foci, preset, image } = body;

  if (
    !isRecord(viewport) ||
    typeof viewport.name !== 'string' ||
    !/^[A-Za-z0-9 _-]+$/.test(viewport.name) ||
    viewport.name.length > MAX_NAME_LENGTH ||
    !isDimension(viewport.width) ||
    !isDimension(viewport.height)
  ) {
    return { error: 'viewport must be { name, width, height }' };
  }

  if (typeof targetUrl !== 'string' || targetUrl.length > MAX_URL_LENGTH) {
    return { error: 'targetUrl must be a string' };
  }
  try {
    const parsed = new URL(targetUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') throw new Error('protocol');
  } catch {
    return { error: 'targetUrl must be an http(s) URL' };
  }

  if (
    !Array.isArray(foci) ||
    foci.length === 0 ||
    !foci.every((f): f is (typeof ANALYSIS_FOCI)[number] => ANALYSIS_FOCI.some((known) => known === f))
  ) {
    return { error: `foci must be a non-empty list of: ${ANALYSIS_FOCI.join(', ')}` };
  }

  if (typeof preset !== 'string' || !DESIGN_PRESETS.some((known) => known === preset)) {
    return { error: `preset must be one of: ${DESIGN_PRESETS.join(', ')}` };
  }

  let parsedImage: UXAnalyzeInput['image'] = null;
  if (image !== null && image !== undefined) {
    if (
      !isRecord(image) ||
      typeof image.mimeType !== 'string' ||
      !/^image\/[a-z]+$/.test(image.mimeType) ||
      typeof image.data !== 'string' ||
      image.data.length === 0 ||
      image.data.length > MAX_IMAGE_DATA_LENGTH
    ) {
      return { error: 'image must be { mimeType, data } with base64 data under the size limit' };
    }
    parsedImage = { mimeType: image.mimeType, data: image.data };
  }

  return {
    input: {
      viewport: { name: viewport.name, width: viewport.width, height: viewport.height },
      targetUrl,
      foci,
      preset,
      image: parsedImage,
    },
  };
}

/** Build the Gemini generateContent request body. */
export function buildGeminiRequest({ viewport, targetUrl, foci, preset, image }: UXAnalyzeInput) {
  const fociText = foci.join(', ');
  const systemPrompt = `You are a specialized ${viewport.name} UX engineer. Analyze ONLY the attached ${viewport.name} (${viewport.width}x${viewport.height}) viewport snapshot for ${targetUrl}.

Evaluation Focus Areas: ${fociText}
Design System Constraint: ${preset}

Strict Spatial & UX Rules:
1. Centering Sickness: Prevent center-alignment on multi-line body text and nav links that break western F-shaped scanning.
2. Grid Interval Compliance: Normalize disjointed padding/margin intervals.
3. Ultrawide Line Length (SEV 4.0): Flag body prose exceeding 75-80 characters per line without max-w-3xl / max-w-prose limits.
4. Tablet Breakpoint Collisions (SEV 4.5): Flag awkward or broken multi-column grid densities during intermediate tablet viewport scaling.
5. Cardocalypse: Identify carousel cards or card stacks that overlap or exceed container boundary limits.
6. Design Preset Enforcement:
   - Flat / Minimal: Enforce clean borders, structural whitespace, and zero unnecessary drop-shadows or heavy gradients. Do not request shadows on flat UI.
   - Modern Semi-Flat: Expect subtle elevation shadows and refined depth.
   - Unrestricted: Do not police subjective visual styling unless spatial rules are broken.

Limit response to the top 3-5 highest-severity, actionable issues. Respond strictly in JSON.`;

  const userQuery = `Perform scoped ${viewport.name} UX analysis for ${targetUrl}. Focus on ${fociText} under ${preset} design rules.`;

  const parts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }> = [{ text: userQuery }];
  if (image) parts.push({ inline_data: { mime_type: image.mimeType, data: image.data } });

  return {
    contents: [{ parts }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          summary: { type: 'STRING' },
          improvements: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                element: { type: 'STRING' },
                issue: { type: 'STRING' },
                suggestion: { type: 'STRING' },
                severity: { type: 'NUMBER' },
              },
            },
          },
        },
      },
    },
  };
}
