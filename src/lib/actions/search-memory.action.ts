import { createAction, Property } from '@activepieces/pieces-framework';
import { ledgerMemAuth } from '../auth';
import { callLedgerMem, LedgerMemAuth } from '../common/client';

export const searchMemory = createAction({
  auth: ledgerMemAuth,
  name: 'search_memory',
  displayName: 'Search Memory',
  description: 'Semantic search across the workspace memory store.',
  props: {
    query: Property.LongText({ displayName: 'Query', required: true }),
    limit: Property.Number({ displayName: 'Limit', required: false, defaultValue: 5 }),
    actorId: Property.ShortText({ displayName: 'Actor ID', required: false }),
  },
  async run({ auth, propsValue }) {
    return callLedgerMem(auth as LedgerMemAuth, '/v1/search', {
      method: 'POST',
      body: {
        query: propsValue.query,
        limit: propsValue.limit,
        actorId: propsValue.actorId || undefined,
      },
    });
  },
});
