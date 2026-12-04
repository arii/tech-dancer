import React from 'react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';
import { Layers } from 'lucide-react';
import NavigatorHeader from './components/NavigatorHeader';
import NavigatorSeo from './components/NavigatorSeo';
import NavigatorStepBar from './components/NavigatorStepBar';
import NavigatorStepView from './components/NavigatorStepView';
import { useNavigatorWizard } from './hooks/useNavigatorWizard';

export const WCSNavigatorPage: React.FC = () => {
  const wizard = useNavigatorWizard();

  return (
    <Box as="section" maxWidth="7xl" marginX="auto" width="full" paddingX={{ base: 4, sm: 6 }}>
      <NavigatorSeo />

      <Stack gap={6} width="full">
        <NavigatorHeader
          isMockMode={wizard.isMockMode}
          isGuideOpen={wizard.isGuideOpen}
          onToggleMockMode={() => wizard.setIsMockMode(!wizard.isMockMode)}
          onToggleGuide={() => wizard.setIsGuideOpen(!wizard.isGuideOpen)}
          onCloseGuide={() => wizard.setIsGuideOpen(false)}
        />

        <NavigatorStepBar
          step={wizard.step}
          activeEventName={wizard.activeEventName}
          onSetStep={wizard.setStep}
        />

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
