import { useState } from 'react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { portfolioClients } from './clientSpotlightData';
import { ClientShowcase } from './ClientShowcase';

export const ClientSpotlight = () => {
  const [activeId, setActiveId] = useState<string>('marcella-therapy');
  const activeClient = portfolioClients.find((c) => c.id === activeId) || portfolioClients[0];

  return (
    <Box
      id="client-spotlight"
      border
      radius="2xl"
      surface="default"
      overflow="hidden"
      padding={{ base: 6, sm: 8, md: 10 }}
      className="border-line/40 bg-surface/40 shadow-sm relative"
    >
      <Stack gap={8} width="full">
        {/* Section Header with Tabs */}
        <Box display="flex" justify="between" align={{ base: 'start', md: 'end' }} wrap gap={4} paddingBottom={6} className="border-b border-line/20">
          <Stack gap={2} className="max-w-2xl">
            <Text variant="mono" size="xs" weight="font-bold" color="dim">
              Portfolio & Case Studies
            </Text>
            <Text as="h2" variant="headline" size="2xl" weight="font-bold" tracking="wordmark" className="text-main">
              See it in action: Real client platforms
            </Text>
            <Text variant="body" size="sm" color="dim" leading="relaxed">
              From clinical healthcare practices to independent creative studios, explore how tailored digital systems eliminate admin overhead and streamline client bookings.
            </Text>
          </Stack>

          {/* Client Switcher Tabs */}
          <Box display="flex" gap={2} wrap padding={1.5} radius="xl" className="bg-surface/80 border border-line/30 shadow-inner">
            {portfolioClients.map((client) => {
              const isSelected = client.id === activeId;
              const Icon = client.icon;
              return (
                <Box
                  as="button"
                  key={client.id}
                  type="button"
                  onClick={() => setActiveId(client.id)}
                  display="flex"
                  align="center"
                  gap={2}
                  paddingX={4}
                  paddingY={2}
                  radius="lg"
                  className={`text-xs sm:text-sm font-bold transition-all ${
                    isSelected
                      ? 'bg-accent text-slate-950 shadow-sm'
                      : 'text-dim hover:text-main hover:bg-surface-alt/50'
                  }`}
                  aria-pressed={isSelected}
                  aria-label={`View ${client.name} case study`}
                >
                  <Icon size={16} />
                  <span>{client.name}</span>
                </Box>
              );
            })}
          </Box>
        </Box>

        {/* Active Client Showcase Grid */}
        <ClientShowcase client={activeClient} />
      </Stack>
    </Box>
  );
};
