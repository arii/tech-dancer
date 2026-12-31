import { Check } from 'lucide-react';
import { Box, Stack, Text, Grid } from '@/layouts/Primitives';

interface CapabilityCategory {
  id: string;
  title: string;
  tagline: string;
  features: string[];
}

const foundationFeatures = [
  'Mobile-responsive design',
  'Set up for local search',
  'Your own domain and secure hosting',
  'Booking and contact forms built in',
  'Ongoing updates, maintenance and support',
];

const capabilityCategories: CapabilityCategory[] = [
  {
    id: 'booking-workflows',
    title: 'Booking and intake',
    tagline: 'Appointments, inquiries, calendars and customer messages.',
    features: [
      'Calendar availability and sync',
      'Appointment scheduling',
      'Intake questionnaires and screening',
      'Deposits and online payments',
    ],
  },
  {
    id: 'ecommerce',
    title: 'Online store',
    tagline: 'Sell products, downloads and commissions from your site.',
    features: [
      'Merchandise and physical products',
      'Digital downloads',
      'Custom orders and commission inquiries',
      'Checkout and payment integrations',
    ],
  },
  {
    id: 'marketing',
    title: 'Getting found',
    tagline: 'Help local clients find your work.',
    features: [
      'Local SEO and Google Business Profile',
      'Content and portfolio pages',
      'Email signup and newsletters',
      'Ongoing site improvements',
    ],
  },
  {
    id: 'events',
    title: 'Events and classes',
    tagline: 'Workshops, classes and pop-ups with online booking.',
    features: [
      'Workshop and class scheduling',
      'Online registration and ticketing',
      'Attendee emails',
      'Event landing pages',
    ],
  },
  {
    id: 'automation',
    title: 'Automation',
    tagline: 'Connect the tools you already use and cut repetitive admin.',
    features: [
      'Form-to-calendar workflows',
      'Lead routing and CRM or spreadsheet sync',
      'Client status updates',
      'Custom AI-assisted workflows',
    ],
  },
  {
    id: 'architecture-devops',
    title: 'DevOps and architecture',
    tagline: 'Cloud deployments, CI/CD pipelines and software architecture.',
    features: [
      'CI/CD build pipelines',
      'Cloud hosting and CDN configuration',
      'Codebase audits and performance work',
      'Technical advisory and system architecture',
    ],
  },
];

export const ModularPackages = () => {
  return (
    <Stack gap={10} width="full" minWidth={0}>
      {/* 1. Website setup */}
      <Box
        border
        radius="2xl"
        padding={{ base: 6, sm: 8, md: 10 }}
        surface="default"
        className="border-accent/40 bg-surface/60 shadow-lg shadow-accent/5"
      >
        <Stack gap={6}>
          <Grid cols={{ base: 1, sm: 2 }} gap={4} paddingBottom={6} align="start" width="full" minWidth={0} className="border-b border-line/30">
            <Stack gap={3} minWidth={0}>
              <Text as="h2" variant="headline" size="2xl" weight="font-bold" tracking="wordmark" className="text-text-main break-words">
                Website setup
              </Text>
            </Stack>

            <Box className="text-left sm:text-right min-w-0">
              <Text variant="headline" size="3xl" weight="font-bold" tracking="wordmark" className="text-text-main break-words">
                From $1,500
              </Text>
            </Box>
          </Grid>

          {/* Description & Feature Grid spanning across the card */}
          <Stack gap={6} width="full">
            <Text variant="body" size="base" color="dim" leading="relaxed" className="max-w-4xl">
              A website built around your work and your customers. I handle the technical side.
            </Text>

            {/* Feature Grid spanning wide */}
            <Grid cols={{ base: 1, sm: 2 }} gap={4}>
              {foundationFeatures.map((feat) => (
                <Box key={feat} display="flex" align="start">
                  <Box as="span" marginRight={3} marginTop={0.5} shrink={0}><Check className="w-4 h-4 text-accent" /></Box>
                  <Text variant="body" size="sm" color="main" leading="relaxed">{feat}</Text>
                </Box>
              ))}
            </Grid>
          </Stack>
        </Stack>
      </Box>

      {/* 2. Connect, Grow & Automate (Structured Capabilities) */}
      <Stack gap={6}>
        <Box>
          <Text as="h2" variant="headline" size="2xl" weight="font-bold" tracking="wordmark" className="text-text-main">
            What I can add
          </Text>
        </Box>

        <Grid cols={{ base: 1, md: 2, xl: 3 }} gap={6} width="full" minWidth={0}>
          {capabilityCategories.map((cat) => {
            return (
              <Stack
                key={cat.id}
                direction="col"
                justify="between"
                border
                radius="xl"
                padding={6}
                surface="default"
                className="border-line/30 bg-surface/40 hover:border-line/60 transition-colors h-full"
              >
                <Stack gap={4}>
                  <Box display="flex" justify="between" align="center">
                    <Box display="flex" align="center" gap={3}>
                      <Text as="h3" variant="headline" size="base" weight="font-bold" tracking="wordmark" className="text-text-main">
                        {cat.title}
                      </Text>
                    </Box>
                  </Box>

                  <Text variant="body" size="sm" color="dim" leading="relaxed">
                    {cat.tagline}
                  </Text>

                  <Stack gap={3} paddingTop={2} className="border-t border-line/20">
                    {cat.features.map((feature) => (
                      <Box key={feature} display="flex" align="start" className="text-sm">
                        <Box as="span" width={1.5} height={1.5} marginRight={2.5} marginTop={1.5} shrink={0} className="rounded-sm bg-accent/60" />
                        <Text variant="body" size="sm" color="main" leading="relaxed">
                          {feature}
                        </Text>
                      </Box>
                    ))}
                  </Stack>
                </Stack>
              </Stack>
            );
          })}
        </Grid>
      </Stack>
    </Stack>
  );
};
