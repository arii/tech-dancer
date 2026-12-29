import { useState } from 'react';
import { Box, Stack } from '@/layouts/Primitives';
import { ASSET_PREFIX } from '@/config/constants';

export interface MerchGalleryImage {
  src: string;
  side: 'front' | 'back' | 'detail' | string;
  alt: string;
}

export interface MerchImageGalleryProps {
  title: string;
  images?: MerchGalleryImage[];
  fallbackImage?: string;
  fallbackImageBack?: string;
}

function resolveImageSrc(src: string) {
  if (!src) return `${ASSET_PREFIX}/icon.svg`;
  if (src.startsWith('http')) return src;
  if (src.startsWith('/')) return `${ASSET_PREFIX}${src}`;
  return `${ASSET_PREFIX}/${src}`;
}

export function MerchImageGallery({
  title,
  images = [],
  fallbackImage,
  fallbackImageBack,
}: MerchImageGalleryProps) {
  const normalizedImages: MerchGalleryImage[] = (() => {
    if (images && images.length > 0) return images;
    const list: MerchGalleryImage[] = [];
    if (fallbackImage) {
      list.push({ src: fallbackImage, side: 'front', alt: `${title} - Front View` });
    }
    if (fallbackImageBack) {
      list.push({ src: fallbackImageBack, side: 'back', alt: `${title} - Back View` });
    }
    return list;
  })();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const activeImage = normalizedImages[activeIndex] || {
    src: fallbackImage || `${ASSET_PREFIX}/icon.svg`,
    side: 'front',
    alt: title,
  };

  const getSideLabel = (side: string) => {
    switch (side.toLowerCase()) {
      case 'front':
        return 'Front View';
      case 'back':
        return 'Back View';
      case 'detail':
        return 'Detail View';
      default:
        return side.charAt(0).toUpperCase() + side.slice(1);
    }
  };

  return (
    <Stack gap={4} width="full">
      {/* Primary Display View */}
      <Box
        position="relative"
        display="flex"
        align="center"
        justify="center"
        width="full"
        aspect="square"
        radius="lg"
        overflow="hidden"
        className="bg-surface-alt/40 border border-line/30 group shadow-md"
      >
        {/* Active Product Image */}
        <Box
          as="img"
          src={resolveImageSrc(activeImage.src)}
          alt={activeImage.alt}
          width="full"
          height="full"
          padding={{ base: 4, sm: 6, md: 8 }}
          loading="eager"
          decoding="async"
          onError={(e) => {
            e.currentTarget.src = `${ASSET_PREFIX}/icon.svg`;
          }}
          className={`object-contain object-center transition-transform duration-300 ${
            isZoomed ? 'scale-125 cursor-zoom-out' : 'group-hover:scale-105 cursor-zoom-in'
          }`}
          onClick={() => setIsZoomed((prev) => !prev)}
        />
      </Box>

      {normalizedImages.length > 1 && (
          <Stack direction="row" gap={3}>
            {normalizedImages.map((img, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Box
                  key={`thumb-${img.side}-${idx}`}
                  as="button"
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  width={16}
                  height={16}
                  padding={1}
                  radius="md"
                  overflow="hidden"
                  position="relative"
                  className={`border-2 transition-all bg-surface-alt/30 cursor-pointer min-h-12 min-w-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive ? 'border-accent ring-1 ring-accent scale-105' : 'border-line/20 opacity-70 hover:opacity-100 hover:border-line/50'
                  }`}
                  aria-pressed={isActive}
                  aria-label={`Select ${getSideLabel(img.side)}`}
                >
                  <Box
                    as="img"
                    src={resolveImageSrc(img.src)}
                    alt={img.alt}
                    width="full"
                    height="full"
                    className="object-contain object-center"
                  />
                </Box>
              );
            })}
          </Stack>
      )}
    </Stack>
  );
}
