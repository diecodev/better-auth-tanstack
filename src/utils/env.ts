import { object, parse, pipe, string, url } from 'valibot';

const envSchema = object({
  BETTER_AUTH_URL: pipe(string(), url()),
  BETTER_AUTH_SECRET: string(),
  GITHUB_CLIENT_ID: string(),
  GITHUB_CLIENT_SECRET: string(),
  COOKIE_PREFIX: string(),
  POLAR_ACCESS_TOKEN: string(),
  POLAR_WEBHOOK_SECRET: string(),
  // auth db
  DATABASE_URL: pipe(string(), url()),
  DATABASE_TOKEN: pipe(string()),
});

export const parsedEnv = parse(envSchema, process.env);
