import { Box, Button, Grid, Stack, Text } from '@/layouts/Primitives';

export function RoboticsPortfolioCard() {
  return (
    <Box
      marginY={4}
      padding={{ base: 6, sm: 8 }}
      surface="alt"
      radius="xl"
      position="relative"
      overflow="hidden"
      width="full"
      border
    >
      <Grid cols={{ base: 1, lg: 3 }} gap={{ base: 6, lg: 8 }} align="center" width="full">
        <Stack gap={3} position="relative" zIndex={10} className="lg:col-span-2">
          <Text as="h3" variant="display" size="xl" weight="font-bold" color="main" className="text-xl sm:text-2xl tracking-tight">
            Robotics portfolio
          </Text>
          <Text variant="body" size="sm" color="dim" leading="relaxed">
            When I'm not dancing, I consult on autonomy architecture and AI developer tooling. Previously, I built navigation and motion planning systems at Waymo and robotics startups.
          </Text>
        </Stack>
        <Box display="flex" justify={{ base: 'start', lg: 'center' }} position="relative" zIndex={10}>
          <Button as="a" href="https://arii.github.io" target="_blank" rel="noopener noreferrer" variant="outline">
            View robotics portfolio
          </Button>
        </Box>
      </Grid>
    </Box>
  );
}
