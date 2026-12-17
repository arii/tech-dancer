import { Sparkles, HeartPulse } from 'lucide-react';
import { ASSET_PREFIX } from '@/config/constants';

export interface PortfolioClient {
  id: string;
  name: string;
  category: string;
  industry: 'Creative Studio' | 'Clinical Practice';
  icon: typeof Sparkles;
  headline: string;
  description: string;
  flowSteps: string[];
  features: string[];
  siteUrl: string;
  imgSrc: string;
  altText: string;
}

export const portfolioClients: PortfolioClient[] = [
  {
    id: 'marcella-therapy',
    name: 'Marcella Therapy',
    category: 'Mental Health & Psychotherapy',
    industry: 'Clinical Practice',
    icon: HeartPulse,
    headline: 'High-trust clinical web platform & Cal.com booking sync',
    description: 'We engineered a calm, accessible digital presence for a San Francisco therapy practice with custom Cal.com booking integration, screening intake forms, and local SEO.',
    flowSteps: [
      'Discover Practice',
      'Explore Specialties',
      'Select Consultation Slot',
      'Submit Screening Intake',
      'Automated Calendar Confirmation'
    ],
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
    category: 'Beauty & Solo Creative Studio',
    industry: 'Creative Studio',
    icon: Sparkles,
    headline: 'Mobile-first storefront & direct appointment booking',
    description: 'A mobile-first website for an independent San Francisco hair stylist that brings together services, pricing, appointment booking, and customer intake.',
    flowSteps: [
      'Find Business',
      'Explore Services',
      'Choose Available Time',
      'Submit Information',
      'Instant Confirmation'
    ],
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
