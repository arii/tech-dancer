import { ArrowRight } from 'lucide-react';
import { Icon } from '@/components/ui/Icon';
import { Box, Grid, Stack, Text } from '@/layouts/Primitives';

export function RoboticsPortfolioCard() {
  return (
    <Box
      marginY={4}
      padding={{ base: 6, sm: 8 }}
      surface="glass"
      radius="xl"
      position="relative"
      overflow="hidden"
      width="full"
      className="bg-gradient-to-br from-surface-alt/60 via-surface/80 to-bg border border-accent/30 shadow-lg backdrop-blur-xl"
    >
      <Grid cols={{ base: 1, lg: 3 }} gap={{ base: 6, lg: 8 }} align="center" width="full">
        <Stack gap={3} position="relative" zIndex={10} className="lg:col-span-2">
          <Box
            display="flex"
            align="center"
            gap={2}
            width="fit"
            paddingX={3}
            paddingY={1}
            radius="full"
            className="bg-accent/10 border border-accent/30 text-accent"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse shrink-0" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">
              Production Software &amp; Case Studies
            </span>
          </Box>
          <Text as="h3" variant="display" size="xl" weight="font-bold" color="main" className="text-xl sm:text-2xl tracking-tight">
            Robotics &amp; Autonomous Systems Portfolio
          </Text>
          <Text variant="body" size="sm" color="dim" leading="relaxed">
            Explore production robotics software, onboard motion planning architectures, high-accuracy state estimation systems, and technical consulting.
          </Text>
          <Box display="flex" wrap gap={2} paddingTop={1}>
            {['ROS 2', 'Motion Planning', 'State Estimation', 'Consulting'].map((tech) => (
              <Box
                as="span"
                key={tech}
                display="flex"
                align="center"
                paddingX={3}
                paddingY={1}
                radius="full"
                className="text-xs font-mono tracking-wider bg-surface-alt/90 border border-line text-text-dim hover:text-text-main hover:border-accent/40 transition-colors"
              >
                {tech}
              </Box>
            ))}
          </Box>
        </Stack>
        <Box display="flex" justify={{ base: 'start', lg: 'center' }} position="relative" zIndex={10}>
          <Box
            as="a"
            href="https://arii.github.io"
            target="_blank"
            rel="noopener noreferrer"
            display="flex"
            align="center"
            justify="center"
            paddingX={6}
            paddingY={3}
            height="fit"
            radius="sm"
            cursor="pointer"
            className="disabled:opacity-muted disabled:cursor-not-allowed hover:border-accent/50 bg-transparent hover:bg-accent/10 text-accent border border-accent font-mono font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all duration-300 shadow-md hover:shadow-lg"
          >
            <Box display="flex" align="center" justify="center" gap={2}>
              <span>View Robotics Portfolio</span>
              <Icon icon={ArrowRight} size="xs" />
            </Box>
          </Box>
        </Box>
      </Grid>
    </Box>
  );
}
