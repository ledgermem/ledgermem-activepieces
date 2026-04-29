import { createPiece } from '@activepieces/pieces-framework';
import { ledgerMemAuth } from './lib/auth';
import { addMemory } from './lib/actions/add-memory.action';
import { searchMemory } from './lib/actions/search-memory.action';
import { updateMemory } from './lib/actions/update-memory.action';
import { deleteMemory } from './lib/actions/delete-memory.action';
import { newMemory } from './lib/triggers/new-memory.trigger';

export const ledgerMem = createPiece({
  displayName: 'Mnemo',
  description: 'Long-term memory for AI agents and automations.',
  auth: ledgerMemAuth,
  minimumSupportedRelease: '0.30.0',
  logoUrl: 'https://getmnemo.xyz/icons/getmnemo.png',
  authors: ['Mnemo'],
  categories: [],
  actions: [addMemory, searchMemory, updateMemory, deleteMemory],
  triggers: [newMemory],
});
