import { useLayoutEffect } from 'react';

/**
 * Removes static pre-rendered head tags on client-side mount and whenever
 * `pathname` changes, so they don't duplicate the Helmet-managed tags.
 */
export const usePrerenderedHeadCleanup = (pathname: string) => {
  useLayoutEffect(() => {
    document
      .querySelectorAll('head [data-prerendered="true"]')
      .forEach((el) => el.remove());
  }, [pathname]);
};

export default usePrerenderedHeadCleanup;
