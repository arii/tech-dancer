import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Box, Stack, Text, Button, Grid } from '@/layouts/Primitives';
import type { PortfolioClient } from './clientSpotlightData';

interface ClientShowcaseProps {
  client: PortfolioClient;
}

export function ClientShowcase({ client: activeClient }: ClientShowcaseProps) {
  const ActiveIcon = activeClient.icon;

  return (
    <Grid cols={{ base: 1, lg: 12 }} gap={{ base: 8, lg: 10 }} align="center">
      {/* Left Column: Story, Flow & Highlights (7 cols on lg) */}
      <Box className="lg:col-span-7">
        <Stack gap={5}>
          <Stack gap={2}>
            <Box display="flex" align="center" gap={2}>
              <ActiveIcon size={13} />
              <Text size="xs" color="dim">{activeClient.category}</Text>
            </Box>

            <Text as="h3" variant="headline" size="xl" weight="font-bold" tracking="wordmark" className="text-text-main">
              {activeClient.headline}
            </Text>

            <Text variant="body" size="sm" color="main" leading="relaxed">
              {activeClient.description}
            </Text>
          </Stack>

          {/* Step-by-step customer flow */}
          <Box
            border
            radius="lg"
            padding={4}
            surface="default"
            className="border-line/20 bg-surface/80 shadow-xs"
          >
            <Text variant="body" size="tiny" weight="font-semibold" marginBottom={2.5} className="font-sans block text-text-dim">
              How customers interact:
            </Text>
            <Box display="flex" wrap align="center" gap={1.5} className="text-xs font-medium text-text-main">
              {activeClient.flowSteps.map((step, idx) => (
                <Box key={step} display="flex" align="center" gap={1.5}>
                  <Box as="span" paddingX={2} paddingY={1} radius="sm" className="bg-surface-alt/80 border border-line/20 text-text-main font-medium">
                    {step}
                  </Box>
                  {idx < activeClient.flowSteps.length - 1 && (
                    <Box as="span" className="text-accent font-bold">→</Box>
                  )}
                </Box>
              ))}
            </Box>
          </Box>

          {/* Feature Highlights */}
          <Grid cols={{ base: 1, sm: 2 }} gap={2.5} paddingTop={1}>
            {activeClient.features.map((feat) => (
              <Box key={feat} display="flex" align="start" gap={2} className="text-xs text-text-dim">
                <Box as="span" marginTop={0.5} shrink={0} display="inline-flex">
                  <CheckCircle2 size={15} className="text-accent" />
                </Box>
                <Text as="span">{feat}</Text>
              </Box>
            ))}
          </Grid>

          {/* Action Link to Live Client Site */}
          <Box display="flex" align="center" gap={3} paddingTop={2}>
            <Button
              as="a"
              href={activeClient.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
              className="shadow-sm font-semibold"
            >
              <span>Visit live {activeClient.name} site</span>
              <Box as="span" marginLeft={1.5}><ArrowUpRight size={15} /></Box>
            </Button>
          </Box>
        </Stack>
      </Box>

      {/* Right Column: High-Res Interactive Visual Canvas (5 cols on lg) */}
      <Box className="lg:col-span-5" display="flex" align="center" justify="center" width="full">
        <Box
          border
          radius="xl"
          overflow="hidden"
          surface="sunken"
          className="border-line/40 shadow-lg relative bg-surface-alt w-full group"
        >
          <Box overflow="hidden" position="relative" width="full" aspect="16/10">
            <img
              src={activeClient.imgSrc}
              alt={activeClient.altText}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
              loading="lazy"
            />
            <Box className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            <Box
              position="absolute"
              display="flex"
              align="center"
              justify="between"
              paddingX={2}
              paddingY={1}
              radius="md"
              className="bottom-3 left-3 right-3 pointer-events-none text-white text-xs font-medium bg-black/60 backdrop-blur-md"
            >
              <span>{activeClient.name}</span>
              <span className="opacity-80">Live Production</span>
            </Box>
          </Box>
        </Box>
      </Box>
    </Grid>
  );
}
