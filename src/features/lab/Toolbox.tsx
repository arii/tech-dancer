import { useMemo } from "react";

import { Box, Grid, Stack } from '@/layouts/Primitives';
import { SEO } from '@/components/SEO';
import { useToolbox } from './useToolbox';
import { PageHeader } from '@/components/ui/PageHeader';
import { GearCard } from '@/components/ui/GearCard';
import { SearchBox } from '@/components/ui/SearchBox';
import { EmptyState } from '@/components/ui/EmptyState';
import { Search } from 'lucide-react';

import { GEAR_METADATA } from '@/config/route-metadata';
import { generateGearCatalogSchema, generateGearBreadcrumbs } from '@/utils/schema';

export default function Toolbox() {
  const { filteredCategories, searchTerm, setSearchTerm } = useToolbox();

  const allFilteredItems = useMemo(() =>
    filteredCategories.flatMap(cat => cat.items),
  [filteredCategories]);

  return (
    <Box display="flex" justify="center" width="full" minWidth={0} data-testid="toolbox-feed">
      <SEO
        title={GEAR_METADATA.title}
        description={GEAR_METADATA.description}
        schema={generateGearBreadcrumbs()}
        jsonLd={generateGearCatalogSchema(allFilteredItems)}
      />

      <Stack gap={{ base: 6, md: 8 }} width="full" maxWidth="full" minWidth={0}>
        <PageHeader
          title={GEAR_METADATA.heading}
          description="What I pack, wear and use for West Coast Swing weekends, practice and travel."
        />

        <SearchBox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search gear..."
          label="Search gear"
        />

        {/* Grid: Mobile-first stacking */}
        <Grid cols={{ base: 1, md: 2, xl: 3 }} gap={{ base: 4, md: 5 }} width="full" minWidth={0}>
          {allFilteredItems.map((item) => (
            <GearCard
              key={item.slug}
              {...item}
              basePath="/gear"
            />
          ))}
        </Grid>

        {allFilteredItems.length === 0 && (
          <EmptyState
            icon={<Search className="w-12 h-12" />}
            title="No gear found"
            description="Nothing matches that search."
          />
        )}
      </Stack>
    </Box>
  );
}
