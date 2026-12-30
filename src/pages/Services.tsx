import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { BookingModal } from '@/features/services/BookingModal';
import { ClientSpotlight } from '@/features/services/ClientSpotlight';
import { ModularPackages } from '@/features/services/Packages';
import { PageHeader } from '@/components/ui/PageHeader';
import { Box, Stack, Button } from '@/layouts/Primitives';
import { CONSULTING_SERVICE_SCHEMA, FOUNDER_PERSON_SCHEMA } from '@/config/constants';

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://boomtick.blog/services/#webpage",
      "url": "https://boomtick.blog/services",
      "name": "Ariel Anders Consulting: Digital business systems for independent creatives",
      "description": "High-performance websites, automated booking & intake workflows, local SEO, custom AI applications, and cloud architecture for service businesses, private practices, and independent creators.",
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://boomtick.blog"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://boomtick.blog/services"
          }
        ]
      },
      "mainEntity": {
        "@id": "https://boomtick.blog/#consulting"
      },
      "workExample": [
        {
          "@type": "WebSite",
          "name": "Marcella Therapy",
          "url": "https://marcella-therapy.pages.dev/",
          "description": "Private psychotherapy practice platform with Cal.com integration and screening intake."
        },
        {
          "@type": "WebSite",
          "name": "Hair by April",
          "url": "https://hairbyapril.pages.dev/",
          "description": "Mobile-first booking and service showcase for an independent salon creative."
        }
      ]
    },
    CONSULTING_SERVICE_SCHEMA,
    FOUNDER_PERSON_SCHEMA
  ]
};

const Services = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <Box width="full" minWidth={0}>
      <SEO
        title="Ariel Anders Consulting"
        description="High-performance websites, automated booking & intake workflows, local SEO, custom AI applications, and cloud architecture for service businesses, private practices, and independent creators."
        schema={serviceSchema}
      />

      <Box marginBottom={12}>
        <PageHeader
          title="Ariel Anders Consulting: Digital business systems for independent creatives"
          description="I build and look after websites for independent businesses: web design, client booking and intake, local SEO, custom AI tools and cloud hosting. Request a consultation by email for a custom project, or book a discovery call to choose a time."
          align="center"
          cta={
            <Stack direction={{ base: 'col', sm: 'row' }} gap={3} justify="center" align="center" width="full">
              <Button as="a" href="mailto:ari@boomtick.blog" variant="primary" size="lg">
                Request a consultation
              </Button>
              <Button type="button" onClick={() => setIsBookingModalOpen(true)} variant="outline" size="lg">
                <Stack direction="row" align="center" justify="center" gap={2}>
                  <Calendar size={18} aria-hidden="true" />
                  <span>Book a discovery call</span>
                </Stack>
              </Button>
            </Stack>
          }
        />
      </Box>

      <Stack gap={12} width="full" minWidth={0}>
        {/* 2. Platform Foundation & Connected Capabilities */}
        <Box>
          <ModularPackages />
        </Box>

        {/* 3. Real Client Proof: Dual Portfolio Showcase (Marcella Therapy & Hair by April) */}
        <Box>
          <ClientSpotlight />
        </Box>
      </Stack>

      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </Box>
  );
};

export default Services;
