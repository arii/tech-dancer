import { SEO } from '@/components/SEO';
import { PageHeader } from '@/components/ui/PageHeader';
import { Stack, Text } from '@/layouts/Primitives';

export default function AffiliateDisclosurePage() {
  return (
    <Stack gap={6}>
      <SEO title="Affiliate Disclosure" description="BoomTick’s Amazon and Chase affiliate relationships and Printful merchandise fulfillment." />
      <PageHeader title="Affiliate Disclosure" />
      <Text>As an Amazon Associate, I earn from qualifying purchases.</Text>
      <Text>I may earn a referral bonus when you sign up through a Chase referral link.</Text>
      <Text>Printful fulfills BoomTick merchandise orders.</Text>
    </Stack>
  );
}
