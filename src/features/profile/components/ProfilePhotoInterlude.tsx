import { Box, Text } from '@/layouts/Primitives';
import type { ProfileGalleryImage } from '../types';

interface ProfilePhotoInterludeProps {
  image?: ProfileGalleryImage;
}

const ProfilePhotoInterlude = ({ image }: ProfilePhotoInterludeProps) => {
  if (!image) return null;

  return (
    <Box as="figure" width="full" paddingY={{ base: 2, lg: 4 }}>
      <Box
        overflow="hidden"
        radius="2xl"
        border
        className="border-line/60 bg-surface shadow-xl"
      >
        <Box width="full" overflow="hidden" className="bg-surface-alt">
          <img
            src={image.src}
            alt={image.alt}
            className="block w-full h-auto"
            loading="lazy"
          />
        </Box>
        {image.caption && (
          <Box
            as="figcaption"
            paddingX={4}
            paddingY={3}
            border="t"
            className="bg-surface/90 border-line/40"
          >
            <Text variant="label" size="xs" className="text-text-dim">
              {image.caption}
            </Text>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ProfilePhotoInterlude;
