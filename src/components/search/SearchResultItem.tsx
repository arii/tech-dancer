import { CornerDownLeft } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import type { SearchResult } from '@/hooks/useSearchResults';
import HighlightedText from './HighlightedText';

export interface SearchResultItemProps {
  result: SearchResult;
  query: string;
  onSelect: (result: SearchResult) => void;
}

const SearchResultItem = ({ result, query, onSelect }: SearchResultItemProps) => (
  <Box
    as="button"
    type="button"
    data-testid="search-result"
    onClick={() => onSelect(result)}
    width="full"
    paddingX={4}
    paddingY={3}
    display="flex"
    align="center"
    gap={4}
    radius="md"
    cursor="pointer"
    className="hover:bg-accent/10 group transition-colors text-left"
  >
    <Stack gap={0.5} flex className="min-w-0">
      <Box display="flex" align="center" gap={3}>
        <Text size="base" weight="font-bold" className="group-hover:text-accent truncate">
          <HighlightedText text={result.title} query={query} />
        </Text>
        <Box border paddingX={2} paddingY={1} radius="none" className="border-accent/30 bg-accent/10 shrink-0">
          <Text variant="mono" size="micro" color="accent" uppercase weight="font-bold" tracking="widest">{result.type}</Text>
        </Box>
      </Box>
      <Text variant="body" size="xs" color="dim" opacityVariant="heavy" className="line-clamp-1 truncate">
        <HighlightedText text={result.excerpt} query={query} />
      </Text>
    </Stack>
    <Box as={CornerDownLeft} width={4} height={4} className="text-accent opacity-0 group-hover:opacity-dim transition-opacity" />
  </Box>
);

export default SearchResultItem;
