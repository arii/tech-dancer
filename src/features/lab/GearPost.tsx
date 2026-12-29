import { useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { getResourceBySlug } from '@/lib/content';
import { SEO } from '@/components/SEO';
import { INDEXED_GEAR_PATHS } from '@/config/indexed-gear';
import { generateEditorialArticleSchema, isMerchResource } from '@/utils/schema';
import { GearPostDetail } from './components/GearPostDetail';

export default function GearPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { data: resource } = useQuery({
    queryKey: ['resources', slug],
    queryFn: () => slug ? getResourceBySlug(slug) : undefined,
    enabled: !!slug,
    initialData: () => slug ? getResourceBySlug(slug) : undefined,
  });

  const isMerch = useMemo(() => {
    if (!resource) return false;
    const fromState = (location.state as { from?: string } | null)?.from;
    if (fromState === 'merch' || fromState === '/merch') return true;
    return isMerchResource(resource);
  }, [resource, location.state]);

  const structuredData = useMemo(() => resource
    ? generateEditorialArticleSchema(resource, isMerchResource(resource) ? 'merch' : 'gear')
    : null, [resource]);

  const backTarget = isMerch ? '/merch' : '/gear';
  const backLabel = isMerch ? 'Back to Merch' : 'Back to Toolbox';

  if (!resource) {
    return (
      <Box padding="panel" textAlign="center">
        <Stack gap={8} align="center">
          <Text variant="display" size="2xl">Review Not Found</Text>
          <Box as="button" onClick={() => navigate(backTarget)} className="hover:text-accent transition-colors">
            <Text variant="mono" size="xs">{backLabel}</Text>
          </Box>
        </Stack>
      </Box>
    );
  }

  return (
    <>
      <SEO
        title={resource.seoTitle || resource.title}
        description={resource.seoDescription || resource.excerpt}
        type="article"
        image={resource.image}
        schema={structuredData}
        noindex={!INDEXED_GEAR_PATHS.has(`/gear/${slug}`)}
      />
      <GearPostDetail
        post={resource}
        onBack={() => navigate(backTarget)}
        backLabel={backLabel}
      />
    </>
  );
}
