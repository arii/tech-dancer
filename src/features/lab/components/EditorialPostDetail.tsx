import { Resource } from '@/lib/content';
import { EditorialLayout } from '@/components/editorial/EditorialLayout';
import { EditorialHeader } from '@/components/editorial/EditorialHeader';
import { EditorialHero } from '@/components/editorial/EditorialHero';
import { MarkdownRenderer } from '@/components/ui/MarkdownRenderer';
import { ResourceSidebar } from './sidebar/ResourceSidebar';
import { VerdictCallout } from '@/components/layout/DetailElements';
import { Stack, Text, Box } from '@/layouts/Primitives';

interface EditorialPostDetailProps {
  post: Resource;
}

export function EditorialPostDetail({ post }: EditorialPostDetailProps) {
  return (
    <EditorialLayout
      header={
        <EditorialHeader
          title={post.title}
          dek={post.content.includes(post.excerpt.replace(/\.$/, '')) ? undefined : post.excerpt}
          hero={
            post.image ? (
              <Stack gap={4}>
                {post.imageBack ? (
                  <Stack direction={{ base: 'col', md: 'row' }} gap={{ base: 4, md: 3 }} width="full">
                    <Stack gap={2} flex={1} width="full">
                      <Text variant="label" size="xs" weight="font-bold" color="dim">Front View</Text>
                      <EditorialHero
                        src={post.image}
                        alt={post.imageAlt || `${post.title} - front`}
                        aspectRatio="square"
                        objectFit={post.imageFit || 'cover'}
                        objectPosition={post.imagePosition || 'top'}
                      />
                    </Stack>
                    <Stack gap={2} flex={1} width="full">
                      <Text variant="label" size="xs" weight="font-bold" color="dim">Back View</Text>
                      <EditorialHero
                        src={post.imageBack}
                        alt={`${post.title} - back`}
                        aspectRatio="square"
                        objectFit={post.imageFit || 'cover'}
                        objectPosition={post.imagePosition || 'top'}
                      />
                    </Stack>
                  </Stack>
                ) : (
                  <EditorialHero
                    src={post.image}
                    alt={post.imageAlt || post.title}
                    objectFit={post.imageFit || 'cover'}
                    objectPosition={post.imagePosition || 'top'}
                  />
                )}
                {post.image?.includes('/sketches/') && (
                  <Text variant="label" size="xs" color="dim" className="italic">
                    Illustration
                  </Text>
                )}
              </Stack>
            ) : undefined
          }
        />
      }
      sidebar={
        <ResourceSidebar
          slug={post.slug}
          affiliateIds={post.affiliateIds}
          shopUrl={post.shopUrl}
          provider={post.provider}
          specs={post.specs}
        />
      }
    >
      <Box className="prose-editorial">
        {post.verdict && <VerdictCallout verdict={post.verdict} />}
        <MarkdownRenderer content={post.content} />
      </Box>
    </EditorialLayout>
  );
}
