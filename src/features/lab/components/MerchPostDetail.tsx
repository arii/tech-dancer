import { Resource } from '@/lib/content';
import { MarkdownRenderer } from '@/components/ui/MarkdownRenderer';
import { VerdictCallout } from '@/components/layout/DetailElements';
import { Stack, Text, Box, Button, Grid } from '@/layouts/Primitives';
import { MerchProduct } from '@/data/merch';
import { MerchImageGallery, type MerchGalleryImage } from '@/components/products/MerchImageGallery';
import { MerchCollectionCrossLinks } from '@/components/products/MerchCollectionCrossLinks';

interface MerchPostDetailProps {
  post: Resource;
  matchedMerch?: MerchProduct;
}

export function MerchPostDetail({ post, matchedMerch }: MerchPostDetailProps) {
  const priceDisplay = matchedMerch?.price
    ? `$${matchedMerch.price}`
    : (post as unknown as { price?: string }).price
    ? `$${(post as unknown as { price?: string }).price}`
    : '$24.00';

  const effectiveShopUrl = matchedMerch?.printfulUrl || post.shopUrl;

  const galleryImages: MerchGalleryImage[] = matchedMerch?.images
    ? matchedMerch.images.map((img) => ({
        src: img.src,
        side: img.side,
        alt: img.alt,
      }))
    : [
        ...(post.image ? [{ src: post.image, side: 'front', alt: `${post.title} - Front View` }] : []),
        ...(post.imageBack ? [{ src: post.imageBack, side: 'back', alt: `${post.title} - Back View` }] : []),
      ];

  const primaryCollectionId = matchedMerch?.collections?.[0];

  return (
    <Box
      width="full"
      margin="auto"
      paddingX={{ base: 4, sm: 6, lg: 8 }}
      paddingY={{ base: 6, sm: 10 }}
      className="max-w-7xl"
    >
      <Stack gap={8} width="full">
        {/* Main 2-Column Product Detail Layout */}
        <Grid cols={{ base: 1, lg: 12 }} gap={{ base: 8, lg: 10 }} align="start">
          {/* Left Column: Interactive Visual Viewer */}
          <Box span={{ base: 1, lg: 7 }}>
            <MerchImageGallery
              title={post.title}
              images={galleryImages}
              fallbackImage={post.image}
              fallbackImageBack={post.imageBack}
            />
          </Box>

          {/* Right Column: Title, Metadata, CTA, Order Guarantees & Overview */}
          <Box span={{ base: 1, lg: 5 }}>
            <Stack gap={6} className="lg:sticky lg:top-24">
              {/* Header Category & Roles */}
              <Stack gap={2}>
                {(matchedMerch?.roles && matchedMerch.roles.length > 0) || (post.category && post.category !== 'Merch' && !post.title.includes(post.category)) ? (
                  <Stack direction="row" align="center" gap={2} wrap>
                    {matchedMerch?.roles && matchedMerch.roles.length > 0 && (
                      <Stack direction="row" gap={1.5}>
                        {matchedMerch.roles.map((r) => (
                          <Text key={r} size="xs" color="dim">{r}</Text>
                        ))}
                      </Stack>
                    )}
                    {post.category && post.category !== 'Merch' && !post.title.includes(post.category) && (
                      <Text variant="label" size="xs" color="dim">
                        {post.category}
                      </Text>
                    )}
                  </Stack>
                ) : null}

                <Text as="h1" variant="headline" size="3xl" weight="font-bold" color="main" leading="tight">
                  {post.title}
                </Text>
              </Stack>

              {/* Price Display & Fulfillment Tag */}
              <Stack direction="row" align="baseline" justify="between" paddingY={3} className="border-y border-line/20">
                <Stack direction="row" align="baseline" gap={2}>
                  <Text variant="display" size="3xl" weight="font-black" color="main">
                    {priceDisplay}
                  </Text>
                  <Text variant="label" size="xs" color="dim">
                    USD
                  </Text>
                </Stack>

              </Stack>

              {/* Short Excerpt Summary */}
              <Text variant="body" size="base" color="dim" leading="relaxed">
                {matchedMerch?.description || post.excerpt}
              </Text>

              {/* Quick Attributes (Sizes) */}
              {matchedMerch?.size && (
                <Stack gap={1.5}>
                    <Text variant="label" size="xs" color="dim" weight="font-bold">
                      Sizes
                    </Text>
                  <Text variant="label" size="sm" color="dim" leading="relaxed">
                    {matchedMerch.size.split('/').map(s => s.trim()).join(', ')}
                  </Text>
                </Stack>
              )}

              {/* Primary Direct Checkout CTA Button */}
              {effectiveShopUrl && (
                <Stack gap={2}>
                  <Button as="a" href={effectiveShopUrl} target="_blank" rel="sponsored nofollow noopener" variant="primary" fullWidth>
                    Order on Printful Store
                  </Button>
                </Stack>
              )}

              {/* Markdown Content Overview */}
              <Stack gap={4} paddingTop={6} className="border-t border-line/20">
                <Box className="prose-editorial">
                  {post.verdict && <VerdictCallout verdict={post.verdict} />}
                  <MarkdownRenderer content={post.content} />
                </Box>
              </Stack>
            </Stack>
          </Box>
        </Grid>

        {/* Bottom Related Collection Cross-Links Section */}
        <MerchCollectionCrossLinks
          currentProductId={matchedMerch?.id}
          currentGearSlug={post.slug}
          collections={matchedMerch?.collections || [primaryCollectionId].filter((x): x is string => !!x)}
          tags={post.tags}
        />
      </Stack>
    </Box>
  );
}
