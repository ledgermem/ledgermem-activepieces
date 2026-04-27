import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { callLedgerMem } from '../src/lib/common/client';

const auth = { apiKey: 'k', workspaceId: 'w' };

beforeEach(() => {
  global.fetch = vi.fn() as unknown as typeof fetch;
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('callLedgerMem', () => {
  it('sends auth headers and JSON body', async () => {
    (global.fetch as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ id: 'mem_1', content: 'hi' }),
    });
    const result = await callLedgerMem(auth, '/v1/memories', {
      method: 'POST',
      body: { content: 'hi' },
    });
    expect(result).toEqual({ id: 'mem_1', content: 'hi' });
    const [url, init] = (global.fetch as unknown as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(url).toBe('https://api.proofly.dev/v1/memories');
    expect(init.headers.Authorization).toBe('Bearer k');
    expect(init.headers['x-workspace-id']).toBe('w');
    expect(init.body).toBe(JSON.stringify({ content: 'hi' }));
  });

  it('throws on non-2xx', async () => {
    (global.fetch as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: false,
      status: 401,
      text: async () => 'unauthorized',
    });
    await expect(
      callLedgerMem(auth, '/v1/search', { method: 'POST', body: {} }),
    ).rejects.toThrow(/401/);
  });

  it('returns undefined for 204', async () => {
    (global.fetch as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: true,
      status: 204,
    });
    const result = await callLedgerMem(auth, '/v1/memories/mem_x', { method: 'DELETE' });
    expect(result).toBeUndefined();
  });

  it('serialises query params', async () => {
    (global.fetch as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ items: [] }),
    });
    await callLedgerMem(auth, '/v1/memories', {
      method: 'GET',
      query: { limit: 10, cursor: undefined },
    });
    const [url] = (global.fetch as unknown as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(url).toBe('https://api.proofly.dev/v1/memories?limit=10');
  });
});
