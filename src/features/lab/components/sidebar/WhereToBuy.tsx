import { ExternalLink } from 'lucide-react';
import { Box, Stack, Text, Grid } from '@/layouts/Primitives';
import { affiliateManager } from '@/lib/affiliateManager';
import { affiliateRel } from '@/lib/affiliateLinks';
import { AffiliateDisclosure } from '@/components/ui/AffiliateDisclosure';

type AffiliateLink = NonNullable<ReturnType<typeof affiliateManager.getLink>>;

interface WhereToBuyProps {
  affiliateLinks: AffiliateLink[];
  affiliateLink?: string;
  effectiveShopUrl?: string;
  provider?: string;
}

export function WhereToBuy({ affiliateLinks, affiliateLink, effectiveShopUrl, provider }: WhereToBuyProps) {
  return (
    <Stack gap={4}>
      <Text variant="label" size="xs" weight="font-bold" color="dim" className="border-b border-line" paddingBottom={2}>
        Where to Buy
      </Text>
      <AffiliateDisclosure compact />
      <Grid cols={1} gap={3}>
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
            radius="md"
            className="bg-accent text-bg hover:bg-accent-sky transition-all font-bold text-center group shadow-sm"
          >
            <Text variant="label" size="xs" weight="font-black" color="inherit">
              {provider === 'printful' || effectiveShopUrl.includes('printful') ? 'View on Store' : 'Buy Now'}
            </Text>
            <ExternalLink className="w-3.5 h-3.5 text-bg opacity-80" />
          </Box>
        )}
        {affiliateLinks.map(link => {
          const isAmazon = (() => {
            try {
              const host = new URL(link.url).hostname.toLowerCase();
              return host === 'amazon.com' || host.endsWith('.amazon.com') || host === 'amzn.to' || host.endsWith('.amzn.to');
            } catch {
              return false;
            }
          })();
          // Fixed action copy only: link.name is an inventory name, not an
          // action, and must never leak into a purchase button.
          const buttonText = isAmazon ? 'Check Price on Amazon' : 'View on Store';
          return (
            <Box
              key={link.id}
              as="a"
              href={link.url}
              target="_blank"
              rel={affiliateRel(link.url)}
              display="flex"
              align="center"
              justify="center"
              paddingY={3}
              paddingX={4}
              gap={2}
              radius="md"
              className="bg-accent text-bg hover:bg-accent-sky transition-all font-bold text-center group shadow-sm"
            >
              <Text variant="label" size="xs" weight="font-black" color="inherit">
                {buttonText}
              </Text>
              <ExternalLink className="w-3.5 h-3.5 text-bg opacity-80" />
            </Box>
          );
        })}
        {affiliateLink && !affiliateLinks.some((link) => link.url === affiliateLink) && (
          <Box
            as="a"
            href={affiliateLink}
            target="_blank"
            rel={affiliateRel(affiliateLink)}
            display="flex"
            align="center"
            justify="center"
            paddingY={3}
            paddingX={4}
            gap={2}
            radius="md"
            className="bg-accent text-bg hover:bg-accent-sky transition-all font-bold text-center group shadow-sm"
          >
            <Text variant="label" size="xs" weight="font-black" color="inherit">
              Check Price on Amazon
            </Text>
            <ExternalLink className="w-3.5 h-3.5 text-bg opacity-80" />
          </Box>
        )}
      </Grid>
    </Stack>
  );
}
