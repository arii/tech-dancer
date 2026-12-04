import { SEO } from '@/components/SEO';
import { BASE_URL } from '@/config/constants';
import { AUTHOR_ARIEL_ANDERS, PUBLISHER_BOOMTICK, generateBreadcrumbSchema } from '@/utils/schema';

const navigatorSchema = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "WCS Navigator",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "All",
    "description": "Google Search-style AI agent for West Coast Swing conventions. Pre-scans multi-room schedules, computes backward flight buffer math, and streams calendar files.",
    "url": `${BASE_URL}/wcs-navigator`,
    "author": AUTHOR_ARIEL_ANDERS,
    "publisher": PUBLISHER_BOOMTICK
  },
  generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "WCS Navigator", path: "/wcs-navigator" }
  ])
];

const NavigatorSeo = () => (
  <SEO
    title="WCS Navigator — AI Dance Convention Itinerary & Calendar Optimizer"
    description="Google Search-style AI agent for West Coast Swing conventions. Pre-scans multi-room schedules, computes backward flight buffer math, and streams calendar files."
    keywords="West Coast Swing, WCS Navigator, AI dance optimizer, California 2026 WCS events, flight buffer engine, schedule parser"
    schema={navigatorSchema}
    noindex
  />
);

export default NavigatorSeo;
