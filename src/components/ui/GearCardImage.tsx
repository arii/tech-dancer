import { Box } from '@/layouts/Primitives';
import { NavLink } from 'react-router-dom';
import { CategoryPlaceholder } from './CategoryPlaceholder';

const CARD_STYLES = {
  image: "w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105",
  illustration: "w-full h-full object-contain object-center p-4 transition-transform duration-500 group-hover:scale-105",
  verdict: "tracking-normal opacity-90"
};

interface GearCardImageProps {
  isExternal: boolean;
  resolvedHref: string;
  image?: string;
  alt: string;
  title: string;
  category: string;
}

export function GearCardImage({ isExternal, resolvedHref, image, alt, title, category }: GearCardImageProps) {
  const isIllustration = image?.includes('/sketches/') || image?.endsWith('.svg');
  const inner = (
    <>
      {image ? (
        <img src={image} alt={alt} width={640} height={360} loading="lazy" decoding="async" className={isIllustration ? CARD_STYLES.illustration : CARD_STYLES.image} />
      ) : (
        <CategoryPlaceholder category={category} />
      )}
      {/* Dark overlay */}
      <Box
        position="absolute"
        inset
        className="bg-black/15 pointer-events-none"
        aria-hidden="true"
      />
    </>
  );

  if (isExternal) {
    return (
      <Box
        as="a"
        href={resolvedHref}
        target="_blank"
        rel="sponsored nofollow noopener"
        aria-label={`View ${title} on Amazon`}
        position="relative"
        aspect="video"
        overflow="hidden"
        radius="md"
        className="bg-surface-alt/20 block outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {inner}
      </Box>
    );
  }

  return (
    <Box
      as={NavLink}
      to={resolvedHref}
      position="relative"
      aspect="video"
      overflow="hidden"
      radius="md"
      className="bg-surface-alt/20 block outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {inner}
    </Box>
  );
}
