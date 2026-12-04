
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';

interface PromoStripProps {
  imageSrc: string;
  imageAlt?: string;
  title: string;       // e.g. "Shop NorCal pride merch"
  subtitle: string;    // e.g. "Tees, hoodies, and tanks for the dance floor"
  ctaLabel: string;    // e.g. "Shop now"
  href: string;        // "/merch"
}

export function PromoStrip({
  imageSrc,
  imageAlt,
  title,
  subtitle,
  ctaLabel,
  href,
}: PromoStripProps) {
  const fullImageSrc = imageSrc;
  const resolvedHref = href;
  // Hide the image container if the image fails to load, to avoid a broken icon.
  const [imageFailed, setImageFailed] = useState(false);
  const handleImageError = () => setImageFailed(true);

  return (
    <Box
      as={NavLink}
      to={resolvedHref}
      position="relative"
      width="full"
      padding={{ base: 3, sm: 4 }}
      radius="md"
      border
      borderColor="line"
      surface="surface"
      display="block"
      className="group transition-all hover:bg-white/5"
    >
      <Stack direction="row" align="center" gap={{ base: 3, sm: 4 }}>
        {!imageFailed && (
          <Box
            width={{ base: 10, sm: 12 }}
            height={{ base: 10, sm: 12 }}
            radius="md"
            overflow="hidden"
            className="shrink-0 bg-white/10"
          >
            <img
              loading="lazy"
              decoding="async"
              width={48}
              height={48}
              src={fullImageSrc.includes('norcal-bestcal-front') ? fullImageSrc.replace('norcal-bestcal-front.webp', 'norcal-bestcal-front-400w.webp') : fullImageSrc}
              alt={imageAlt || title}
              className="w-full h-full object-cover"
              onError={handleImageError}
            />
          </Box>
        )}

        <Stack gap={0} flex className="min-w-0">
          <Text weight="font-bold" size={{ base: 'sm', sm: 'base' }} className="leading-tight">{title}</Text>
          <Text size={{ base: 'tiny', sm: 'sm' }} color="text-dim" className="leading-snug line-clamp-2">{subtitle}</Text>
        </Stack>

        <Stack
          direction="row"
          align="center"
          gap={1.5}
          className="shrink-0"
        >
          <Text
            variant="mono"
            size={{ base: 'micro', sm: 'tiny' }}
            weight="font-bold"
            color="accent"
            className="group-hover:underline underline-offset-4 uppercase transition-all"
          >
            {ctaLabel}
          </Text>
          <Icon icon={ArrowRight} size="xs" className="sm:w-4 sm:h-4" color="accent" />
        </Stack>
      </Stack>
    </Box>
  );
}
