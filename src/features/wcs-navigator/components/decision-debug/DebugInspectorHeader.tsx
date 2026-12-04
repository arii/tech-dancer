import { Cpu, Copy, Check } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';

export interface DebugInspectorHeaderProps {
  eventName: string;
  engine?: string;
  durationMs?: number;
  isCopied: boolean;
  onCopyFullTrace: () => void;
}

const DebugInspectorHeader = ({ eventName, engine, durationMs, isCopied, onCopyFullTrace }: DebugInspectorHeaderProps) => (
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
          {eventName} • {engine || 'Local Engine'} • {durationMs || 0}ms latency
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
      onClick={onCopyFullTrace}
      className="border-line/60 bg-surface hover:bg-surface-alt text-text-dim hover:text-white text-xs font-mono transition-colors cursor-pointer"
    >
      <Icon icon={isCopied ? Check : Copy} size="xs" />
      <span>{isCopied ? 'Copied Full Trace' : 'Copy Full Trace'}</span>
    </Stack>
  </Box>
);

export default DebugInspectorHeader;
