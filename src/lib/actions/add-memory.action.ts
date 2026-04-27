import { createAction, Property } from '@activepieces/pieces-framework';
import { ledgerMemAuth } from '../auth';
import { callLedgerMem, LedgerMemAuth } from '../common/client';

export const addMemory = createAction({
  auth: ledgerMemAuth,
  name: 'add_memory',
  displayName: 'Add Memory',
  description: 'Stores a new memory in the workspace.',
  props: {
    content: Property.LongText({ displayName: 'Content', required: true }),
    metadata: Property.Object({ displayName: 'Metadata', required: false }),
    actorId: Property.ShortText({ displayName: 'Actor ID', required: false }),
  },
  async run({ auth, propsValue }) {
    return callLedgerMem(auth as LedgerMemAuth, '/v1/memories', {
      method: 'POST',
      body: {
        content: propsValue.content,
        metadata: propsValue.metadata,
        actorId: propsValue.actorId || undefined,
      },
    });
  },
});
