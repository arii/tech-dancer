import { useRef, useMemo, useEffect, type ChangeEvent } from 'react';

/**
 * Owns the search input element: focuses it when the dialog opens (restoring
 * focus on close), debounces query updates, and keeps the field in sync with
 * external query changes such as back/forward navigation.
 */
export const useSearchInput = (isOpen: boolean, query: string, setQuery: (q: string) => void) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const previousFocus = document.activeElement;
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
      return () => {
        clearTimeout(timer);
        if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
          previousFocus.focus();
        }
      };
    }
  }, [isOpen]);

  // Debounced URL sync to avoid excessive navigation and re-renders
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => () => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
  }, []);

  const debouncedSetQuery = useMemo(
    () => (q: string) => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
      debounceTimer.current = setTimeout(() => {
        setQuery(q);
      }, 300);
    },
    [setQuery]
  );

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    debouncedSetQuery(e.target.value);
  };

  // Sync input value with URL query for external changes (back/forward navigation)
  useEffect(() => {
    if (inputRef.current && inputRef.current.value !== query) {
      inputRef.current.value = query;
    }
  }, [query]);

  return { inputRef, handleInputChange };
};
