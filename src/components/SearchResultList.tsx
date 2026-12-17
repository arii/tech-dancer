import type { ReactNode } from 'react';
import { CornerDownLeft } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import type { SearchResult } from '@/hooks/useSearchResults';

interface SearchResultListProps {
  results: SearchResult[];
  query: string;
  isPending: boolean;
  highlight: (text: string) => ReactNode;
  onSelect: (result: SearchResult) => void;
}

export function SearchResultList({ results, query, isPending, highlight, onSelect }: SearchResultListProps) {
  if (results.length === 0) {
    return (
      <Box paddingX={4} paddingY={8}>
        <Text variant="body" color="dim" role="status">
          {isPending
            ? 'Loading search results'
            : query ? 'No results found. Try a different search term.' : 'Search gear, guides, and posts'}
        </Text>
      </Box>
    );
  }

  return (
    <Stack gap={1}>
      {results.map((res: SearchResult) => (
        <Box
          key={`${res.type}-${res.slug}`}
          as="button"
          type="button"
          data-testid="search-result"
          onClick={() => onSelect(res)}
          width="full"
          paddingX={4}
          paddingY={3}
          display="flex"
          align="center"
          gap={4}
          cursor="pointer"
          className="hover:bg-line/10 group transition-colors text-left"
        >
           <Stack gap={0.5} flex className="min-w-0">
              <Box display="flex" align="center" gap={3}>
                 <Text size="base" weight="font-bold" className="group-hover:text-accent truncate">{highlight(res.title)}</Text>
                 <Text size="xs" color="dim" className="shrink-0 capitalize">{res.type}</Text>
              </Box>
              <Text variant="body" size="xs" color="dim" opacityVariant="heavy" className="line-clamp-1 truncate">{highlight(res.excerpt)}</Text>
           </Stack>
           <Box as={CornerDownLeft} width={4} height={4} className="text-accent opacity-0 group-hover:opacity-dim transition-opacity" />
        </Box>
      ))}
    </Stack>
  );
}
