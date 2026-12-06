import { ArrowLeft } from 'lucide-react';
import type { Resource } from '@/lib/content';
import { Stack, Box, Grid } from '@/layouts/Primitives';
import type { MerchProduct } from '@/data/merch';
import { MerchImageGallery, type MerchGalleryImage } from '@/components/products/MerchImageGallery';
import { MerchCollectionCrossLinks } from '@/components/products/MerchCollectionCrossLinks';
import MerchProductInfo from './MerchProductInfo';

export interface MerchPostDetailProps {
  post: Resource;
  matchedMerch?: MerchProduct;
  onBack: () => void;
  backLabel: string;
}

const MerchPostDetail = ({ post, matchedMerch, onBack, backLabel }: MerchPostDetailProps) => {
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
        {/* Top Breadcrumb Navigation */}
        <Box>
          <Box
            as="button"
            type="button"
            onClick={onBack}
            display="inline-flex"
            align="center"
            gap={2}
            paddingX={3}
            paddingY={2}
            radius="md"
            className="min-h-11 cursor-pointer bg-surface/50 hover:bg-surface border border-line/20 hover:border-accent/40 text-text-dim hover:text-text-main transition-all font-mono text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label={backLabel}
          >
            <ArrowLeft className="w-4 h-4 text-accent" />
            <span>{backLabel}</span>
          </Box>
        </Box>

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
            <MerchProductInfo
              post={post}
              matchedMerch={matchedMerch}
              priceDisplay={priceDisplay}
              effectiveShopUrl={effectiveShopUrl}
            />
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
};

export default MerchPostDetail;
