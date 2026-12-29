import { ASSET_PREFIX } from '@/config/constants';

export interface PortfolioClient {
  id: string;
  name: string;
  industry: 'Creative Studio' | 'Clinical Practice';
  description: string;
  features: string[];
  siteUrl: string;
  imgSrc: string;
  altText: string;
}

export const portfolioClients: PortfolioClient[] = [
  {
    id: 'marcella-therapy',
    name: 'Marcella Therapy',
    industry: 'Clinical Practice',
    description: 'We engineered a calm, accessible digital presence for a San Francisco therapy practice with custom Cal.com booking integration, screening intake forms, and local SEO.',
    features: [
      'Integrated Cal.com 20-min consultation scheduler',
      'Confidential online intake questionnaire',
      'Warm editorial typography & responsive layout',
      'Local schema structured data for Google Search'
    ],
    siteUrl: 'https://marcella-therapy.pages.dev/',
    imgSrc: `${ASSET_PREFIX}/images/creators/marcella-therapy.jpg`,
    altText: 'Marcella Therapy Practice Website & Online Consultation Booking'
  },
  {
    id: 'hair-by-april',
    name: 'Hair by April',
    industry: 'Creative Studio',
    description: 'A mobile-first website for an independent San Francisco hair stylist that brings together services, pricing, appointment booking, and customer intake.',
    features: [
      'Mobile-optimized service catalog & pricing',
      'Zero-friction appointment scheduling',
      'Eliminated manual back-and-forth messaging',
      'Direct contact & automated intake workflows'
    ],
    siteUrl: 'https://hairbyapril.pages.dev/',
    imgSrc: `${ASSET_PREFIX}/images/creators/hair-by-april.jpg`,
    altText: 'Hair by April Live Website & Booking System'
  }
];
