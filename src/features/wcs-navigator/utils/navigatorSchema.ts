import { BASE_URL } from '@/config/constants';
import { AUTHOR_ARIEL_ANDERS, PUBLISHER_BOOMTICK, generateBreadcrumbSchema } from '@/utils/schema';

export const navigatorSchema = [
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
