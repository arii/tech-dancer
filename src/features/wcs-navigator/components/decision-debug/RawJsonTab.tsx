import { Copy, Check } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';
import type { AgentDecisionTrace } from '@/features/wcs-navigator/types';

export interface RawJsonTabProps {
  decisionTrace?: AgentDecisionTrace;
  copiedKey: string | null;
  handleCopy: (text: string, key: string) => void;
}

const RawJsonTab = ({
  decisionTrace,
  copiedKey,
  handleCopy,
}: RawJsonTabProps) => {
  return (
    <Stack gap={3} width="full" className="animate-in fade-in duration-150">
      <Box display="flex" align="center" justify="between">
        <Text variant="mono" size="xs" color="dim" uppercase tracking="wider">
          Raw Decision Trace Schema
        </Text>
        <Stack
          as="button"
          direction="row"
          align="center"
          gap={1}
          type="button"
          onClick={() => handleCopy(JSON.stringify(decisionTrace, null, 2), 'trace_json')}
          className="text-xs font-mono text-brand-cyan hover:underline cursor-pointer"
        >
          <Icon icon={copiedKey === 'trace_json' ? Check : Copy} size="xs" />
          <span>{copiedKey === 'trace_json' ? 'Copied' : 'Copy JSON'}</span>
        </Stack>
      </Box>
      <Box padding={3} radius="xl" border className="bg-surface-alt border-line/60">
        <Box as="pre" padding={2} className="text-xs font-mono text-text-dim overflow-x-auto max-h-72">
          {JSON.stringify(decisionTrace, null, 2)}
        </Box>
      </Box>
    </Stack>
  );
};

export default RawJsonTab;
