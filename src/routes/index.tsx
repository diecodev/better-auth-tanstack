import { createFileRoute, redirect, } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';
import { getCookie, getHeaders } from '@tanstack/react-start/server';
import { Loader2 } from 'lucide-react';
import { CURRENT_ORG_COOKIE_NAME } from '~/constants';
import { auth } from '~/utils/auth.server';

const sessionServerFn = createServerFn({ method: 'GET' }).handler(async () => {
  const headers = getHeaders() as unknown as Headers;

  return await auth.api.getSession({
    headers,
  });
});

export const Route = createFileRoute('/')({
  component: () => (
    <div className="flex min-h-svh min-w-svw items-center justify-center">
      <Loader2 className="animate-spin" />
    </div>
  ),
  pendingComponent: () => (
    <div className="flex min-h-svh min-w-svw items-center justify-center">
      <Loader2 className="animate-spin" />
    </div>
  ),
  loader: async () => {
    const session = await sessionServerFn();

    if (!session?.session) {
      throw redirect({ to: '/sign-in' });
    }

    // const currentOrg = getCookie(CURRENT_ORG_COOKIE_NAME);

    // if (currentOrg) {
    //   throw redirect({ to: '/o/$orgSlug', params: { orgSlug: currentOrg } });
    // }

    // if (session.session.activeOrganizationId) {
    //   throw redirect({
    //     to: '/o/$orgSlug',
    //     params: { orgSlug: session.session.activeOrganizationId },
    //   });
    // }

    // if (!session.session.activeOrganizationId) {
    //   throw redirect({ to: '/new-org' });
    // }
  },
});
