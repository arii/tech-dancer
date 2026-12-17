import { useMemo } from 'react';
import { useParams, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { useResearch } from './useResearch';
import { SEO } from '@/components/SEO';
import { BASE_URL } from '@/config/constants';
import { generateBreadcrumbSchema, generateResearchArticleSchema } from '@/utils/schema';
import { EditorialLayout } from '@/components/editorial/EditorialLayout';
import { EditorialHeader } from '@/components/editorial/EditorialHeader';
import { MarkdownRenderer } from '@/components/ui/MarkdownRenderer';
import { readingTime } from '@/lib/content';
import { ArticleNavigation } from '@/components/editorial/ArticleNavigation';
import { useArticleNavigation } from '@/lib/hooks/useArticleNavigation';
import { RoboticsPortfolioCard } from '@/components/ui/RoboticsPortfolioCard';
import { ResearchToolContent } from './components/ResearchToolContent';
import { ResearchMigratedNotice } from './components/ResearchMigratedNotice';

export default function ResearchDetail() {
  const navigate = useNavigate();
  const { id: paramId } = useParams();
  const { pathname } = useLocation();

  const { getTool, getStudy, studies } = useResearch();

  const id = useMemo(() => {
    if (paramId) return paramId;
    const segments = pathname.split('/').filter(Boolean);
    const resIndex = segments.indexOf('research');
    if (resIndex !== -1 && segments[resIndex + 1]) {
      return segments[resIndex + 1];
    }
    return segments[segments.length - 1] || null;
  }, [paramId, pathname]);

  const tool = id ? getTool(id) : null;
  const study = id ? getStudy(id) : null;

  const structuredData = useMemo(() => {
    if (study) return generateResearchArticleSchema(study, study.authorImage);
    if (tool) {
      const toolSchema = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": tool.title,
        "description": tool.description,
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "All",
        "inLanguage": "en-US",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        "browserRequirements": "Requires JavaScript and HTML5 canvas/WebGL support. Works in Chrome, Firefox, Safari, Edge.",
        "featureList": tool.tags,
        "codeRepository": tool.sourceUrl || "https://github.com/arii/tech-dancer"
      };

      const breadcrumbSchema = generateBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Research", path: "/research" },
        { name: tool.title, path: tool.canonicalPath || `/research/${tool.id}` }
      ]);

      return [toolSchema, breadcrumbSchema];
    }
    return null;
  }, [tool, study]);

  const isResearchPath = useMemo(() => {
    const segments = pathname.split('/').filter(Boolean);
    return segments.includes('research');
  }, [pathname]);

  const { previous: studyPrevious, next: studyNext } = useArticleNavigation(
    studies,
    study?.slug || '',
    '/research'
  );

  if (tool?.canonicalPath && pathname !== tool.canonicalPath && isResearchPath) {
    return <Navigate to={tool.canonicalPath} replace />;
  }

  if (study) {
    const rt = `${readingTime(study.content)} min read`;
    return (
      <>
        <SEO
          title={study.seoTitle || study.title}
          description={study.seoDescription || study.excerpt}
          type="article"
          schema={structuredData}
        />
        <EditorialLayout
          onBack={() => navigate('/research')}
          backLabel="Back to Experiments"
          header={
            <Stack gap={4}>
              {/* Primary Portfolio CTA Banner */}
              <Box marginBottom={2}>
                <RoboticsPortfolioCard />
              </Box>

              <EditorialHeader
                category={study.category}
                date={study.date}
                readTime={rt}
                title={study.title}
                dek={study.excerpt}
                author={study.author}
                authorAvatarSrc={study.authorImage}
              />
            </Stack>
          }
          footer={
            <Stack gap={12}>
              <ArticleNavigation previous={studyPrevious} next={studyNext} />
            </Stack>
          }
        >
          <Stack gap={12}>
            <Box className="prose-editorial">
              <MarkdownRenderer content={study.content} />
            </Box>

            {tool && (
              <Stack gap={12} marginTop={12}>
                <Box height={0.5} width="full" surface="muted" opacityVariant="low" />
                <Stack gap={12}>
                  <ResearchToolContent tool={tool} id={id} embedded />
                </Stack>
              </Stack>
            )}
          </Stack>
        </EditorialLayout>
      </>
    );
  }

  if (!tool || tool.taxonomyBucket === 'migrated') {
    return (
      <ResearchMigratedNotice
        title={tool?.title || 'Project Migrated'}
        url={tool?.migratedUrl || 'https://arii.github.io'}
        onBack={() => navigate('/research')}
      />
    );
  }

  return (
    <Box as="section" padding="panel">
      <SEO
        title={tool.title}
        description={tool.description}
        type="website"
        schema={structuredData}
        canonical={tool.canonicalPath ? `${BASE_URL}${tool.canonicalPath}` : undefined}
        noindex
      />
      <Stack gap={12}>
        <Box
          as="button"
          onClick={() => navigate('/research')}
          display="flex"
          align="center"
          gap={2}
          color="dim"
          className="hover:text-accent transition-all group"
          cursor="pointer"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <Text variant="mono" size="xs" weight="font-bold" color="dim" className="group-hover:text-accent">Back to Experiments</Text>
        </Box>

        <Box border surface="surface" radius="md" padding={{ base: 4, md: 12 }}>
          <Stack gap={12}>
            <ResearchToolContent tool={tool} id={id} />
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
}
