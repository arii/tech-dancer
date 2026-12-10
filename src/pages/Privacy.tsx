import { useMemo } from 'react';
import { ShieldCheck, Database, Share2, Lock, Mail } from 'lucide-react';
import { PolicyContactText } from '@/components/legal/PolicyContactText';
import { PolicySection } from '@/components/legal/PolicySection';
import { Box, Stack, Grid, Text } from '@/layouts/Primitives';
import { SEO } from '@/components/SEO';
import { PageHeader } from '@/components/ui/PageHeader';
import { generateBreadcrumbSchema } from '@/utils/schema';
import { AdvertisingDisclosure } from '@/components/privacy/AdvertisingDisclosure';

export default function Privacy() {
  const breadcrumbs = useMemo(() => generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy" }
  ]), []);

  return (
    <Box paddingX={{ base: 4, md: 8 }} display="flex" justify="center" data-testid="privacy-policy-page">
      <SEO
        title="Privacy Policy"
        description="BoomTick Privacy Policy detailing data collection, authentication usage, non-sharing guarantees, security measures, and developer contact information."
        schema={breadcrumbs}
      />

      <Stack gap={12} width="full" maxWidth="screen-xl">
        <PageHeader
          label="COMPLIANCE & PRIVACY"
          title="Privacy Policy"
          description="At BoomTick (boomtick.blog), we are committed to respecting your privacy and protecting your personal data. Below is a comprehensive explanation of how we handle authentication details, data security, and communication."
        />

        <Grid cols={{ base: 1, md: 2 }} gap={6} width="full">
          {/* Information We Collect */}
          <PolicySection title="Information We Collect" icon={<Database className="w-5 h-5" />}>
            <Text variant="body" size="base" color="dim" leading="relaxed" className="text-pretty">
              When you interact with BoomTick or authenticate using Google OAuth, we collect limited personal information necessary to identify you and manage your session. This includes your full name, email address, and profile picture retrieved during the authentication process.
            </Text>
          </PolicySection>

          {/* How We Use Your Data */}
          <PolicySection title="How We Use Your Data" icon={<ShieldCheck className="w-5 h-5" />}>
            <Text variant="body" size="base" color="dim" leading="relaxed" className="text-pretty">
              Data retrieved during authentication is used solely for account authentication, verifying user identity, providing account access, and delivering digital operations, web design, and consultation booking services.
            </Text>
          </PolicySection>

          {/* Data Sharing & Transfer */}
          <PolicySection title="Authentication Data" icon={<Share2 className="w-5 h-5" />}>
            <Text variant="body" size="base" color="dim" leading="relaxed" className="text-pretty">
              We do not sell, trade, or rent your Google sign-in profile for advertising. Analytics, advertising, affiliate referrals, and merchandise orders are handled separately from your BoomTick sign-in.
            </Text>
          </PolicySection>

          {/* Security Measures */}
          <PolicySection title="Security Measures" icon={<Lock className="w-5 h-5" />}>
            <Text variant="body" size="base" color="dim" leading="relaxed" className="text-pretty">
              We implement industry-standard security practices, including encrypted connections (HTTPS), secure session tokens, and strict access controls to safeguard your personal information against unauthorized access, alteration, or disclosure.
            </Text>
          </PolicySection>
        </Grid>

        {/* Advertising (Google AdSense) */}
        <AdvertisingDisclosure />
        <PolicySection title="Analytics, Affiliate Links and Order Fulfillment" icon={<Database className="w-5 h-5" />} fullWidth>
          <Text>BoomTick uses Google Analytics to measure site usage and Google Tag Manager to manage site tags.</Text>
          <Text>When you follow an affiliate link, Amazon or Chase may use cookies or referral identifiers to attribute a qualifying purchase or signup. If you order merchandise, you check out with Printful, which processes your order and shipping information.</Text>
          <Text>Necessary cookies support site functions and remember your preferences. Analytics cookies measure site usage, while advertisement cookies support ad delivery and measurement. Use the cookie banner to manage optional categories.</Text>
        </PolicySection>

        <Box as="section" id="affiliate-disclosure" padding={{ base: 6, md: 8 }} radius="md" border surface="card">
          <Stack gap={4}>
            <Text as="h2" variant="headline" size="lg" weight="font-bold" tracking="tight">Affiliate Disclosure</Text>
            <Text>As an Amazon Associate, I earn from qualifying purchases.</Text>
            <Text>I may earn a referral bonus when you sign up through a Chase referral link.</Text>
            <Text>Printful fulfills BoomTick merchandise orders. BoomTick may also receive a referral reward when you use a Printful referral link.</Text>
          </Stack>
        </Box>

        {/* Developer Contact */}
        <PolicySection title="Developer &amp; Privacy Contact" icon={<Mail className="w-5 h-5" />} fullWidth>
          <PolicyContactText intro="If you have any questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact developer support directly at" />
        </PolicySection>
      </Stack>
    </Box>
  );
}
