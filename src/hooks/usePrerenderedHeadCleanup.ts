import { useLayoutEffect } from 'react';

/**
 * Removes static pre-rendered head tags on client-side mount / navigation so they
 * don't duplicate the tags Helmet renders. These tags live outside React's tree,
 * so a hook is the one place that reaches into the document head for them.
 */
export function usePrerenderedHeadCleanup(pathname: string) {
  useLayoutEffect(() => {
    document.querySelectorAll('head [data-prerendered="true"]').forEach((el) => el.remove());
  }, [pathname]);
}
