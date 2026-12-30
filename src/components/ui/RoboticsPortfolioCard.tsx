import { Box, Button, Grid, Stack, Text } from '@/layouts/Primitives';

export const RoboticsPortfolioCard = () => (
  <Box
    padding={{ base: 6, sm: 8 }}
    surface="alt"
    radius="xl"
    position="relative"
    overflow="hidden"
    width="full"
    minWidth={0}
    border
  >
    <Grid cols={{ base: 1, md: 2 }} gap={{ base: 5, md: 8 }} align="center" width="full" minWidth={0}>
      <Stack gap={3} position="relative" zIndex={10} minWidth={0}>
        <Text as="h3" variant="display" size="xl" weight="font-bold" color="main" className="text-xl sm:text-2xl tracking-tight">
          Robotics portfolio
        </Text>
        <Text variant="body" size="base" color="dim" leading="relaxed">
          My robotics work: motion planning, state estimation and consulting.
        </Text>
      </Stack>
      <Box display="flex" justify="start" position="relative" zIndex={10} minWidth={0}>
        <Button as="a" href="https://arii.github.io" target="_blank" rel="noopener noreferrer" variant="outline" size="lg">
          View robotics portfolio
        </Button>
      </Box>
    </Grid>
  </Box>
);
