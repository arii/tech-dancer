import { Sliders } from 'lucide-react';
import { VIEWPORTS, type AnalysisFocus, type DesignPreset } from '@/features/ux-auditor/useUXAuditor';
import { Box, Stack, Grid, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';
import { cardVariants } from '@/lib/variants';

const ALL_FOCI: AnalysisFocus[] = [
  'Core Layout & Spacing',
  'Accessibility (WCAG)',
  'Typography',
  'Interactive Density',
];

const ALL_PRESETS: DesignPreset[] = [
  'Flat / Minimal',
  'Modern Semi-Flat (Depth/Shadows)',
  'Unrestricted',
];

export interface AuditEvaluationScopeProps {
  selectedViewports: string[];
  setSelectedViewports: (viewports: string[]) => void;
  selectedFoci: AnalysisFocus[];
  setSelectedFoci: (foci: AnalysisFocus[]) => void;
  selectedPreset: DesignPreset;
  setSelectedPreset: (preset: DesignPreset) => void;
}

/** Viewport, analysis-focus and design-preset pickers. */
const AuditEvaluationScope = ({
  selectedViewports,
  setSelectedViewports,
  selectedFoci,
  setSelectedFoci,
  selectedPreset,
  setSelectedPreset,
}: AuditEvaluationScopeProps) => (
        <Box className={cardVariants()} padding={6}>
          <Stack gap={4}>
            <Stack direction="row" align="center" gap={2} border="b" paddingBottom={3}>
              <Icon icon={Sliders} size="sm" color="accent" />
              <Text variant="sans" size="sm" weight="font-bold" uppercase tracking="wider">
                Audit Evaluation Scope
              </Text>
            </Stack>

            <Grid cols={{ base: 1, md: 3 }} gap={6}>
              {/* Viewports */}
              <Stack gap={2}>
                <Text variant="mono" size="xs" color="muted" uppercase weight="font-bold">
                  Viewports
                </Text>
                <Stack gap={2}>
                  {VIEWPORTS.map((vp) => {
                    const isSelected = selectedViewports.includes(vp.name);
                    return (
                      <Box
                        key={vp.name}
                        as="label"
                        display="flex"
                        align="center"
                        gap={2}
                        className="cursor-pointer text-xs font-sans font-medium text-text-main"
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => {
                            if (isSelected) {
                              if (selectedViewports.length > 1) {
                                setSelectedViewports(selectedViewports.filter(v => v !== vp.name));
                              }
                            } else {
                              setSelectedViewports([...selectedViewports, vp.name]);
                            }
                          }}
                          className="rounded border-border text-accent focus:ring-accent"
                        />
                        <span>{vp.name} ({vp.width}w × {vp.height}h)</span>
                      </Box>
                    );
                  })}
                </Stack>
              </Stack>

              {/* Analysis Focus */}
              <Stack gap={2}>
                <Text variant="mono" size="xs" color="muted" uppercase weight="font-bold">
                  Analysis Focus
                </Text>
                <Stack gap={2}>
                  {ALL_FOCI.map((focus) => {
                    const isSelected = selectedFoci.includes(focus);
                    return (
                      <Box
                        key={focus}
                        as="label"
                        display="flex"
                        align="center"
                        gap={2}
                        className="cursor-pointer text-xs font-sans font-medium text-text-main"
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => {
                            if (isSelected) {
                              if (selectedFoci.length > 1) {
                                setSelectedFoci(selectedFoci.filter(f => f !== focus));
                              }
                            } else {
                              setSelectedFoci([...selectedFoci, focus]);
                            }
                          }}
                          className="rounded border-border text-accent focus:ring-accent"
                        />
                        <span>{focus}</span>
                      </Box>
                    );
                  })}
                </Stack>
              </Stack>

              {/* Design Preset */}
              <Stack gap={2}>
                <Text variant="mono" size="xs" color="muted" uppercase weight="font-bold">
                  Design System Preset
                </Text>
                <Stack gap={2}>
                  {ALL_PRESETS.map((preset) => (
                    <Box
                      key={preset}
                      as="label"
                      display="flex"
                      align="center"
                      gap={2}
                      className="cursor-pointer text-xs font-sans font-medium text-text-main"
                    >
                      <input
                        type="radio"
                        name="design-preset"
                        checked={selectedPreset === preset}
                        onChange={() => setSelectedPreset(preset)}
                        className="border-border text-accent focus:ring-accent"
                      />
                      <span>{preset}</span>
                    </Box>
                  ))}
                </Stack>
              </Stack>
            </Grid>
          </Stack>
        </Box>
);

export default AuditEvaluationScope;
