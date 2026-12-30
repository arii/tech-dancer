import { Button, Stack, Text, Grid } from '@/layouts/Primitives';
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
          <Button as="a" href={effectiveShopUrl} target="_blank" rel="sponsored nofollow noopener" variant="primary" fullWidth>
            {provider === 'printful' || effectiveShopUrl.includes('printful') ? 'View on Store' : 'Buy Now'}
          </Button>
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
            <Button key={link.id} as="a" href={link.url} target="_blank" rel={affiliateRel(link.url)} variant="primary" fullWidth>
              {buttonText}
            </Button>
          );
        })}
        {affiliateLink && !affiliateLinks.some((link) => link.url === affiliateLink) && (
          <Button as="a" href={affiliateLink} target="_blank" rel={affiliateRel(affiliateLink)} variant="primary" fullWidth>
            Check Price on Amazon
          </Button>
        )}
      </Grid>
    </Stack>
  );
}
