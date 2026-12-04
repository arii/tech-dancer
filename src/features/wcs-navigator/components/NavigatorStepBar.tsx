import { ArrowLeft, RefreshCw } from 'lucide-react';
import { Box, Stack } from '@/layouts/Primitives';
import type { WizardStep } from '../hooks/useNavigatorWizard';

export interface NavigatorStepBarProps {
  step: WizardStep;
  activeEventName: string;
  onSetStep: (step: WizardStep) => void;
}

/** Breadcrumb with "Change Event" / "Edit Questionnaire" / "Search Again" shortcuts. */
const NavigatorStepBar = ({ step, activeEventName, onSetStep }: NavigatorStepBarProps) => (
  <>
      {step !== 'search' && (
        <Box
          display="flex"
          align="center"
          justify="between"
          wrap="wrap"
          gap={2}
          className="text-xs font-mono text-text-dim min-w-0"
        >
          <Box display="flex" align="center" gap={2} className="min-w-0">
            <Stack
              as="button"
              direction="row"
              align="center"
              gap={1}
              paddingX={1}
              type="button"
              onClick={() => onSetStep('search')}
              className="min-h-11 text-text-dim hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Change Event</span>
            </Stack>
            <span className="text-line shrink-0">/</span>
            <span className="text-brand-cyan font-bold truncate min-w-0">{activeEventName}</span>
          </Box>

          <Box display="flex" align="center" gap={2} className="shrink-0">
            {step === 'results' && (
              <Stack
                as="button"
                direction="row"
                align="center"
                gap={1}
                paddingX={1}
                type="button"
                onClick={() => onSetStep('questionnaire')}
                className="min-h-11 text-text-dim hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Edit Questionnaire</span>
              </Stack>
            )}
            <Stack
              as="button"
              direction="row"
              align="center"
              gap={1}
              paddingX={1}
              type="button"
              onClick={() => onSetStep('search')}
              className="min-h-11 text-text-dim hover:text-white transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Search Again</span>
            </Stack>
          </Box>
        </Box>
      )}
  </>
);

export default NavigatorStepBar;
