import { createTrigger, TriggerStrategy, Property } from '@activepieces/pieces-framework';
import { ledgerMemAuth } from '../auth';
import { callLedgerMem, LedgerMemAuth } from '../common/client';

interface MemoryItem {
  id: string;
  content: string;
  createdAt: string;
}

interface ListResponse {
  items: MemoryItem[];
}

export const newMemory = createTrigger({
  auth: ledgerMemAuth,
  name: 'new_memory',
  displayName: 'New Memory',
  description: 'Triggers when a new memory is added to the workspace.',
  type: TriggerStrategy.POLLING,
  props: {
    limit: Property.Number({ displayName: 'Batch Size', required: false, defaultValue: 25 }),
  },
  sampleData: {
    id: 'mem_01HXYZ',
    content: 'Reminder: ship the v2 API on Friday.',
    createdAt: '2026-04-28T10:00:00Z',
  },
  async onEnable({ store }) {
    await store.put('lastSeen', new Date().toISOString());
  },
  async onDisable({ store }) {
    await store.delete('lastSeen');
  },
  async test({ auth, propsValue }) {
    const response = await callLedgerMem<ListResponse>(auth as LedgerMemAuth, '/v1/memories', {
      method: 'GET',
      query: { limit: propsValue.limit ?? 5 },
    });
    return response.items ?? [];
  },
  async run({ auth, propsValue, store }) {
    const lastSeen = (await store.get<string>('lastSeen')) ?? '';
    const response = await callLedgerMem<ListResponse>(auth as LedgerMemAuth, '/v1/memories', {
      method: 'GET',
      query: { limit: propsValue.limit ?? 25 },
    });
    const items = response.items ?? [];
    const fresh = items.filter((m) => !lastSeen || m.createdAt > lastSeen);
    if (fresh.length > 0) {
      // Track the maximum createdAt so we never re-emit older items, regardless
      // of the order returned by the API.
      const maxCreatedAt = fresh.reduce(
        (acc, m) => (m.createdAt > acc ? m.createdAt : acc),
        fresh[0].createdAt,
      );
      await store.put('lastSeen', maxCreatedAt);
    }
    return fresh;
  },
});
