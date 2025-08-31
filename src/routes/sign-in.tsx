import { ClientOnly, createFileRoute } from '@tanstack/react-router';
import { Login } from './-components/sign-in-form';

export const Route = createFileRoute('/sign-in')({
  component: RouteComponent,
  ssr: false,
});

function RouteComponent() {
  return (
    <ClientOnly>
      <Login />
    </ClientOnly>
  );
}
