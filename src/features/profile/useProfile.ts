import firstComp from '@/assets/first_comp.jpg';
import glowBunny from '@/assets/glow_bunny.jpg';
import madJamAri from '@/assets/mad_jam_ari.jpg';
import monterey from '@/assets/monterey.jpg';
import wwwAri from '@/assets/www_ari.jpg';
import { SOCIAL_LINKS } from '@/config/constants';
import { ProfileData } from './types';

const PROFILE_DATA: ProfileData = {
  name: "Ariel Anders, PhD",
  role: "San Francisco-based West Coast Swing dancer and MIT PhD roboticist writing about competitions, dance travel, and practical event guides.",
  sections: [
    {
      id: "dance-background",
      title: "My Dance Background",
      content: "I started partner dancing in 2019 with Lindy Hop and Fusion. After moving to San Francisco, I got back into social dancing at Lindy in the Park until a Mission City Swing series hooked me on West Coast Swing.",
      gallery: [
        {
          src: firstComp,
          alt: "Ariel Anders performing a West Coast Swing extension during a competition",
          caption: "First WCS Competition • Los Angeles, CA"
        }
      ]
    },
    {
      id: "style-expression",
      title: "Outfits and theme nights",
      content: "I go all in on bright outfits, theme nights, UV glitter, and light-up gear for late-night socials (plus silicone ear grips so my glasses stay put).",
      gallery: [
        {
          src: glowBunny,
          alt: "Ariel Anders wearing a creative LED light-up bunny costume at a dance event",
          caption: "Late Night Social • LED Bunny Ears"
        }
      ]
    },
    {
      id: "why-built",
      title: "Why I Built This Site",
      content: "boomtick.blog is the practical side of West Coast Swing I kept wishing existed: event survival guides, packing and hotel-sharing tips, plain-language WSDC points explainers, and WCS Navigator for turning an event schedule into a personal calendar.",
      gallery: [
        {
          src: monterey,
          alt: "Ariel Anders on stage at a West Coast Swing event in Monterey, California",
          caption: "Monterey Swingfest • Monterey, CA"
        }
      ]
    },
    {
      id: "madjam-photo",
      gallery: [
        {
          src: madJamAri,
          alt: "Ariel Anders dancing with a partner during a MADjam 2024 West Coast Swing showcase",
          caption: "MADjam 2024 • West Coast Swing"
        }
      ]
    },
    {
      id: "financial-strategies",
      title: "Travel",
      content: "I go to dance conventions most months, from Monterey Swingfest and Capital Swing to Swingtacular and Boogie by the Bay, using credit card rewards, airline perks, and hotel points to keep the trips affordable.",
      gallery: [
        {
          src: wwwAri,
          alt: "Ariel Anders demonstrating athletic connection in a high-energy social dance session",
          caption: "Weekend social"
        }
      ]
    },
    {
      id: "connect",
      links: [
        { label: 'Instagram', url: SOCIAL_LINKS.INSTAGRAM },
        { label: 'LinkedIn', url: SOCIAL_LINKS.LINKEDIN },
        { label: 'GitHub', url: SOCIAL_LINKS.GITHUB }
      ]
    }
  ],
  details: [
    { label: "Location", value: "San Francisco, CA" },
    { label: "Portfolio", value: "arii.github.io", url: "https://arii.github.io" },
    { label: "Resume", value: "View Resume", url: "https://boomtick.blog/ariel-anders-resume.pdf" }
  ]
};

export function useProfile(): { bio: ProfileData } {
  return { bio: PROFILE_DATA };
}
