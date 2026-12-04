import { Zap, Database, CheckCircle2, Clock } from 'lucide-react';
import { Box, Stack, Text, Grid } from '@/layouts/Primitives';
import { StatusBadge } from '@/components/ui/StatusBadge';

export interface WCSKpiCardsProps {
  eventsCountFormatted: string;
  isLoading: boolean;
  isAvailable: boolean;
  lastSync?: string | null;
}

const WCSKpiCards = ({ eventsCountFormatted, isLoading, isAvailable, lastSync }: WCSKpiCardsProps) => (
  <>
      {/* Prominent KPI Callout Cards */}
      <Grid cols={{ base: 1, lg: 3 }} gap={4}>
        {/* Primary Metric Card */}
        <Box border radius="xl" surface="muted" padding="card" className="lg:col-span-1">
          <Stack gap={3}>
            <Box display="flex" align="center" justify="between">
              <Text variant="mono" size="micro" weight="font-bold" uppercase color="accent" tracking="widest">Indexed Corpus</Text>
              <Database className="w-5 h-5 text-accent shrink-0" />
            </Box>
            <Stack gap={1}>
              <Text variant="display" size="4xl" weight="font-black" data-testid="kpi-total-events">
                {eventsCountFormatted}
              </Text>
              <Text variant="body" size="xs" color="dim">
                Total Dance Events Indexed (Since 2023)
              </Text>
            </Stack>
          </Stack>
        </Box>

        {/* Status Indicator Grid */}
        <Grid cols={{ base: 1, sm: 3 }} gap={4} className="lg:col-span-2">
          <Box border radius="xl" surface="default" padding={4}>
            <Stack gap={2}>
              <Box display="flex" align="center" gap={2}>
                <Zap className="w-4 h-4 text-accent shrink-0" />
                <Text variant="mono" size="micro" weight="font-bold" uppercase color="dim">Safe Access</Text>
              </Box>
              <Box display="flex" align="center" gap={2}>
                <StatusBadge label="ON HOLD" />
              </Box>
              <Text variant="body" size="micro" color="dim">Rate-limited extraction</Text>
            </Stack>
          </Box>

          <Box border radius="xl" surface="default" padding={4}>
            <Stack gap={2}>
              <Box display="flex" align="center" gap={2}>
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <Text variant="mono" size="micro" weight="font-bold" uppercase color="dim">Verification</Text>
              </Box>
              <Text variant="mono" size="sm" weight="font-bold" color="accent">
                SCHEMA CHECK
              </Text>
              <Text variant="body" size="micro" color="dim">Dual Result-ID validation</Text>
            </Stack>
          </Box>

          <Box border radius="xl" surface="default" padding={4}>
            <Stack gap={2}>
              <Box display="flex" align="center" gap={2}>
                <Clock className="w-4 h-4 text-accent shrink-0" />
                <Text variant="mono" size="micro" weight="font-bold" uppercase color="dim">Latest Event</Text>
              </Box>
              <Text variant="mono" size="sm" weight="font-bold">
                {isLoading ? 'PENDING' : isAvailable && lastSync ? lastSync : '—'}
              </Text>
              <Text variant="body" size="micro" color="dim">Date in the published dataset</Text>
            </Stack>
          </Box>
        </Grid>
      </Grid>
  </>
);

export default WCSKpiCards;
