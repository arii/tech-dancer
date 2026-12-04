import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Cpu,
  FileText,
  Github,
  Search,
  X,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { ActionButton } from '@/components/ui/ActionButton';
import { RoboticsPortfolioCard } from '@/components/ui/RoboticsPortfolioCard';
import { BaseCard } from '@/components/ui/BaseCard';
import { Icon } from '@/components/ui/Icon';
import { PageHeader } from '@/components/ui/PageHeader';
import { Box, Grid, Stack, Text } from '@/layouts/Primitives';
import { useResearch } from './useResearch';
import { generateCollectionPageSchema } from '@/utils/schema';

const ResearchAnalytics = () => {
  const { tools } = useResearch();
  const baseUrl = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const liveTools = tools.filter(t => ['wcs-navigator'].includes(t.id));

  const collectionSchemas = generateCollectionPageSchema({
    name: "Laboratory & Experiments",
    description: "Experiments and live testing ground by Ariel Anders, PhD, featuring WCS Navigator, an AI convention schedule planner.",
    url: "/research",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Experiments", path: "/research" }
    ]
  });

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Live Experiments & AI Tools",
    "itemListElement": tools.map((t, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": t.title,
      "url": t.canonicalPath ? `https://boomtick.blog${t.canonicalPath}` : `https://boomtick.blog/research/${t.id}`
    }))
  };

  const researchSchema = [
    ...collectionSchemas,
    itemListSchema as unknown as Record<string, unknown>
  ];

  return (
    <Box as="section" maxWidth="7xl" marginX="auto" width="full">
      <SEO
        title="Experiments"
        description="Experiments and live testing ground by Ariel Anders, PhD, featuring WCS Navigator, an AI convention schedule planner."
        keywords="DevAI, live testbeds, WCS Navigator, AI schedule planner"
        schema={researchSchema}
      />
      <Stack gap={16} width="full">
        {/* Full-width Hero Section */}
        <Stack gap={4} width="full">
          <PageHeader
            label="LABORATORY"
            title="Experiments"
            description="WCS Navigator turns West Coast Swing convention schedules into a personal calendar."
            as="h1"
          />

          {/* Main Portfolio & Projects Banner */}
          <RoboticsPortfolioCard />
        </Stack>

        {/* LIVE TOOLS SECTION */}
        <Stack gap={8} id="experiments" marginTop={2} width="full">
          <Box paddingBottom={2} display="flex" justify="between" align="center" border="b" width="full">
            <Text as="h2" variant="headline" size="2xl" weight="font-black">Live Tools</Text>
          </Box>
          <Grid cols={1} gap={6} width="full">
            {liveTools.map((tool) => (
              <BaseCard key={tool.id} padding={0} gap={0} surface="surface" overflow="hidden">
                <Grid cols={{ base: 1, lg: 12 }}>
                  <Box
                    span={{ base: 1, lg: 8 }}
                    cursor="pointer"
                    onClick={() => setLightboxImage(tool.image?.startsWith('/') ? `${baseUrl}${tool.image}` : tool.image || '')}
                  >
                    {tool.image && (
                      <img
                        src={tool.image.startsWith('/') ? `${baseUrl}${tool.image}` : tool.image}
                        alt={tool.imageAlt || `Preview of ${tool.title}`}
                        className="block w-full h-full object-cover opacity-heavy hover:opacity-100 transition-opacity duration-500"
                      />
                    )}
                  </Box>
                  <Box span={{ base: 1, lg: 4 }} padding={6}>
                    <Stack gap={0} height="full">
                      <Box display="flex" justify="between" align="start" width="full" marginBottom={3}>
                        <Box width={12} height={12} surface="muted" radius="md" display="flex" align="center" justify="center">
                          <Icon icon={tool.category.includes('DevAI') ? Cpu : Search} size="lg" color="accent" />
                        </Box>
                      </Box>
                      <Text as="h3" variant="display" size="2xl" weight="font-black" marginBottom={2}>
                        {tool.title}
                      </Text>
                      {tool.subtitle && (
                        <Text size="sm" color="accent" weight="font-semibold" uppercase tracking="tighter" marginBottom={2}>
                          {tool.subtitle}
                        </Text>
                      )}
                      <Text variant="body" size="md" color="dim" leading="relaxed" marginBottom={3}>
                        {tool.description}
                      </Text>

                      <Box display="flex" wrap align="center" gap={1.5} marginBottom={5}>
                        {tool.tags.map(tag => (
                          <Text key={tag} className="flagship-tag">{tag}</Text>
                        ))}
                      </Box>

                      <Stack gap={2.5} marginTop="auto" width="full">
                        {tool.canonicalPath && (
                          <ActionButton as={Link} to={tool.canonicalPath} variant="primary" paddingX={4} paddingY={3} width="full" className="bg-brand-cyan hover:opacity-95 text-black border-brand-cyan font-bold">
                            OPEN LIVE TOOL →
                          </ActionButton>
                        )}
                        {tool.deepDivePath && (
                          <ActionButton as={Link} to={tool.deepDivePath} variant="secondary" paddingX={4} paddingY={2} width="full">
                            Deep-Dive Article <Icon icon={FileText} size="sm" />
                          </ActionButton>
                        )}
                        {tool.sourceUrl && (
                          <ActionButton as="a" href={tool.sourceUrl} target="_blank" rel="noopener noreferrer" variant="secondary" paddingX={4} paddingY={2} width="full">
                            Source <Icon icon={Github} size="sm" />
                          </ActionButton>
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

      {/* Lightbox Modal */}
      {lightboxImage && (
        <Box
          position="fixed"
          inset
          zIndex={100}
          display="flex"
          align="center"
          justify="center"
          cursor="pointer"
          padding={4}
          surface="black"
          opacity="heavy"
          onClick={() => setLightboxImage(null)}
        >
          <Box position="absolute" top={4} right={4} padding={2} color="main" className="hover:text-accent">
            <Icon icon={X} size="lg" />
          </Box>
          <img
            src={lightboxImage}
            alt="Enlarged screenshot preview"
            className="max-w-full max-h-full object-contain radius-lg border border-line shadow-2xl"
          />
        </Box>
      )}
    </Box>
  );
};

export default ResearchAnalytics;
