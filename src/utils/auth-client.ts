import { polarClient } from '@polar-sh/better-auth';
import {
  inferOrgAdditionalFields,
  organizationClient,
} from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';
import type { auth } from './auth.server';
// import { reactStartCookies } from 'better-auth/react-start';

const authClient = createAuthClient({
  basePath: 'auth',
  plugins: [
    polarClient(),
    organizationClient({
      schema: inferOrgAdditionalFields<typeof auth>(),
    }),
    // reactStartCookies(),
  ],
});

export type Session = typeof authClient.$Infer.Session;

export const {
  signIn,
  signOut,
  getSession,
  useActiveOrganization,
  useListOrganizations,
  useSession,
} = authClient;
