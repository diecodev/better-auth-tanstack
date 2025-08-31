import { defineConfig } from 'drizzle-kit';
import { parsedEnv } from '~/utils/env';

export default defineConfig({
  schema: './src/utils/auth.schema.ts',
  out: './drizzle',
  dialect: 'turso',
  dbCredentials: {
    url: parsedEnv.DATABASE_URL,
    authToken: parsedEnv.DATABASE_TOKEN,
  },
});
