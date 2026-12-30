import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import { BaseCard } from '@/components/ui/BaseCard';
import { PageHeader } from '@/components/ui/PageHeader';
import { Box, Button, Grid, Stack, Text } from '@/layouts/Primitives';
import { generateCollectionPageSchema } from '@/utils/schema';
import { LiveToolPreview } from './components/LiveToolPreview';
import { useResearch } from './useResearch';

const description = 'Live experiments and practical tools by Ariel Anders, including WCS Navigator for building a West Coast Swing itinerary on your device.';

const ResearchAnalytics = () => {
  const { tools } = useResearch();
  const liveTools = tools.filter(tool => tool.id === 'wcs-navigator');

  const collectionSchemas = generateCollectionPageSchema({
    name: 'Experiments & Live Tools',
    description,
    url: '/research',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Experiments', path: '/research' }
    ]
  });

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Live Experiments & AI Tools',
    itemListElement: tools.map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tool.title,
      url: tool.canonicalPath ? `https://boomtick.blog${tool.canonicalPath}` : `https://boomtick.blog/research/${tool.id}`
    }))
  };

  const researchSchema = [
    ...collectionSchemas,
    itemListSchema as unknown as Record<string, unknown>
  ];

  return (
    <Box as="section" width="full" minWidth={0}>
      <SEO
        title="Experiments"
        description={description}
        keywords="DevAI, live testbeds, WCS Navigator, AI schedule planner"
        schema={researchSchema}
      />
      <Stack gap={10} width="full" minWidth={0}>
        <PageHeader title="Experiments" description={description} as="h1" />

        <Stack gap={6} id="experiments" width="full" minWidth={0}>
          <Box paddingBottom={3} border="b" width="full" minWidth={0}>
            <Text as="h2" variant="headline" size="2xl" weight="font-black">Live Tools</Text>
          </Box>
          <Grid cols={1} gap={6} width="full" minWidth={0}>
            {liveTools.map(tool => (
              <BaseCard key={tool.id} padding={0} gap={0} surface="surface" overflow="hidden" minWidth={0}>
                <Grid cols={{ base: 1, lg: 12 }} gap={0} width="full" minWidth={0} align="stretch">
                  <Box span={{ base: 1, lg: 7 }} padding={{ base: 4, md: 6 }} minWidth={0}>
                    <LiveToolPreview title={tool.title} />
                  </Box>
                  <Box span={{ base: 1, lg: 5 }} padding={{ base: 5, md: 6 }} minWidth={0}>
                    <Stack gap={4} height="full" minWidth={0}>
                      <Stack gap={2} minWidth={0}>
                        <Text as="h3" variant="display" size="xl" weight="font-black" className="break-words">
                          {tool.title}
                        </Text>
                        {tool.subtitle && (
                          <Text size="sm" color="accent" weight="font-semibold">
                            {tool.subtitle}
                          </Text>
                        )}
                      </Stack>
                      <Text variant="body" size="base" color="dim" leading="relaxed" className="break-words">
                        {tool.description}
                      </Text>

                      <Box display="flex" wrap align="center" gap={2} minWidth={0}>
                        {tool.tags.map(tag => (
                          <Text key={tag} size="xs" color="dim" paddingX={2} paddingY={1} radius="md" border className="border-line">
                            {tag}
                          </Text>
                        ))}
                      </Box>

                      <Stack gap={2} marginTop="auto" width="full" minWidth={0}>
                        {tool.canonicalPath && (
                          <Button as={Link} to={tool.canonicalPath} variant="primary" fullWidth>
                            Open live tool
                          </Button>
                        )}
                        {tool.deepDivePath && (
                          <Button as={Link} to={tool.deepDivePath} variant="outline" fullWidth>
                            How it works
                          </Button>
                        )}
                        {tool.sourceUrl && (
                          <Button as="a" href={tool.sourceUrl} target="_blank" rel="noopener noreferrer" variant="outline" fullWidth>
                            Source
                          </Button>
                        )}
                      </Stack>
                    </Stack>
                  </Box>
                </Grid>
              </BaseCard>
            ))}
          </Grid>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ResearchAnalytics;
