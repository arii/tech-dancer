import { ShoppingBag, ExternalLink, CheckCircle2, Ruler } from 'lucide-react';
import type { Resource } from '@/lib/content';
import { MarkdownRenderer } from '@/components/ui/MarkdownRenderer';
import { VerdictCallout } from '@/components/layout/DetailElements';
import { Stack, Text, Box } from '@/layouts/Primitives';
import type { MerchProduct } from '@/data/merch';

export interface MerchProductInfoProps {
  post: Resource;
  matchedMerch?: MerchProduct;
  priceDisplay: string;
  effectiveShopUrl?: string;
}

/** Right-hand column of a merch page: title, price, CTA and overview. */
const MerchProductInfo = ({ post, matchedMerch, priceDisplay, effectiveShopUrl }: MerchProductInfoProps) => {
  return (
    <Stack gap={6} className="lg:sticky lg:top-24">
      {/* Header Category & Roles */}
      <Stack gap={2}>
        {(matchedMerch?.roles && matchedMerch.roles.length > 0) || (post.category && post.category !== 'Accessories' && post.category !== 'Apparel' && !post.title.includes(post.category)) ? (
          <Stack direction="row" align="center" gap={2} wrap>
            {matchedMerch?.roles && matchedMerch.roles.length > 0 && (
              <Stack direction="row" gap={1.5}>
                {matchedMerch.roles.map((r) => (
                  <Box
                    key={r}
                    paddingX={2.5}
                    paddingY={1}
                    radius="full"
                    className="bg-accent/15 border border-accent/40 text-accent font-sans text-xs font-semibold tracking-wide uppercase"
                  >
                    {r}
                  </Box>
                ))}
              </Stack>
            )}
            {post.category && post.category !== 'Accessories' && post.category !== 'Apparel' && !post.title.includes(post.category) && (
              <Text variant="mono" size="xs" color="dim" uppercase tracking="wider">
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
          <Text variant="mono" size="xs" color="dim">
            USD
          </Text>
        </Stack>

        <Box
          paddingX={2.5}
          paddingY={1}
          radius="md"
          className="bg-surface-alt/60 border border-line/20"
        >
          <Text variant="mono" size="micro" color="dim" weight="font-medium">
            Direct Printful Fulfillment
          </Text>
        </Box>
      </Stack>

      {/* Short Excerpt Summary */}
      <Text variant="body" size="base" color="dim" leading="relaxed">
        {matchedMerch?.description || post.excerpt}
      </Text>

      {/* Quick Attributes (Sizes) */}
      {matchedMerch?.size && (
        <Stack gap={1.5}>
          <Stack direction="row" align="center" gap={1.5}>
            <Ruler className="w-3.5 h-3.5 text-accent" />
            <Text variant="mono" size="xs" color="dim" weight="font-bold">
              Available Sizes
            </Text>
          </Stack>
          <Text variant="mono" size="sm" color="dim" leading="relaxed">
            {matchedMerch.size.split('/').map(s => s.trim()).join(', ')}
          </Text>
        </Stack>
      )}

      {/* Primary Direct Checkout CTA Button */}
      {effectiveShopUrl && (
        <Stack gap={2}>
          <Box
            as="a"
            href={effectiveShopUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            display="flex"
            align="center"
            justify="center"
            paddingY={{ base: 4, md: 3.5 }}
            paddingX={6}
            gap={2.5}
            radius="md"
            className="min-h-12 bg-accent text-bg hover:bg-accent-sky transition-all font-mono font-black text-sm text-center shadow-md hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ShoppingBag className="w-4 h-4 text-bg" />
            <span>Order on Printful Store</span>
            <ExternalLink className="w-4 h-4 text-bg opacity-80" />
          </Box>

          <Stack direction="row" align="center" gap={1.5} justify="center">
            <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
            <Text variant="mono" size="micro" color="dim">
              Custom printed on-demand • Global tracked delivery
            </Text>
          </Stack>
        </Stack>
      )}

      {/* Markdown Content Overview */}
      <Stack gap={4} paddingTop={6} className="border-t border-line/20">
        <Text variant="mono" size="xs" weight="font-bold" color="accent" uppercase tracking="wider">
          Design & Overview
        </Text>

        <Box className="prose-editorial">
          {post.verdict && <VerdictCallout verdict={post.verdict} />}
          <MarkdownRenderer content={post.content} />
        </Box>
      </Stack>
    </Stack>
  );
};

export default MerchProductInfo;
