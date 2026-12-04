import { Box, Stack, Text, Grid } from '@/layouts/Primitives';
import type { FlightBuffer } from '@/features/wcs-navigator/types';
import type { QuestionAnswerValue } from '@/features/wcs-navigator/types/navigator';

export interface ConfirmedInputsTabProps {
  confirmedDivision?: string;
  confirmedRole?: string;
  bufferTimeline?: FlightBuffer;
  answers: Record<string, QuestionAnswerValue>;
}

const ConfirmedInputsTab = ({
  confirmedDivision,
  confirmedRole,
  bufferTimeline,
  answers,
}: ConfirmedInputsTabProps) => {
  return (
    <Stack gap={4} width="full" className="animate-in fade-in duration-150">
      <Grid cols={{ base: 1, md: 3 }} gap={3.5} width="full">
        <Stack padding={4} radius="xl" border minHeight={22} gap={2.5} justify="between" className="bg-surface/70 border-line/60">
          <Text variant="mono" size="xs" color="dim" uppercase tracking="wider">
            Confirmed Division Persona
          </Text>
          <Text variant="mono" weight="font-bold" size="sm" color="main">
            {confirmedDivision ? confirmedDivision.toUpperCase() : 'NOVICE'}
          </Text>
        </Stack>

        <Stack padding={4} radius="xl" border minHeight={22} gap={2.5} justify="between" className="bg-surface/70 border-line/60">
          <Text variant="mono" size="xs" color="dim" uppercase tracking="wider">
            Confirmed Dance Role
          </Text>
          <Text variant="mono" weight="font-bold" size="sm" color="main">
            {confirmedRole ? confirmedRole.toUpperCase() : 'None Specified (Universal)'}
          </Text>
        </Stack>

        <Stack padding={4} radius="xl" border minHeight={22} gap={2.5} justify="between" className="bg-surface/70 border-line/60">
          <Text variant="mono" size="xs" color="dim" uppercase tracking="wider">
            Target Flight Touchdown
          </Text>
          <Text variant="mono" weight="font-bold" size="sm" color="main">
            {bufferTimeline?.latestFlightArrivalDeadline || '2:15 PM Friday'}
          </Text>
        </Stack>
      </Grid>

      <Stack gap={2} width="full">
        <Text variant="mono" size="xs" color="dim" uppercase tracking="wider">
          Questionnaire Answers Mapping
        </Text>
        <Box radius="xl" border className="bg-surface/40 border-line/50 overflow-hidden">
          {Object.keys(answers).length === 0 ? (
            <Box padding={4} textAlign="center">
              <Text size="xs" color="dim" variant="mono">
                No explicit questionnaire answers provided (using smart event defaults).
              </Text>
            </Box>
          ) : (
            <Stack gap={0}>
              {Object.entries(answers).map(([key, val], idx) => (
                <Box
                  key={key}
                  padding={3.5}
                  display="flex"
                  align="center"
                  justify="between"
                  className={`text-xs font-mono ${idx > 0 ? 'border-t border-line/30' : ''}`}
                >
                  <Text as="span" className="text-brand-cyan font-bold">{key}</Text>
                  <Box as="span" paddingX={2.5} paddingY={1} radius="md" className="text-text-main bg-white/5">
                    {Array.isArray(val) ? val.join(', ') : String(val)}
                  </Box>
                </Box>
              ))}
            </Stack>
          )}
        </Box>
      </Stack>
    </Stack>
  );
};

export default ConfirmedInputsTab;
