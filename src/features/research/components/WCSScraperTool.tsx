import { useCallback, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import {
  Box,
  Stack,
  Text,
  Grid
} from '@/layouts/Primitives';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Skeleton } from '@/components/ui/Skeleton';
import { ActionButton } from '@/components/ui/ActionButton';
import { useWCSData } from '../hooks/useWCSData';
import { ScoreDistributionChart, AvgScoreTrendChart } from './WCSChartContainers';
import WCSDataTable from './WCSDataTable';
import WCSExportTools from './WCSExportTools';
import WCSKpiCards from './WCSKpiCards';
import WCSMethodologyDrawer from './WCSMethodologyDrawer';
import WCSScraperStats from './WCSScraperStats';
import WCSSearchControls, { type WCSPromotionFilter } from './WCSSearchControls';

export function WCSScraperTool() {
  const {
    filteredData,
    isLoading,
    isUnpublished,
    isSearching,
    latency,
    error,
    searchTerm,
    searchInput,
    setSearchInput,
    filterPromoted,
    setFilterPromoted,
    scoreDistribution,
    trendData,
    totalEvents,
    lastSync
  } = useWCSData();

  useEffect(() => {
    if (isLoading || isUnpublished || error || !searchTerm) return;
    const timer = setTimeout(() => {
      window.gtag?.('event', 'search', { search_term: searchTerm, tool: 'wcs_scraper' });
    }, 500);
    return () => clearTimeout(timer);
  }, [isLoading, isUnpublished, error, searchTerm]);

  const handleFilterChange = useCallback((filter: WCSPromotionFilter) => {
    setFilterPromoted(filter);
    window.gtag?.('event', 'filter_change', { filter_type: 'promotion', value: filter, tool: 'wcs_scraper' });
  }, [setFilterPromoted]);

  const isAvailable = !isLoading && !isUnpublished && !error;
  const eventsCountFormatted = isAvailable ? totalEvents.toLocaleString() : '—';

  return (
    <Stack gap={8}>
      <Box paddingBottom={8} className="border-b">
        <Stack gap={4}>
          <Box display="flex" align="center" gap={3}>
            <Text variant="mono" size="xs" weight="font-bold" color="dim" uppercase tracking="widest">Scoring Tool</Text>
            <StatusBadge label="ON HOLD" />
          </Box>
          <Stack gap={2}>
            <Text variant="display" size="4xl" weight="font-black">WCS Scoring Analysis</Text>
            <Text variant="body" size="lg" color="dim" maxWidth="3xl">
              A data engineering showcase for extracting and analyzing public West Coast Swing competition results.
              Automated ingestion workflows and Git LFS Parquet datasets have been decommissioned and placed on hold.
            </Text>
          </Stack>
        </Stack>
      </Box>

      {/* On-Hold Decommission Notice Banner */}
      <Box border radius="xl" surface="muted" padding="card" className="border-line/60" data-testid="wcs-decommission-banner">
        <Box display="flex" align="start" gap={4}>
          <Box className="shrink-0" paddingTop={0.5}>
            <AlertCircle className="w-5 h-5 text-accent opacity-80" />
          </Box>
          <Stack gap={1}>
            <Text variant="mono" size="xs" weight="font-bold" uppercase tracking="wider">
              Experiment On Hold — Ingestion Pipeline Decommissioned
            </Text>
            <Text variant="body" size="xs" color="dim">
              The weekly automated scraping workflow and Git LFS Parquet dataset have been decommissioned to eliminate storage overhead and avoid Git LFS bandwidth quotas. Architecture, schema specifications, and historical benchmarks remain accessible below for reference.
            </Text>
          </Stack>
        </Box>
      </Box>

      {/* Prominent KPI Callout Cards */}
      <WCSKpiCards
        eventsCountFormatted={eventsCountFormatted}
        isLoading={isLoading}
        isAvailable={isAvailable}
        lastSync={lastSync}
      />

      {/* Expandable Methodology & Architecture Drawer */}
      <WCSMethodologyDrawer />

      {/* Prominent Search Bar & Filter Controls */}
      {isAvailable && (
        <WCSSearchControls
          isSearching={isSearching}
          eventsCountFormatted={eventsCountFormatted}
          searchInput={searchInput}
          onSearchInputChange={setSearchInput}
          filterPromoted={filterPromoted}
          onFilterChange={handleFilterChange}
        />
      )}

      {error ? (
        <Box role="alert" border surface="muted" padding="card">
          <Text weight="font-bold">Data Synchronisation Failed</Text>
          <Text color="dim">{error}</Text>
          <ActionButton variant="secondary" paddingX={6} paddingY={3} onClick={() => window.location.reload()}>
            Retry Connection
          </ActionButton>
        </Box>
      ) : isUnpublished ? (
        <Text role="status" color="dim">The scoring dataset is not published. The methodology remains available above.</Text>
      ) : isLoading || isSearching ? (
        <Grid cols={{ base: 1, lg: 3 }} gap={8} align="start">
          <Stack gap={8} className="lg:col-span-2">
            <Grid cols={{ base: 1, md: 2 }} gap={{ base: 4, md: 8 }}>
              <Skeleton height={64} width="full" />
              <Skeleton height={64} width="full" />
            </Grid>
            <Skeleton height={96} width="full" />
          </Stack>
          <Stack gap={8}>
            <Skeleton height={48} width="full" />
            <Skeleton height={32} width="full" />
          </Stack>
        </Grid>
      ) : (
        <Grid cols={{ base: 1, lg: 3 }} gap={8}>
          <Stack gap={8} className="lg:col-span-2">
            <Grid cols={{ base: 1, md: 2 }} gap={{ base: 4, md: 8 }}>
              <ScoreDistributionChart data={scoreDistribution} />
              <AvgScoreTrendChart data={trendData} />
            </Grid>
            <WCSDataTable data={filteredData} />
          </Stack>

          <Stack gap={8}>
            <WCSExportTools data={filteredData} />
            <WCSScraperStats latency={latency} totalEvents={totalEvents} />
          </Stack>
        </Grid>
      )}
    </Stack>
  );
}
