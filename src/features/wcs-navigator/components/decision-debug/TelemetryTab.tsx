import { ChevronDown, ChevronRight } from 'lucide-react';
import { Box, Stack, Text, Grid } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';
import type { ServiceTelemetry } from '@/features/wcs-navigator/services/wcsApiClient';
import type { AgentDecisionTrace } from '@/features/wcs-navigator/types';
import type { DiscoveryResponse, QuestionAnswerValue } from '@/features/wcs-navigator/types/navigator';

export interface TelemetryTabProps {
  telemetry?: ServiceTelemetry;
  eventName: string;
  answers: Record<string, QuestionAnswerValue>;
  discoveryData?: DiscoveryResponse;
  decisionTrace?: AgentDecisionTrace;
  showRequestPayload: boolean;
  setShowRequestPayload: (v: boolean) => void;
  showResponsePayload: boolean;
  setShowResponsePayload: (v: boolean) => void;
}

const TelemetryTab = ({
  telemetry,
  eventName,
  answers,
  discoveryData,
  decisionTrace,
  showRequestPayload,
  setShowRequestPayload,
  showResponsePayload,
  setShowResponsePayload,
}: TelemetryTabProps) => {
  return (
    <Stack gap={4} width="full" className="animate-in fade-in duration-150">
      <Grid cols={{ base: 1, sm: 2, md: 4 }} gap={3.5} width="full">
        <Stack padding={4} radius="xl" border minHeight={22} gap={2.5} justify="between" className="bg-surface/70 border-line/60">
          <Text variant="mono" size="xs" color="dim" uppercase tracking="wider">
            Service Endpoint
          </Text>
          <Text variant="mono" weight="font-bold" size="sm" color="main" className="truncate">
            {telemetry?.endpoint || '/api/v1/discover'}
          </Text>
        </Stack>

        <Stack padding={4} radius="xl" border minHeight={22} gap={2.5} justify="between" className="bg-surface/70 border-line/60">
          <Text variant="mono" size="xs" color="dim" uppercase tracking="wider">
            Execution Latency
          </Text>
          <Text variant="mono" weight="font-bold" size="sm" color="accent">
            {telemetry?.durationMs || 0} ms
          </Text>
        </Stack>

        <Stack padding={4} radius="xl" border minHeight={22} gap={2.5} justify="between" className="bg-surface/70 border-line/60">
          <Text variant="mono" size="xs" color="dim" uppercase tracking="wider">
            Processing Engine
          </Text>
          <Text variant="mono" weight="font-bold" size="sm" color="main" className="truncate">
            {telemetry?.engine || 'Local Heuristic Engine'}
          </Text>
        </Stack>

        <Stack padding={4} radius="xl" border minHeight={22} gap={2.5} justify="between" className="bg-surface/70 border-line/60">
          <Text variant="mono" size="xs" color="dim" uppercase tracking="wider">
            HTTP Response Status
          </Text>
          <Text variant="mono" weight="font-bold" size="sm" color={telemetry?.httpStatus === 200 ? 'main' : 'dim'}>
            {telemetry?.httpStatus ? `HTTP ${telemetry.httpStatus}` : '200 OK (Client Local)'}
          </Text>
        </Stack>
      </Grid>

      <Box radius="xl" border className="bg-surface/40 border-line/50 overflow-hidden">
        <Box
          as="button"
          type="button"
          onClick={() => setShowRequestPayload(!showRequestPayload)}
          width="full"
          padding={3.5}
          display="flex"
          align="center"
          justify="between"
          className="text-xs font-mono text-left hover:bg-white/5 cursor-pointer"
        >
          <Box display="flex" align="center" gap={2}>
            <Icon icon={showRequestPayload ? ChevronDown : ChevronRight} size="xs" />
            <Text as="span" weight="font-bold" color="main">Sent Request Payload</Text>
          </Box>
          <Text size="xs" color="dim">Click to toggle</Text>
        </Box>
        {showRequestPayload && (
          <Box padding={3} border="t" borderColor="line" className="bg-surface-alt/80">
            <Box as="pre" padding={2} className="text-xs font-mono text-text-dim overflow-x-auto">
              {JSON.stringify(telemetry?.requestPayload || { eventName, answers }, null, 2)}
            </Box>
          </Box>
        )}
      </Box>

      <Box radius="xl" border className="bg-surface/40 border-line/50 overflow-hidden">
        <Box
          as="button"
          type="button"
          onClick={() => setShowResponsePayload(!showResponsePayload)}
          width="full"
          padding={3.5}
          display="flex"
          align="center"
          justify="between"
          className="text-xs font-mono text-left hover:bg-white/5 cursor-pointer"
        >
          <Box display="flex" align="center" gap={2}>
            <Icon icon={showResponsePayload ? ChevronDown : ChevronRight} size="xs" />
            <Text as="span" weight="font-bold" color="main">Received Response Payload</Text>
          </Box>
          <Text size="xs" color="dim">Click to toggle</Text>
        </Box>
        {showResponsePayload && (
          <Box padding={3} border="t" borderColor="line" className="bg-surface-alt/80">
            <Box as="pre" padding={2} className="text-xs font-mono text-text-dim overflow-x-auto max-h-60">
              {JSON.stringify(telemetry?.responsePayload || discoveryData || decisionTrace, null, 2)}
            </Box>
          </Box>
        )}
      </Box>
    </Stack>
  );
};

export default TelemetryTab;
