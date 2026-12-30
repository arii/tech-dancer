import { CheckCircle2 } from 'lucide-react';
import { Box, Stack, Text, Button, Grid } from '@/layouts/Primitives';
import type { PortfolioClient } from './clientSpotlightData';

interface ClientShowcaseProps {
  client: PortfolioClient;
}

export function ClientShowcase({ client: activeClient }: ClientShowcaseProps) {
  return (
    <Grid cols={{ base: 1, lg: 12 }} gap={{ base: 8, lg: 10 }} align="center">
      {/* Left Column: Story, Flow & Highlights (7 cols on lg) */}
      <Box className="lg:col-span-7">
        <Stack gap={5}>
          <Stack gap={2}>
            <Text as="h3" variant="headline" size="xl" weight="font-bold" tracking="wordmark" className="text-text-main">
              {activeClient.name}
            </Text>

            <Text variant="body" size="sm" color="main" leading="relaxed">
              {activeClient.description}
            </Text>
          </Stack>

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
            >
              Visit {activeClient.name}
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
              className="w-full h-full object-cover object-top"
              loading="lazy"
            />
          </Box>
        </Box>
      </Box>
    </Grid>
  );
}
