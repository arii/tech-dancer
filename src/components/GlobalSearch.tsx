import { useNavigate } from 'react-router-dom';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { useGlobalSearch } from '@/hooks/useGlobalSearch';
import { useHotkeys } from '@/hooks/useHotkeys';
import { useSearchResults, type SearchResult } from '@/hooks/useSearchResults';
import { useSearchInput } from '@/hooks/useSearchInput';
import { useDialogKeyDown } from '@/hooks/useDialogKeyDown';
import SearchInputBar from '@/components/search/SearchInputBar';
import SearchResultItem from '@/components/search/SearchResultItem';
import SearchFooter from '@/components/search/SearchFooter';

export function GlobalSearch() {
  const { query, setQuery, isOpen, close } = useGlobalSearch();
  const navigate = useNavigate();

  const { results, isPending } = useSearchResults(isOpen, query);
  const { inputRef, handleInputChange } = useSearchInput(isOpen, query, setQuery);
  const handleKeyDown = useDialogKeyDown(close);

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
        paddingTop={{ base: 4, lg: 20 }}
        paddingBottom={4}
        paddingX={4}
      >
        <Stack
          as="section"
          role="dialog"
          data-testid="search-dialog"
          aria-modal="true"
          aria-label="Search BoomTick"
          width="full"
          maxWidth="3xl"
          height="fit"
          maxHeight="full"
          minHeight={0}
          direction="col"
          gap={0}
          overflow="hidden"
          radius="md"
          border
          shadow="topOverlay"
          className="bg-surface/90 backdrop-blur-2xl border-accent/20 pointer-events-auto outline-none"
          onClick={(e: MouseEvent) => e.stopPropagation()}
          tabIndex={-1}
          onKeyDown={handleKeyDown}
        >
          <SearchInputBar
            inputRef={inputRef}
            defaultValue={query}
            onChange={handleInputChange}
            onClose={close}
          />

          <Box padding={2} overflow="y-auto" maxHeight="60vh" minHeight={0}>
            {results.length > 0 ? (
              <Stack gap={1}>
                {results.map((res: SearchResult) => (
                  <SearchResultItem
                    key={`${res.type}-${res.slug}`}
                    result={res}
                    query={query}
                    onSelect={handleSelect}
                  />
                ))}
              </Stack>
            ) : (
              <Box paddingX={4} paddingY={8}>
                <Text variant="body" color="dim" role="status">
                  {isPending
                    ? 'Loading search results'
                    : query ? 'No results found. Try a different search term.' : 'Search gear, guides, and posts'}
                </Text>
              </Box>
            )}
          </Box>

          <SearchFooter resultCount={results.length} />
        </Stack>
      </Box>
    </Box>
  );
}
