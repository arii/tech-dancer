import { useLayoutEffect } from 'react';

/** Remove the static pre-rendered head tags once the client mounts or
 *  navigates, so they do not duplicate the client-side Helmet tags. */
export function usePrerenderedHeadCleanup(pathname: string) {
  useLayoutEffect(() => {
    const prerendered = document.querySelectorAll('head [data-prerendered="true"]');
    prerendered.forEach((el) => el.remove());
  }, [pathname]);
}
