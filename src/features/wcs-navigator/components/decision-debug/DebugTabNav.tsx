import { Filter, Sparkles, Terminal, Activity } from 'lucide-react';
import { Box, Stack } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';

export type DebugTab = 'inputs' | 'telemetry' | 'filtering' | 'json';

export interface DebugTabNavProps {
  activeTab: DebugTab;
  onSelectTab: (tab: DebugTab) => void;
  /** Visible label for each tab, computed by the parent from live data. */
  labels: Record<DebugTab, string>;
}

const TABS: Array<{ id: DebugTab; icon: typeof Sparkles }> = [
  { id: 'inputs', icon: Sparkles },
  { id: 'telemetry', icon: Activity },
  { id: 'filtering', icon: Filter },
  { id: 'json', icon: Terminal },
];

const DebugTabNav = ({ activeTab, onSelectTab, labels }: DebugTabNavProps) => (
  <Box display="flex" flexWrap="wrap" gap={2} border="b" borderColor="line" paddingBottom={2}>
    {TABS.map(({ id, icon }) => (
      <Stack
        key={id}
        as="button"
        direction="row"
        align="center"
        gap={1.5}
        paddingX={3}
        paddingY={1.5}
        radius="lg"
        type="button"
        onClick={() => onSelectTab(id)}
        className={`min-h-11 h-11 text-xs font-mono font-bold transition-all cursor-pointer ${
          activeTab === id
            ? 'bg-brand-cyan text-black shadow-sm'
            : 'text-text-dim hover:text-text-main hover:bg-white/5'
        }`}
      >
        <Icon icon={icon} size="xs" />
        <span>{labels[id]}</span>
      </Stack>
    ))}
  </Box>
);

export default DebugTabNav;
