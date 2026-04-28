import { createAction, Property } from '@activepieces/pieces-framework';
import { ledgerMemAuth } from '../auth';
import { callLedgerMem, LedgerMemAuth } from '../common/client';

export const updateMemory = createAction({
  auth: ledgerMemAuth,
  name: 'update_memory',
  displayName: 'Update Memory',
  description: 'Updates the content or metadata of an existing memory.',
  props: {
    id: Property.ShortText({ displayName: 'Memory ID', required: true }),
    content: Property.LongText({ displayName: 'Content', required: false }),
    metadata: Property.Object({ displayName: 'Metadata', required: false }),
  },
  async run({ auth, propsValue }) {
    const body: Record<string, unknown> = {};
    if (propsValue.content) body.content = propsValue.content;
    if (propsValue.metadata) body.metadata = propsValue.metadata;
    return callLedgerMem(auth as LedgerMemAuth, `/v1/memories/${encodeURIComponent(propsValue.id)}`, {
      method: 'PATCH',
      body,
    });
  },
});
