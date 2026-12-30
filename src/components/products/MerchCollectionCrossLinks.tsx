import { Link } from 'react-router-dom';
import { Box, Button, Grid, Stack, Text } from '@/layouts/Primitives';
import { MERCH_PRODUCTS, COLLECTIONS, type MerchProduct } from '@/data/merch';
import { ASSET_PREFIX } from '@/config/constants';

interface MerchCollectionCrossLinksProps {
  currentProductId?: string;
  currentGearSlug?: string;
  collections?: string[];
  tags?: string[];
}

function resolveImageSrc(src: string) {
  if (!src) return `${ASSET_PREFIX}/icon.svg`;
  if (src.startsWith('http')) return src;
  if (src.startsWith('/')) return `${ASSET_PREFIX}${src}`;
  return `${ASSET_PREFIX}/${src}`;
}

export function MerchCollectionCrossLinks({
  currentProductId,
  currentGearSlug,
  collections = [],
  tags = [],
}: MerchCollectionCrossLinksProps) {
  // Find related products matching collections or tags, excluding current product
  const relatedProducts = MERCH_PRODUCTS.filter((product) => {
    if (currentProductId && product.id === currentProductId) return false;
    if (currentGearSlug && product.gearSlug === currentGearSlug) return false;

    const matchesCollection = collections.some((c) => product.collections.includes(c));
    const matchesTag = tags.some((t) => product.tags.some((pt) => pt.toLowerCase() === t.toLowerCase()));

    return matchesCollection || matchesTag;
  });

  // Fallback to top merch if not enough related items
  const displayProducts: MerchProduct[] = (() => {
    if (relatedProducts.length >= 3) return relatedProducts.slice(0, 3);
    const fallbacks = MERCH_PRODUCTS.filter(
      (p) => p.id !== currentProductId && p.gearSlug !== currentGearSlug && !relatedProducts.includes(p)
    );
    return [...relatedProducts, ...fallbacks].slice(0, 3);
  })();

  if (displayProducts.length === 0) return null;

  // Determine collection name for section title
  const primaryCollectionId = collections[0];
  const collectionMeta = COLLECTIONS.find((c) => c.id === primaryCollectionId);
  const collectionTitle = collectionMeta ? `${collectionMeta.label} Collection` : 'Related Apparel & Merch';

  return (
    <Stack gap={6} width="full" paddingTop={10} marginTop={10} className="border-t border-line/30">
      <Stack direction={{ base: 'col', sm: 'row' }} justify="between" align={{ base: 'start', sm: 'center' }} gap={2}>
          <Text variant="headline" size="2xl" color="main" weight="font-bold">
            More from the {collectionTitle}
          </Text>


        <Button as={Link} to="/merch" variant="outline">
          All merch
        </Button>
      </Stack>

      <Grid cols={{ base: 1, sm: 2, md: 3 }} gap={{ base: 4, sm: 6 }}>
        {displayProducts.map((item) => {
          const itemImg = item.images?.[0]?.src || item.imageUrl;
          return (
            <Box
              key={item.id}
              as={Link}
              to={`/gear/${item.gearSlug}`}
              state={{ from: 'merch' }}
              surface="default"
              border
              radius="lg"
              overflow="hidden"
              padding={4}
              className="border-line/20 hover:border-accent/50 bg-surface/30 hover:bg-surface/70 transition-all group shadow-xs hover:shadow-md"
            >
              <Stack gap={3}>
                <Box
                  position="relative"
                  width="full"
                  aspect="square"
                  radius="md"
                  overflow="hidden"
                  className="bg-surface-alt/40 border border-line/15"
                >
                  <Box
                    as="img"
                    src={resolveImageSrc(itemImg)}
                    alt={item.title}
                    width="full"
                    height="full"
                    padding={3}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.src = `${ASSET_PREFIX}/icon.svg`;
                    }}
                    className="object-contain object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </Box>

                <Stack gap={1}>
                  <Text
                    variant="body"
                    size="xs"
                    weight="font-bold"
                    color="main"
                    className="line-clamp-2 group-hover:text-accent transition-colors"
                  >
                    {item.title}
                  </Text>
                  <Text size="sm" color="dim">
                    ${item.price}
                  </Text>
                </Stack>
              </Stack>

            </Box>
          );
        })}
      </Grid>
    </Stack>
  );
}
