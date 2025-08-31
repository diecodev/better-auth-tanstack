import { createClient } from '@libsql/client/web';
import { drizzle } from 'drizzle-orm/libsql';
import { parsedEnv } from './env';

const client = createClient({
  url: parsedEnv.DATABASE_URL,
  authToken: parsedEnv.DATABASE_TOKEN,
});

export const db = drizzle({ client });
