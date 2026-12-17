import { beforeEach, describe, expect, it, vi } from 'vitest';

const { resolveComparison } = vi.hoisted(() => ({ resolveComparison: vi.fn() }));

vi.mock('../../api/_lib/versions.js', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../api/_lib/versions.js')>();
  return { ...actual, resolveComparison };
});

import handler from '../../api/batch-compare.js';

function fakeExchange(body: unknown) {
  const res = {
    statusCode: 0,
    payload: undefined as unknown,
    setHeader: vi.fn(),
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      this.payload = payload;
      return this;
    },
    end() {
      return this;
    },
  };
  const req = { method: 'POST', body, query: {}, headers: {} };
  return { req, res };
}

beforeEach(() => {
  resolveComparison.mockReset();
  resolveComparison.mockResolvedValue({ status: 'current' });
});

describe('batch-compare input validation (#5072)', () => {
  it('rejects a numeric candidate per-item without calling upstream for it, while a valid sibling resolves', async () => {
    const { req, res } = fakeExchange([
      { ecosystem: 'npm', name: 'react', candidate: 9 },
      { ecosystem: 'npm', name: 'react', candidate: '19.0.0' },
    ]);
    await handler(req as never, res as never);
    expect(res.statusCode).toBe(200);
    const results = res.payload as Array<Record<string, unknown>>;
    expect(results[0].error).toMatch(/candidate/);
    expect(results[1]).toEqual({ status: 'current' });
    expect(resolveComparison).toHaveBeenCalledTimes(1);
    expect(resolveComparison).toHaveBeenCalledWith('npm', '19.0.0', 'react');
  });

  it('rejects malformed fields per-item: bad ecosystem, numeric name, missing name, over-long candidate', async () => {
    const long = 'x'.repeat(65);
    const { req, res } = fakeExchange([
      { ecosystem: 'pypi', name: 'a', candidate: '1' },
      { ecosystem: 'npm', name: 42, candidate: '1' },
      { ecosystem: 'npm', candidate: '1' },
      { ecosystem: 'node', candidate: long },
      null,
      'npm',
    ]);
    await handler(req as never, res as never);
    expect(res.statusCode).toBe(200);
    const results = res.payload as Array<Record<string, unknown>>;
    expect(results).toHaveLength(6);
    for (const result of results) expect(typeof result.error).toBe('string');
    expect(resolveComparison).not.toHaveBeenCalled();
  });

  it('keeps the 25-item cap and non-array rejection', async () => {
    const tooMany = fakeExchange(
      Array.from({ length: 26 }, () => ({ ecosystem: 'node', candidate: '1' })),
    );
    await handler(tooMany.req as never, tooMany.res as never);
    expect(tooMany.res.statusCode).toBe(400);
    expect(resolveComparison).not.toHaveBeenCalled();

    const notArray = fakeExchange({ ecosystem: 'node', candidate: '1' });
    await handler(notArray.req as never, notArray.res as never);
    expect(notArray.res.statusCode).toBe(400);
  });
});
