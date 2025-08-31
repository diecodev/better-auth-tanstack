import { Link, useNavigate } from '@tanstack/react-router';
import { GalleryVerticalEnd, Loader } from 'lucide-react';
import { useState } from 'react';
import { LS_LAST_USED_PROVIDER } from '~/constants';
import { signIn } from '~/utils/auth-client';
import { cn } from '~/utils/cn';

export function Login() {
  const [isPending, setIsPending] = useState<boolean>(false);
  const navigate = useNavigate();

  const signInHandler = async () => {
    await signIn.social(
      { provider: 'github' },
      {
        onSuccess: () => {
          localStorage.setItem(LS_LAST_USED_PROVIDER, 'github');
          navigate({ to: '/' });
        },
        onError: () => {
          setIsPending(false);
        },
      }
    );
  };

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-12">
        <div className="flex items-center gap-2 self-center font-medium">
          <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <GalleryVerticalEnd className="size-4" />
          </div>
          SimplySign
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex w-full flex-col items-center justify-between gap-2">
            <button
              className="w-full gap-2"
              onClick={signInHandler}
              type="button"
            >
              <svg
                className={cn(
                  'transition-opacity duration-200',
                  isPending ? 'opacity-50' : 'opacity-100'
                )}
                height="1em"
                role="graphics-symbol img"
                viewBox="0 0 24 24"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2"
                  fill="currentColor"
                />
              </svg>
              <span
                className={cn(
                  'transition-opacity duration-200',
                  isPending ? 'opacity-70' : 'opacity-100'
                )}
              >
                Sign in with Github
              </span>
              {isPending && <Loader className="size-4 animate-spin" />}
            </button>
          </div>
          <div className="text-center text-muted-foreground text-xs">
            <p>
              powered by {/* @ts-ignore */}
              <Link
                className="underline"
                href="https://better-auth.com"
                target="_blank"
              >
                <span className="cursor-pointer text-foreground">
                  better-auth.
                </span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
