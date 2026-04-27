export interface LedgerMemAuth {
  apiKey: string;
  workspaceId: string;
  baseUrl?: string;
}

const defaultBase = 'https://api.proofly.dev';

const buildHeaders = (auth: LedgerMemAuth): Record<string, string> => ({
  Authorization: `Bearer ${auth.apiKey}`,
  'x-workspace-id': auth.workspaceId,
  'Content-Type': 'application/json',
  'User-Agent': 'ledgermem-activepieces/0.1.0',
});

export async function callLedgerMem<T>(
  auth: LedgerMemAuth,
  path: string,
  init: { method: string; body?: unknown; query?: Record<string, string | number | undefined> } = {
    method: 'GET',
  },
): Promise<T> {
  const base = auth.baseUrl ?? defaultBase;
  const url = new URL(`${base}${path}`);
  if (init.query) {
    Object.entries(init.query).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
    });
  }
  const response = await fetch(url.toString(), {
    method: init.method,
    headers: buildHeaders(auth),
    body: init.body ? JSON.stringify(init.body) : undefined,
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`LedgerMem ${init.method} ${path} failed: ${response.status} ${text}`);
  }
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}
