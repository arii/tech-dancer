import React, { useState } from 'react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { SEO } from '@/components/SEO';
import { Icon } from '@/components/ui/Icon';
import { Layers } from 'lucide-react';
import { WorkflowExplainer } from './components/WorkflowExplainer';
import NavigatorHeader from './components/navigator/NavigatorHeader';
import NavigatorBreadcrumb from './components/navigator/NavigatorBreadcrumb';
import NavigatorStepView from './components/navigator/NavigatorStepView';
import { useNavigatorWizard } from './hooks/useNavigatorWizard';
import { navigatorSchema } from './utils/navigatorSchema';

export const WCSNavigatorPage: React.FC = () => {
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const wizard = useNavigatorWizard();
  const { step, setStep, isMockMode, setIsMockMode, activeEventName } = wizard;

  return (
    <Box as="section" maxWidth="7xl" marginX="auto" width="full" paddingX={{ base: 4, sm: 6 }}>
      <SEO
        title="WCS Navigator — AI Dance Convention Itinerary & Calendar Optimizer"
        description="Google Search-style AI agent for West Coast Swing conventions. Pre-scans multi-room schedules, computes backward flight buffer math, and streams calendar files."
        keywords="West Coast Swing, WCS Navigator, AI dance optimizer, California 2026 WCS events, flight buffer engine, schedule parser"
        schema={navigatorSchema}
        noindex
      />

      <Stack gap={6} width="full">
        <NavigatorHeader
          isMockMode={isMockMode}
          onToggleGuide={() => setIsGuideOpen(!isGuideOpen)}
          onToggleMockMode={() => setIsMockMode(!isMockMode)}
        />

        {isGuideOpen && (
          <WorkflowExplainer onClose={() => setIsGuideOpen(false)} />
        )}

        {step !== 'search' && (
          <NavigatorBreadcrumb step={step} eventName={activeEventName} onNavigate={setStep} />
        )}

        <NavigatorStepView wizard={wizard} />

        <Box display="flex" align="center" justify="center" gap={2} paddingY={4} color="dim">
          <Icon icon={Layers} size="xs" />
          <Text size="micro" variant="mono" color="dim">
            WCS Navigator • Personalized Itinerary &amp; Travel Planner
          </Text>
        </Box>
      </Stack>
    </Box>
  );
};
