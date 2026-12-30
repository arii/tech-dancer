import { useMemo } from 'react';
import { Box, Stack, Grid, Text, Button } from '@/layouts/Primitives';
import { SEO } from '@/components/SEO';
import { PageHeader } from '@/components/ui/PageHeader';
import { ProductCard, EDITORIAL_CLAMP } from '@/components/products/ProductCard';
import { getAllMerchProducts } from '@/lib/productCatalog';
import { generateMerchSchema, generateBreadcrumbSchema } from '@/utils/schema';
import { PRINTFUL_REFERRAL } from '@/config/constants';

export default function Merch() {
  const allProducts = getAllMerchProducts();

  // Group products into clear editorial sections
  const sections = useMemo(() => {
    const featuredIds = [
      'lead-follow-switch-love-neon',
      'war-eagle-oversized',
      'norcal-bestcal-golden-gate-pride'
    ];

    return [
      {
        id: 'featured',
        title: 'Featured Picks',
        description: '',
        products: featuredIds.map(id => allProducts.find(p => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p),
      },
      {
        id: 'slot-era',
        title: 'Slot Era Merchandise Collection',
        description: '',
        products: allProducts.filter(p => p.collections.includes('slot-era') && !featuredIds.includes(p.id)),
      },
      {
        id: 'lead-follow-switch',
        title: 'Lead, Follow, and Switch Dance Shirts',
        description: 'Shirts for leads, follows and switches.',
        products: allProducts.filter(p => p.collections.includes('lead-follow-switch') && !featuredIds.includes(p.id)),
      },
      {
        id: 'norcal-bestcal',
        title: 'NorCal BestCal Pride Apparel',
        description: 'Bay Area, Golden Gate and bear designs.',
        products: allProducts.filter(p => p.collections.includes('norcal-bestcal') && !featuredIds.includes(p.id)),
      },
      {
        id: 'rainbow-pride',
        title: 'Rainbow Pride Dance Apparel',
        description: '',
        products: allProducts.filter(p => p.collections.includes('rainbow-pride') && !featuredIds.includes(p.id)),
      }
    ];
  }, [allProducts]);

  const breadcrumbs = useMemo(() => generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Merch", path: "/merch" }
  ]), []);

  return (
    <Box display="flex" justify="center" width="full" minWidth={0} data-testid="merch-feed">
      <SEO
        title="West Coast Swing Dance Merch"
        description="Shop official BoomTick apparel for West Coast Swing dancers. Explore premium tees, crop hoodies, tanks, and accessories for leads, follows, and switch dancers."
        schema={breadcrumbs}
        jsonLd={generateMerchSchema(allProducts)}
      />

      <Stack gap={12} width="full" maxWidth="full" minWidth={0}>
        <PageHeader
          title="West Coast Swing Dance Merch"
          description="Tees, tanks, hoodies and accessories for West Coast Swing dancers. Orders go through the BoomTick Printful storefront, and Printful handles checkout, shipping and fulfillment."
          ctaMarginTop={{ base: 8, sm: 10 }}
          cta={
            <Stack direction={{ base: 'col', sm: 'row' }} gap={{ base: 5, sm: 4 }} align={{ base: 'stretch', sm: 'center' }}>
              <Button as="a" href="https://boomtick.printful.me/" target="_blank" rel="sponsored nofollow noopener" variant="primary" width={{ base: 'full', sm: 'auto' }}>
                Shop Printful store
              </Button>
              <Button as="a" href={PRINTFUL_REFERRAL.URL} target="_blank" rel="sponsored nofollow noopener" variant="outline" width={{ base: 'full', sm: 'auto' }}>
                Claim $5 discount
              </Button>
              <Text size="sm" color="dim" className="max-w-md text-left">
                The discount button opens Printful’s referral page. Review the offer terms shown there before checkout.
              </Text>
            </Stack>
          }
        />

        {/* Product Sections */}
        <Stack gap={16}>
          {sections.map((section) => (
            <Stack key={section.id} gap={8}>
              <Stack gap={3}>
                <Text as="h2" variant="headline" size="2xl" weight="font-bold" tracking="tight">
                  {section.title}
                </Text>
                {section.description && (
                  <Text variant="body" color="dim">
                    {section.description}
                  </Text>
                )}
              </Stack>
              {section.id === 'featured' ? (
                <Grid cols={{ base: 1, sm: 2, xl: 3 }} gap={{ base: 4, sm: 6 }} width="full" minWidth={0} align="stretch">
                  <ProductCard
                    item={section.products[0]}
                    isFeatured
                    span={{ base: 1, sm: 2, lg: 1 }}
                  />
                  {section.products.slice(1, 3).map((product) => (
                    <ProductCard
                      key={`${section.id}-${product.id}`}
                      item={product}
                      span={{ base: 1, sm: 1, lg: 1 }}
                      clampTitle={EDITORIAL_CLAMP}
                      clampDescription={EDITORIAL_CLAMP}
                    />
                  ))}
                </Grid>
              ) : (
                <Grid cols={{ base: 1, md: 2, xl: 3 }} gap={{ base: 4, sm: 6 }} width="full" minWidth={0} align="stretch">
                  {section.products.map((product) => (
                    <ProductCard
                      key={`${section.id}-${product.id}`}
                      item={product}
                    />
                  ))}
                </Grid>
              )}
            </Stack>
          ))}
        </Stack>

        {/* Return Policy & Printful Fulfillment Info */}
        <Box id="return-policy" padding={{ base: 6, md: 8 }} radius="md" border surface="card" width="full" scrollMarginTop={24}>
          <Box id="returnpolicy" scrollMarginTop={24} />
          <Stack gap={4}>
            <Text as="h2" variant="headline" size="xl" weight="font-bold" tracking="tight">
              Shipping and returns
            </Text>

            <Text variant="body" size="base" color="dim" leading="relaxed" className="text-pretty">
              Each item is made to order and shipped by Printful. Production takes 2–7 business days and US ground shipping takes 4–8 business days, so expect 6–15 business days in total. Printful calculates shipping at checkout from the item, weight and destination.
            </Text>

            <Text variant="body" size="base" color="dim" leading="relaxed" className="text-pretty">
              If your item arrives misprinted, damaged, defective or wrong, email{' '}
              <Box as="a" href="mailto:ari@boomtick.blog" className="text-brand-cyan hover:underline font-semibold">
                ari@boomtick.blog
              </Box>{' '}
              within 30 days of delivery with photos, and I will send a free replacement or a refund.
            </Text>
          </Stack>
        </Box>

      </Stack>
    </Box>
  );
}
