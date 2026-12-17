import { Stack } from '@/layouts/Primitives';
import { affiliateManager } from '@/lib/affiliateManager';
import { SpecsTable } from '@/components/layout/DetailElements';
import { MERCH_PRODUCTS } from '@/data/merch';
import { MerchSummaryCard } from './MerchSummaryCard';
import { WhereToBuy } from './WhereToBuy';

interface ResourceSidebarProps {
  slug?: string;
  affiliateIds?: string[];
  affiliateLink?: string;
  shopUrl?: string;
  provider?: string;
  specs?: Record<string, string>;
}

export function ResourceSidebar({ slug, affiliateIds, affiliateLink, shopUrl, provider, specs }: ResourceSidebarProps) {
  const affiliateLinks = (affiliateIds || [])
    .map(id => affiliateManager.getLink(id))
    .filter((link): link is NonNullable<typeof link> => !!link);

  // Look up matched merch product if this is a merch gear page
  const matchedMerch = MERCH_PRODUCTS.find(
    (p) => (slug && (p.gearSlug === slug || p.id === slug)) || (shopUrl && p.printfulUrl === shopUrl)
  );

  const effectiveShopUrl = shopUrl || matchedMerch?.printfulUrl;
  const hasWhereToBuy = affiliateLinks.length > 0 || !!affiliateLink || !!effectiveShopUrl;

  const combinedSpecs: Record<string, string> = {
    ...(matchedMerch?.price ? { Price: `$${matchedMerch.price} USD` } : {}),
    ...(matchedMerch?.color ? { Colors: matchedMerch.color.replace(/\//g, ', ') } : {}),
    ...(matchedMerch?.size ? { Sizes: matchedMerch.size.replace(/\//g, ', ') } : {}),
    ...(matchedMerch?.material ? { Material: matchedMerch.material } : {}),
    ...(matchedMerch ? { Fulfillment: 'Print-on-Demand (Printful)' } : {}),
    ...specs,
  };

  return (
    <Stack gap={8}>
      {/* Product Purchase & Summary Card for Merch items */}
      {matchedMerch && <MerchSummaryCard merch={matchedMerch} effectiveShopUrl={effectiveShopUrl} />}

      {/* Technical Specs Table */}
      {Object.keys(combinedSpecs).length > 0 && <SpecsTable specs={combinedSpecs} />}

      {/* Standard Where to Buy fallback for non-merch gear or Amazon links */}
      {hasWhereToBuy && !matchedMerch && (
        <WhereToBuy
          affiliateLinks={affiliateLinks}
          affiliateLink={affiliateLink}
          effectiveShopUrl={effectiveShopUrl}
          provider={provider}
        />
      )}
    </Stack>
  );
}
