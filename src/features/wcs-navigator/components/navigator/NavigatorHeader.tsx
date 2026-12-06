import { HelpCircle } from 'lucide-react';
import { Box, Stack } from '@/layouts/Primitives';
import { PageHeader } from '@/components/ui/PageHeader';
import { Icon } from '@/components/ui/Icon';

export interface NavigatorHeaderProps {
  isMockMode: boolean;
  onToggleGuide: () => void;
  onToggleMockMode: () => void;
}

/** Page title plus the guide and demo/live gateway toggles. */
const NavigatorHeader = ({ isMockMode, onToggleGuide, onToggleMockMode }: NavigatorHeaderProps) => (
  <Box display="flex" justify="between" align="center" wrap="wrap" gap={3} paddingBottom={2} className="border-b border-line/40 min-w-0">
    <Box display="flex" align="center" gap={3} className="min-w-0">
      <PageHeader
        title="WCS Navigator"
        as="h1"
        paddingBottom={0}
        border="none"
      />
      <Stack
        as="button"
        direction="row"
        align="center"
        gap={1}
        paddingX={2}
        type="button"
        aria-label="How WCS Navigator Works guide"
        onClick={onToggleGuide}
        className="min-h-11 text-xs font-mono text-text-dim hover:text-text-main cursor-pointer transition-colors shrink-0"
      >
        <Icon icon={HelpCircle} size="xs" />
        <span className="underline underline-offset-2">How It Works</span>
      </Stack>
    </Box>

    <Stack align="center" direction="row" gap={3} className="shrink-0">
      <Stack
        as="button"
        direction="row"
        align="center"
        gap={2}
        paddingX={2}
        type="button"
        onClick={onToggleMockMode}
        className="min-h-11 text-xs font-mono text-text-dim hover:text-text-main transition-colors cursor-pointer"
      >
        <span className={`w-2 h-2 rounded-full ${isMockMode ? 'bg-text-dim' : 'bg-brand-emerald'}`} />
        <span>{isMockMode ? 'Demo Presets' : 'Live Gateway'}</span>
      </Stack>
    </Stack>
  </Box>
);

export default NavigatorHeader;
