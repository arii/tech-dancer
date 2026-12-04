import { HelpCircle } from 'lucide-react';
import { Box, Stack } from '@/layouts/Primitives';
import { PageHeader } from '@/components/ui/PageHeader';
import { Icon } from '@/components/ui/Icon';
import { WorkflowExplainer } from './WorkflowExplainer';

export interface NavigatorHeaderProps {
  isMockMode: boolean;
  isGuideOpen: boolean;
  onToggleMockMode: () => void;
  onToggleGuide: () => void;
  onCloseGuide: () => void;
}

/** Page title, "How It Works" toggle, live/demo switch and the guide panel. */
const NavigatorHeader = ({ isMockMode, isGuideOpen, onToggleMockMode, onToggleGuide, onCloseGuide }: NavigatorHeaderProps) => (
  <>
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

      {isGuideOpen && (
        <WorkflowExplainer onClose={onCloseGuide} />
      )}
  </>
);

export default NavigatorHeader;
