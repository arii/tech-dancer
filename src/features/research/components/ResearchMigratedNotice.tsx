import { Database } from 'lucide-react';
import { Box, Button, Stack, Text } from '@/layouts/Primitives';
import { SEO } from '@/components/SEO';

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
          <Button as="a" href={url} target="_blank" rel="noopener noreferrer" variant="primary">
            View on arii.github.io
          </Button>
          <Button variant="outline" onClick={onBack}>
            Back to experiments
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
