import { useRef, useMemo, useCallback, useEffect, ChangeEvent } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { useGlobalSearch } from '@/hooks/useGlobalSearch';
import { useSearchResults, type SearchResult } from '@/hooks/useSearchResults';
import { getHighlightedParts } from '@/lib/utils';
import { useHotkeys } from '@/hooks/useHotkeys';
import { SearchResultList } from './SearchResultList';

export function GlobalSearch() {
  const { query, setQuery, isOpen, close } = useGlobalSearch();
  const { results, isPending } = useSearchResults(query, isOpen);

  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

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

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      close();
    }
  }, [close]);

  // Sync input value with URL query for external changes (back/forward navigation)
  useEffect(() => {
    if (inputRef.current && inputRef.current.value !== query) {
      inputRef.current.value = query;
    }
  }, [query]);

  const highlight = useCallback((text: string) => {
    const parts = getHighlightedParts(text, query);
    if (parts.length === 1) return text;

    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase()
        ? <Box as="span" key={i} className="text-accent underline decoration-accent/30 underline-offset-4">{part}</Box>
        : part
    );
  }, [query]);

  useHotkeys('Escape', () => {
    if (isOpen) close();
  }, [isOpen, close]);

  const handleSelect = (result: SearchResult) => {
    close();
    setQuery('');
    if (result.type === 'post' || result.type === 'blog') navigate(`/blog/${result.slug}`);
    else if (result.type === 'resource') navigate(`/gear/${result.slug}`);
    else if (result.type === 'study') navigate(`/research/${result.slug}`);
  };

  if (!isOpen) return null;

  return (
    <Box
      zIndex="search"
      className="fixed inset-0 pointer-events-none"
    >
      {/* Backdrop */}
      <Box
        position="absolute"
        inset={true}
        data-testid="search-backdrop"
        className="bg-bg/80 backdrop-blur-md pointer-events-auto"
        onClick={close}
      />

      {/* Modal Container */}
      <Box
        position="relative"
        display="flex"
        justify="center"
        align="start"
        width="full"
        height="full"
        paddingTop={{ base: 2, lg: 20 }}
        paddingBottom={2}
        paddingX={4}
        overflow="hidden"
      >
        <Stack
          as="section"
          role="dialog"
          data-testid="search-dialog"
          aria-modal="true"
          aria-label="Search BoomTick blog posts, gear, and research tools"
          width="full"
          maxWidth="3xl"
          maxHeight="full"
          minHeight={0}
          direction="col"
          gap={0}
          overflow="hidden"
          radius="md"
          border
          shadow="topOverlay"
          className="bg-surface/90 backdrop-blur-2xl border-accent/20 pointer-events-auto outline-none min-h-0 h-full lg:h-fit max-h-search-dialog"
          onClick={(e: MouseEvent) => e.stopPropagation()}
          tabIndex={-1}
          onKeyDown={(e: React.KeyboardEvent) => {
            handleKeyDown(e);
            if (e.key === 'Tab') {
              const dialog = e.currentTarget;
              const focusableElements = Array.from(dialog.querySelectorAll(
                'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
              )).filter(el => {
                const style = window.getComputedStyle(el);
                return style.display !== 'none' && style.visibility !== 'hidden' && (el as HTMLElement).offsetWidth > 0;
              });

              if (focusableElements.length === 0) return;

              const firstElement = focusableElements[0] as HTMLElement;
              const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

              if (e.shiftKey) {
                if (document.activeElement === firstElement || document.activeElement === dialog) {
                  e.preventDefault();
                  lastElement.focus();
                }
              } else {
                if (document.activeElement === lastElement) {
                  e.preventDefault();
                  firstElement.focus();
                }
              }
            }
          }}
        >
          <Box border="b" padding={5} display="flex" align="center" gap={4} shrink={false} className="relative focus-within:ring-1 focus-within:ring-accent/50 focus-within:bg-accent/5 transition-all">
            <Box as={Search} width={5} height={5} shrink={0} className="text-accent" aria-hidden="true" />
            <Text
              as="input"
              ref={inputRef}
              type="text"
              placeholder="Search BoomTick guides, gear, and posts"
              aria-label="Search BoomTick blog posts, gear, and research tools"
              defaultValue={query}
              onChange={handleInputChange}
              width="full"
              variant="sans"
              size="xl"
              weight="font-bold"
              color="main"
              className="bg-transparent border-none outline-none focus:ring-0 placeholder:text-text-dim"
            />
            <Box
              as="button"
              type="button"
              aria-label="Close search"
              onClick={close}
              padding={1.5}
              radius="sm"
              cursor="pointer"
              border
              className="group hover:bg-accent/10 transition-colors border-line/50"
            >
              <Box as={X} width={4} height={4} className="text-text-dim group-hover:text-accent" aria-hidden="true" />
            </Box>
          </Box>

          <Box padding={2} overflow="y-auto" flex={1} minHeight={0} className="min-h-0 max-h-search-results lg:max-h-search-results-wide">
            <SearchResultList results={results} query={query} isPending={isPending} highlight={highlight} onSelect={handleSelect} />
          </Box>

          <Box border="t" paddingX={5} paddingY={2} surface="alt" display="flex" justify="between" align="center" shrink={false} wrap gap={2}>
            <Box display="flex" align="center" gap={4}>
              {[ { key: 'Esc', label: 'Close' }, { key: 'Tab', label: 'Results' }, { key: '↵', label: 'Open', bold: true } ].map(hint => (
                <Box key={hint.key} display="flex" align="center" gap={2}>
                  <Text variant="label" size="xs" color="main" className={`leading-none ${hint.bold ? 'font-bold' : ''}`}>{hint.key}</Text>
                  <Text variant="label" size="xs" color="dim" className="leading-none">{hint.label}</Text>
                </Box>
              ))}
            </Box>
            <Text
              variant="label"
              size="xs"
              color="dim"
              weight="font-bold"
              className="whitespace-nowrap"
              data-testid="search-results-count"
            >
              {results.length} results found
            </Text>
          </Box>
        </Stack>
      </Box>
    </Box>
    );
}
