import { PieceAuth, Property } from '@activepieces/pieces-framework';
import { callMnemo } from './common/client';

export const ledgerMemAuth = PieceAuth.CustomAuth({
  description: 'Authenticate with your Mnemo workspace.',
  required: true,
  props: {
    apiKey: PieceAuth.SecretText({ displayName: 'API Key', required: true }),
    workspaceId: Property.ShortText({ displayName: 'Workspace ID', required: true }),
    baseUrl: Property.ShortText({
      displayName: 'Base URL',
      required: false,
      defaultValue: 'https://api.getmnemo.xyz',
    }),
  },
  validate: async ({ auth }) => {
    try {
      await callMnemo(auth as never, '/v1/search', {
        method: 'POST',
        body: { query: 'test', limit: 1 },
      });
      return { valid: true };
    } catch (error) {
      return { valid: false, error: (error as Error).message };
    }
  },
});
