import { Check, Copy, Cpu } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';
import type { ServiceTelemetry } from '../../services/wcsApiClient';

export interface DebugInspectorHeaderProps {
  eventName: string;
  telemetry?: ServiceTelemetry;
  copiedAll: boolean;
  onCopyAll: () => void;
}

const DebugInspectorHeader = ({ eventName, telemetry, copiedAll, onCopyAll }: DebugInspectorHeaderProps) => (
  <Box display="flex" flexWrap="wrap" align="center" justify="between" gap={3}>
    <Box display="flex" align="center" gap={2.5}>
      <Box padding={1.5} radius="lg" className="bg-brand-cyan/20 text-brand-cyan">
        <Icon icon={Cpu} size="sm" />
      </Box>
      <Stack gap={0.5}>
        <Text variant="headline" size="sm" weight="font-bold" color="main">
          Agent Decision Logic & Taskmaker Telemetry
        </Text>
        <Text size="xs" color="dim" variant="mono">
          {eventName} • {telemetry?.engine || 'Local Engine'} • {telemetry?.durationMs || 0}ms latency
        </Text>
      </Stack>
    </Box>

    <Stack
      as="button"
      direction="row"
      align="center"
      gap={1.5}
      paddingX={3}
      paddingY={1.5}
      radius="lg"
      border
      type="button"
      onClick={() => onCopyAll()}
      className="border-line/60 bg-surface hover:bg-surface-alt text-text-dim hover:text-white text-xs font-mono transition-colors cursor-pointer"
    >
      <Icon icon={copiedAll ? Check : Copy} size="xs" />
      <span>{copiedAll ? 'Copied Full Trace' : 'Copy Full Trace'}</span>
    </Stack>
  </Box>
);

export default DebugInspectorHeader;
