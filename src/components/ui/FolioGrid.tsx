import { ReactNode } from 'react';
import { useSearchParam } from '@/hooks/useSearchParam';
import { ContentCard } from '@/components/ui/ContentCard';
import { PageHeader } from '@/components/ui/PageHeader';
import { Box, Grid } from '@/layouts/Primitives';
import { safeSearch } from '@/lib/utils';
import { SearchBox } from '@/components/ui/SearchBox';
import { ContentItem } from '@/lib/content';
import { EmptyState } from './EmptyState';
import { AdSlot } from '@/components/ads/AdSlot';
import { getAdUnit } from '@/lib/ads/adSenseConfig';
import { Search } from 'lucide-react';

interface FolioGridProps {
  items: ContentItem[];
  categoryTitle: string;
  basePath: string;
  description?: string;
  children?: ReactNode;
  as?: keyof JSX.IntrinsicElements;
  renderItem?: (item: ContentItem) => ReactNode;
  searchPlaceholder?: string;
}

export default function FolioGrid({
  items,
  categoryTitle,
  basePath,
  description,
  children,
  as,
  renderItem,
  searchPlaceholder: propsSearchPlaceholder
}: FolioGridProps) {
  const [search, setSearch] = useSearchParam('search');

  const searchPlaceholder = propsSearchPlaceholder || (basePath.includes('gear') ? 'Search gear...' : 'Search posts…');

  const filteredItems = items.filter(item => {
    const tags = 'tags' in item ? item.tags : [];
    return (
      safeSearch(item.title, search) ||
      tags?.some((t: string) => safeSearch(t, search)) ||
      safeSearch(item.category, search) ||
      safeSearch(item.excerpt, search)
    );
  });

  // One full-width listing ad after the cards, only once the listing ad unit
  // is configured.
  const showListingAd = getAdUnit('listing') !== undefined && filteredItems.length > 4;

  return (
    <Box as="section" height="full" minWidth={0}>
      <Box as="header" marginBottom={6} minWidth={0}>
        <PageHeader
          title={categoryTitle}
          description={description}
          as={as}
        />
        {children}
        <Box marginTop={4} width="full" minWidth={0}>
          <SearchBox
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={searchPlaceholder}
            label={basePath.includes('gear') ? 'Search gear' : 'Search posts'}
          />
        </Box>
      </Box>

      <Box marginTop={6}>
        {filteredItems.length === 0 ? (
          <EmptyState
            icon={<Search className="w-12 h-12" />}
            title="No results found"
            description={search ? `No matches for "${search}" in ${categoryTitle}.` : `No items found in ${categoryTitle}.`}
          />
        ) : (
          <Grid cols={{ base: 1, md: 2, xl: 3 }} gap={5} width="full" minWidth={0}>
            {filteredItems.map((item) => (
              renderItem ? (
                <Box key={item.slug} height="full">
                  {renderItem(item)}
                </Box>
              ) : (
                <ContentCard
                  key={item.slug}
                  {...item}
                  basePath={basePath}
                />
              )
            ))}
            {showListingAd && (
              <Box className="col-span-full">
                <AdSlot placement="listing" />
              </Box>
            )}
          </Grid>
        )}
      </Box>
    </Box>
  );
}
