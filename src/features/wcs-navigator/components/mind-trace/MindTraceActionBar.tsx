import { Download, FileText, Sparkles, ListFilter, RotateCcw, Cpu } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { toTitleCase } from '../../utils/textFormat';

export interface MindTraceActionBarProps {
  selectedDivision: string;
  selectedRole?: string;
  landingDeadline?: string;
  includedCount: number;
  totalCount: number;
  durationMs: number;
  isDebugInspectorOpen: boolean;
  onToggleDebug: () => void;
  onOpenFullSchedule: () => void;
  onReset: () => void;
  onDownloadCalendar: () => void;
  onDownloadVisual: () => void;
}

/** Profile summary chips plus the schedule action buttons. */
const MindTraceActionBar = ({
  selectedDivision,
  selectedRole,
  landingDeadline,
  includedCount,
  totalCount,
  durationMs,
  isDebugInspectorOpen,
  onToggleDebug,
  onOpenFullSchedule,
  onReset,
  onDownloadCalendar,
  onDownloadVisual,
}: MindTraceActionBarProps) => (
  <Box
    display="flex"
    flexWrap="wrap"
    align="center"
    justify="between"
    gap={4}
    padding={4}
    radius="xl"
    border
    className="bg-surface-alt/80 border-line/70 backdrop-blur-md"
  >
    <Stack direction="row" align="center" gap={2} flexWrap="wrap" className="text-xs">
      <Stack as="span" direction="row" align="center" gap={1.5} paddingX={3} paddingY={1} radius="full" border className="bg-brand-cyan/15 text-brand-cyan font-bold border-brand-cyan/30">
        <Sparkles className="w-3.5 h-3.5" />
        <Text as="span" size="xs" weight="font-bold">Profile: {selectedRole ? `${toTitleCase(selectedDivision)} • ${toTitleCase(selectedRole)}` : toTitleCase(selectedDivision)}</Text>
      </Stack>
      <Text size="xs" color="dim">•</Text>
      <Text size="xs" color="dim">✈️ Landing Target: <Text as="strong" color="main">{landingDeadline || '2:15 PM Fri'}</Text></Text>
      <Text size="xs" color="dim">•</Text>
      <Text size="xs" color="dim">📋 Active: <Text as="strong" color="main">{includedCount} sessions</Text></Text>
    </Stack>

    <Stack direction="row" align="center" gap={2} flexWrap="wrap" className="w-full sm:w-auto">
      <Stack
        as="button"
        direction="row"
        align="center"
        gap={1.5}
        paddingX={3.5}
        radius="lg"
        border
        type="button"
        onClick={() => onToggleDebug}
        className={`min-h-11 h-11 text-xs font-mono transition-all cursor-pointer shrink-0 ${
          isDebugInspectorOpen
            ? 'bg-brand-cyan text-bg border-brand-cyan shadow-sm font-bold'
            : 'bg-surface hover:bg-surface-alt border-line/70 text-text-main hover:text-brand-cyan'
        }`}
      >
        <Cpu className="w-3.5 h-3.5 text-brand-amber" />
        <span>Decision Logic &amp; Debug ({durationMs}ms)</span>
      </Stack>

      <Stack
        as="button"
        direction="row"
        align="center"
        gap={1.5}
        paddingX={3.5}
        radius="lg"
        border
        type="button"
        onClick={onOpenFullSchedule}
        className="min-h-11 h-11 bg-surface hover:bg-surface-alt border-line/70 text-text-main hover:text-brand-cyan text-xs font-mono transition-colors cursor-pointer shrink-0"
      >
        <ListFilter className="w-3.5 h-3.5 text-brand-cyan" />
        <span>View All Schedule ({totalCount})</span>
      </Stack>

      <Stack
        as="button"
        direction="row"
        align="center"
        gap={1}
        paddingX={2.5}
        radius="lg"
        border
        type="button"
        onClick={onReset}
        title="Reset to AI Recommended Plan"
        className="min-h-11 h-11 bg-surface-alt/60 hover:bg-surface-alt border-line/50 text-text-dim hover:text-white text-xs font-mono transition-colors cursor-pointer shrink-0"
      >
        <RotateCcw className="w-3 h-3" />
        <span>Reset</span>
      </Stack>

      <Stack
        as="button"
        direction="row"
        align="center"
        gap={2}
        paddingX={4}
        radius="lg"
        type="button"
        onClick={onDownloadCalendar}
        className="min-h-11 h-11 bg-brand-cyan hover:bg-brand-cyan/90 text-black font-bold text-xs font-mono shadow-glow hover:opacity-90 transition-all cursor-pointer shrink-0"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Add to Calendar (.ics)</span>
      </Stack>

      <Stack
        as="button"
        direction="row"
        align="center"
        gap={1.5}
        paddingX={3}
        radius="lg"
        border
        type="button"
        onClick={onDownloadVisual}
        className="min-h-11 h-11 bg-surface-alt hover:bg-surface border-line/70 text-text-dim hover:text-white text-xs font-mono transition-colors cursor-pointer shrink-0"
      >
        <FileText className="w-3.5 h-3.5" />
        <span>.md</span>
      </Stack>
    </Stack>
  </Box>
);

export default MindTraceActionBar;
