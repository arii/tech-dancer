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
    description: 'A website for a San Francisco therapy practice with Cal.com booking, screening intake forms and local SEO.',
    features: [
      'Cal.com 20-minute consultation scheduler',
      'Confidential online intake questionnaire',
      'Responsive layout',
      'Structured data for Google Search'
    ],
    siteUrl: 'https://marcella-therapy.pages.dev/',
    imgSrc: `${ASSET_PREFIX}/images/creators/marcella-therapy.jpg`,
    altText: 'Marcella Therapy Practice Website & Online Consultation Booking'
  },
  {
    id: 'hair-by-april',
    name: 'Hair by April',
    industry: 'Creative Studio',
    description: 'A mobile-first website for an independent San Francisco hair stylist with services, pricing, appointment booking and customer intake.',
    features: [
      'Service catalog and pricing',
      'Online appointment scheduling',
      'Booking without back-and-forth messages',
      'Contact and intake forms'
    ],
    siteUrl: 'https://hairbyapril.pages.dev/',
    imgSrc: `${ASSET_PREFIX}/images/creators/hair-by-april.jpg`,
    altText: 'Hair by April Live Website & Booking System'
  }
];
