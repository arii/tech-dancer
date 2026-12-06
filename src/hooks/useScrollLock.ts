import { useEffect } from 'react';

/**
 * Locks page scrolling while `locked` is true (e.g. a modal is open) and
 * restores the previous overflow value on unlock/unmount.
 */
export const useScrollLock = (locked: boolean) => {
  useEffect(() => {
    if (!locked) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [locked]);
};

export default useScrollLock;
