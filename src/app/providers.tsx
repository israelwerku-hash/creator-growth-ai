'use client';

import posthog from 'posthog-js';
import { PostHogProvider as PHProvider, usePostHog } from 'posthog-js/react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, Suspense } from 'react';
import { createClient } from '@/utils/supabase/client';

if (typeof window !== 'undefined') {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (key) {
    posthog.init(key, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
      person_profiles: 'identified_only',
      capture_pageview: false, // We capture pageviews manually below
      disable_session_recording: false,
      session_recording: {
        maskAllInputs: false,
        maskInputOptions: {
          password: true,
        },
      },
    });
  }
}

/** Captures a $pageview event on every client-side route change. */
function PostHogPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const posthogClient = usePostHog();

  useEffect(() => {
    if (pathname && posthogClient) {
      let url = window.origin + pathname;
      if (searchParams?.toString()) {
        url += '?' + searchParams.toString();
      }
      posthogClient.capture('$pageview', { '$current_url': url });
    }
  }, [pathname, searchParams, posthogClient]);

  return null;
}

/** Syncs Supabase authenticated user with PostHog identity. */
function PostHogAuthSync() {
  const posthogClient = usePostHog();

  useEffect(() => {
    if (!posthogClient) return;

    try {
      const supabase = createClient();
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          posthogClient.identify(session.user.id, {
            email: session.user.email,
          });
        }
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          posthogClient.identify(session.user.id, {
            email: session.user.email,
          });
        }
      });

      return () => {
        subscription.unsubscribe();
      };
    } catch (err) {
      console.warn('[PostHog] Auth sync error:', err);
    }
  }, [posthogClient]);

  return null;
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  return (
    <PHProvider client={posthog}>
      <Suspense fallback={null}>
        <PostHogPageView />
        <PostHogAuthSync />
      </Suspense>
      {children}
    </PHProvider>
  );
}
