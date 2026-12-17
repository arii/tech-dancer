import { Database } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { SEO } from '@/components/SEO';
import { ActionButton } from '@/components/ui/ActionButton';

interface ResearchMigratedNoticeProps {
  title: string;
  url: string;
  onBack: () => void;
}

export function ResearchMigratedNotice({ title, url, onBack }: ResearchMigratedNoticeProps) {
  return (
    <Box padding="panel" textAlign="center" maxWidth="3xl" marginX="auto">
      <SEO
        title={`${title} - Migrated`}
        description="This project has been migrated to Ariel Anders' primary portfolio at arii.github.io."
        noindex
      />
      <Stack gap={8} align="center">
        <Box width={16} height={16} surface="muted" radius="sm" display="flex" align="center" justify="center">
          <Database size={32} className="text-accent" />
        </Box>
        <Stack gap={2}>
          <Text variant="display" size="3xl" weight="font-black">{title}</Text>
          <Text variant="body" size="lg" color="dim">
            This flagship project is hosted on Ariel's official primary portfolio for production engineering and robotics work.
          </Text>
        </Stack>

        <Stack direction={{ base: "col", sm: "row" }} gap={4}>
          <Box as="a" href={url} target="_blank" rel="noopener noreferrer">
            <ActionButton variant="primary" paddingX={6} paddingY={3}>
              View on arii.github.io →
            </ActionButton>
          </Box>
          <Box as="button" onClick={onBack}>
            <ActionButton variant="secondary" paddingX={6} paddingY={3}>
              Explore Live Experiments
            </ActionButton>
          </Box>
        </Stack>
      </Stack>
    </Box>
  );
}
