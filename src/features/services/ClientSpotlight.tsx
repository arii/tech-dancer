import { Box, Stack, Text } from '@/layouts/Primitives';
import { portfolioClients } from './clientSpotlightData';
import { ClientShowcase } from './ClientShowcase';

export const ClientSpotlight = () => {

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
        {/* Section Header */}
        <Box display="flex" justify="between" align={{ base: 'start', md: 'end' }} wrap gap={4} paddingBottom={6} className="border-b border-line/20">
          <Stack gap={2} className="max-w-2xl">
            <Text as="h2" variant="headline" size="2xl" weight="font-bold" tracking="wordmark" className="text-text-main">
              Client sites
            </Text>
            <Text variant="body" size="sm" color="dim" leading="relaxed">
              Two sites I built for independent practitioners.
            </Text>
          </Stack>

        </Box>

        {portfolioClients.map((client) => (
          <ClientShowcase key={client.id} client={client} />
        ))}
      </Stack>
    </Box>
  );
};
