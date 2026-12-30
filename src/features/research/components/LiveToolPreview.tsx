import { Box, Stack, Text } from '@/layouts/Primitives';

export interface LiveToolPreviewProps {
  title: string;
}

const steps = ['Paste a schedule', 'Choose sessions', 'Export a calendar'];

export const LiveToolPreview = ({ title }: LiveToolPreviewProps) => (
  <Box
    width="full"
    minWidth={0}
    minHeight={64}
    padding={{ base: 5, md: 8 }}
    surface="alt"
    radius="lg"
    border
    display="flex"
    align="center"
    className="overflow-hidden"
    aria-hidden="true"
  >
    <Stack gap={5} width="full" maxWidth="md" minWidth={0}>
      <Stack direction="row" justify="between" align="center" gap={3} minWidth={0}>
        <Text variant="headline" size="xl" weight="font-bold" color="main" className="break-words">
          {title}
        </Text>
        <Text variant="label" size="xs" weight="font-bold" color="accent" paddingX={2} paddingY={1} shrink={0} radius="full" border className="border-accent/40">
          Local demo
        </Text>
      </Stack>
      <Stack gap={3} minWidth={0}>
        {steps.map((label, index) => (
          <Stack key={label} direction="row" align="center" gap={3} padding={3} radius="md" surface="default" border minWidth={0}>
            <Text variant="label" size="sm" weight="font-bold" color="accent" className="shrink-0">
              0{index + 1}
            </Text>
            <Text variant="body" size="sm" color="main" className="break-words">
              {label}
            </Text>
          </Stack>
        ))}
      </Stack>
    </Stack>
  </Box>
);
