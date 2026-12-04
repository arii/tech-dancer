import { createElement, type PropsWithChildren } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { useUXAuditor } from '@/features/ux-auditor/useUXAuditor';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  ['completed', [true, true, true], [true, true, true]],
  ['partial', [true, false, true], [true, false]],
  ['unavailable', [false, true, false], [false]],
] as const)('reports %s outcomes without fabricating findings', async (status, captures, analyses) => {
  const captureQueue = [...captures];
  const analysisQueue = [...analyses];
  const analyze = vi.fn(() => analysisQueue.shift()
    ? Response.json({ candidates: [{ content: { parts: [{ text: JSON.stringify({
      summary: 'Audit result',
      improvements: [{ element: 'Fixture element', issue: 'Fixture issue', suggestion: 'Fixture fix', severity: 4 }],
    }) }] } }] })
    : new Response(null, { status: 503 }));
  vi.stubGlobal('fetch', vi.fn((url: string) => Promise.resolve(url.includes('/api/ux-analyze')
    ? analyze()
    : captureQueue.shift()
      ? { ok: true, blob: async () => new Blob(['fixture'], { type: 'image/png' }) }
      : new Response(null, { status: 503 }))));
  const copy = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal('navigator', Object.assign(Object.create(navigator), { clipboard: { writeText: copy } }));
  const client = new QueryClient();
  const { result } = renderHook(useUXAuditor, { wrapper: ({ children }: PropsWithChildren) =>
    createElement(QueryClientProvider, { client }, children),
  });
  act(() => result.current.setCustomApiKey('fixture-only'));
  act(() => result.current.runUXAudit('https://example.invalid'));
  await waitFor(() => expect(result.current.activeReport?.status).toBe(status));
  expect(analyze).toHaveBeenCalledTimes(analyses.length);
  await act(() => result.current.copyMarkdown());
  const markdown = copy.mock.calls[0][0];
  expect(markdown).not.toContain('Manual Audit Required');
  expect(markdown.includes('Fixture issue')).toBe(status !== 'unavailable');
  expect(markdown.includes('Capture unavailable')).toBe(status !== 'completed');
  expect(markdown.includes('Analysis unavailable')).toBe(status !== 'completed');
});
