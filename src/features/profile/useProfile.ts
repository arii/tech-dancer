import firstComp from '@/assets/first_comp.jpg';
import glowBunny from '@/assets/glow_bunny.jpg';
import madJamAri from '@/assets/mad_jam_ari.jpg';
import monterey from '@/assets/monterey.jpg';
import wwwAri from '@/assets/www_ari.jpg';
import { SOCIAL_LINKS } from '@/config/constants';
import { ProfileData } from './types';

const PROFILE_DATA: ProfileData = {
  name: "Ariel Anders, PhD",
  role: "West Coast Swing dancer and roboticist based in San Francisco, writing about competitions, travel and web experiments.",
  sections: [
    {
      id: "dance-background",
      title: "My Dance Background",
      content: "I started in partner dance in 2019 with Lindy Hop and Fusion. After moving to San Francisco, I got back into social dancing at Lindy in the Park. A Mission City Swing series introduced me to West Coast Swing, and it clicked immediately. WCS became my main focus.",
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
      content: "I like bright outfits and theme nights, including light-up gear for late-night socials.",
      gallery: [
        {
          src: glowBunny,
          alt: "Ariel Anders wearing a creative LED light-up bunny costume at a dance event",
          caption: "Late Night Social • LED Bunny Ears"
        }
      ]
    },
    {
      id: "timing-musicality",
      title: "Musicality",
      content: "Musicality and connection matter to me as much as big movement.",
      gallery: [
        {
          src: madJamAri,
          alt: "Ariel Anders social dancing at the MADjam West Coast Swing convention",
          caption: "MADjam"
        }
      ]
    },
    {
      id: "why-built",
      title: "Why I Built This Site",
      content: "boomtick.blog is where I share the practical side of West Coast Swing: travel advice, scoring tools and event notes.",
      gallery: [
        {
          src: monterey,
          alt: "Ariel Anders on stage at a West Coast Swing event in Monterey, California",
          caption: "Monterey Swingfest • Monterey, CA"
        }
      ]
    },
    {
      id: "financial-strategies",
      title: "Travel",
      content: "I travel to dance conventions most months. Credit card rewards, airline perks and hotel points keep the trips affordable.",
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
