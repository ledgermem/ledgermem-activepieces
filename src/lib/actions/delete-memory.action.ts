import { createAction, Property } from '@activepieces/pieces-framework';
import { ledgerMemAuth } from '../auth';
import { callLedgerMem, LedgerMemAuth } from '../common/client';

export const deleteMemory = createAction({
  auth: ledgerMemAuth,
  name: 'delete_memory',
  displayName: 'Delete Memory',
  description: 'Permanently deletes a memory by ID.',
  props: {
    id: Property.ShortText({ displayName: 'Memory ID', required: true }),
  },
  async run({ auth, propsValue }) {
    await callLedgerMem(auth as LedgerMemAuth, `/v1/memories/${encodeURIComponent(propsValue.id)}`, {
      method: 'DELETE',
    });
    return { id: propsValue.id, deleted: true };
  },
});
