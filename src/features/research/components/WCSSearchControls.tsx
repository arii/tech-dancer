import { Search, Loader2 } from 'lucide-react';
import { Box, Stack, Text, Grid } from '@/layouts/Primitives';
import { FilterButton } from '@/components/ui/FilterButton';

export type WCSPromotionFilter = 'all' | 'promoted' | 'not-promoted';

export interface WCSSearchControlsProps {
  isSearching: boolean;
  eventsCountFormatted: string;
  searchInput: string;
  onSearchInputChange: (value: string) => void;
  filterPromoted: WCSPromotionFilter;
  onFilterChange: (filter: WCSPromotionFilter) => void;
}

/** Competitor search box and promotion filter. */
const WCSSearchControls = ({
  isSearching,
  eventsCountFormatted,
  searchInput,
  onSearchInputChange,
  filterPromoted,
  onFilterChange,
}: WCSSearchControlsProps) => (
      <Box border surface="muted" padding="card" radius="xl">
        <Stack gap={6}>
          <Box display="flex" align="center" justify="between">
            <Box display="flex" align="center" gap={3}>
              <Search className="w-5 h-5 text-accent shrink-0" />
              <Text variant="mono" size="xs" weight="font-bold" uppercase color="dim">
                Competitor Search & Filter
              </Text>
            </Box>
            {isSearching && (
              <Box display="flex" align="center" gap={2} data-testid="active-search-indicator">
                <Loader2 className="w-4 h-4 text-accent motion-safe:animate-spin shrink-0" />
                <Text variant="mono" size="micro" color="accent" weight="font-bold">
                  Querying {eventsCountFormatted} records...
                </Text>
              </Box>
            )}
          </Box>

          <Grid cols={{ base: 1, md: 2 }} gap={4}>
            <Box surface="default" border paddingX="compact" paddingY={3} display="flex" align="center" gap={3} radius="md" className="focus-within:border-accent motion-safe:transition-colors">
              <Search className="w-4 h-4 text-dim shrink-0" />
              <input
                type="text"
                placeholder="Search Competitor Name or Dancer ID (e.g. John Doe, ID 1234)..."
                className="bg-transparent border-none outline-none text-sm w-full font-mono placeholder:text-text-dim/60"
                value={searchInput}
                onChange={(e) => onSearchInputChange(e.target.value)}
                data-testid="wcs-search-input"
              />
            </Box>

            <Stack direction="row" gap={2} width="full">
              {(['all', 'promoted', 'not-promoted'] as const).map((filter) => (
                <Box key={filter} flex={1}>
                  <FilterButton
                    variant="compact"
                    label={filter.replace('-', ' ')}
                    onClick={() => onFilterChange(filter)}
                    isActive={filterPromoted === filter}
                    className="w-full capitalize"
                  />
                </Box>
              ))}
            </Stack>
          </Grid>
        </Stack>
      </Box>
);

export default WCSSearchControls;
