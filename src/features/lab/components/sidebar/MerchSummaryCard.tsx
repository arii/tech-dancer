import { ExternalLink, ShoppingBag, Palette, Ruler, CheckCircle2 } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import type { MerchProduct } from '@/data/merch';

interface MerchSummaryCardProps {
  merch: MerchProduct;
  effectiveShopUrl?: string;
}

export function MerchSummaryCard({ merch: matchedMerch, effectiveShopUrl }: MerchSummaryCardProps) {
  return (
    <Box
      surface="default"
      border
      padding={5}
      radius="lg"
      className="border-accent/40 bg-accent/5 shadow-sm"
    >
      <Stack gap={4}>
        <Stack direction="row" justify="between" align="baseline">
          <Text variant="label" size="xs" weight="font-bold" color="accent">
            Official Merch
          </Text>
          <Text variant="display" size="2xl" weight="font-black" color="main">
            ${matchedMerch.price}
          </Text>
        </Stack>

        <Text variant="body" size="sm" color="dim" leading="relaxed">
          {matchedMerch.description}
        </Text>

        {/* Colors */}
        <Stack gap={1.5}>
          <Stack direction="row" align="center" gap={1.5}>
            <Palette className="w-3.5 h-3.5 text-accent" />
            <Text variant="label" size="xs" color="dim" weight="font-bold">Available Colors</Text>
          </Stack>
          <Stack direction="row" wrap gap={1.5}>
            {matchedMerch.color.split('/').map((c) => (
              <Text key={c} size="xs" color="dim">{c.trim()}</Text>
            ))}
          </Stack>
        </Stack>

        {/* Sizes */}
        <Stack gap={1.5}>
          <Stack direction="row" align="center" gap={1.5}>
            <Ruler className="w-3.5 h-3.5 text-accent" />
            <Text variant="label" size="xs" color="dim" weight="font-bold">Available Sizes</Text>
          </Stack>
          <Stack direction="row" wrap gap={1.5}>
            {matchedMerch.size.split('/').map((s) => (
              <Box
                key={s}
                paddingX={2}
                paddingY={0.5}
                surface="alt"
                border
                radius="sm"
                className="border-line/20"
              >
                <Text variant="label" size="micro" weight="font-bold" color="dim">{s.trim()}</Text>
              </Box>
            ))}
          </Stack>
        </Stack>

        {/* Direct Purchase Button */}
        {effectiveShopUrl && (
          <Box
            as="a"
            href={effectiveShopUrl}
            target="_blank"
            rel="sponsored nofollow noopener"
            display="flex"
            align="center"
            justify="center"
            paddingY={3}
            paddingX={4}
            gap={2}
            marginTop={2}
            radius="md"
            className="bg-accent text-bg hover:bg-accent-sky transition-all font-bold text-center group shadow-sm"
          >
            <ShoppingBag className="w-4 h-4 text-bg transition-transform group-hover:scale-110" />
            <Text variant="label" size="xs" weight="font-black" color="inherit">
              Order on Printful Store
            </Text>
            <ExternalLink className="w-3.5 h-3.5 text-bg opacity-80" />
          </Box>
        )}

        <Stack direction="row" align="center" gap={1.5} justify="center" opacityVariant="subtle">
          <CheckCircle2 className="w-3 h-3 text-accent" />
          <Text variant="label" size="micro" color="dim">Direct fulfillment & global shipping</Text>
        </Stack>
      </Stack>
    </Box>
  );
}
