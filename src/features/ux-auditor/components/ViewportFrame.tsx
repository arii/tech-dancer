import { useState } from 'react';
import { Image as ImageIcon, RefreshCw } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';

export interface ViewportFrameProps {
  imageSrc?: string;
  width: number;
  height: number;
  vpName: string;
}

const ViewportFrame = ({ imageSrc, width, height, vpName }: ViewportFrameProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  return (
    <Box
      width="full"
      height="full"
      display="flex"
      align="center"
      justify="center"
      overflow="hidden"
      position="relative"
      surface="default"
      radius="xl"
      shadow="2xl"
      border={true}
      padding={2}
    >
      {isLoading && !hasError && imageSrc && (
        <Box position="absolute" inset={true} display="flex" align="center" justify="center" zIndex="docked" surface="muted" role="status" aria-live="polite" aria-busy="true">
          <Stack align="center" gap={3}>
            <Icon icon={RefreshCw} size="md" className="animate-spin text-accent" />
            <Text variant="sans" size="xs" color="muted" weight="font-bold" uppercase tracking="wider">Loading Snapshot...</Text>
          </Stack>
        </Box>
      )}
      {imageSrc && !hasError ? (
        <Box display="flex" align="center" justify="center" width="full" height="full" overflow="auto">
          <img
            src={imageSrc}
            alt={`${vpName} snapshot preview (${width}x${height})`}
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setHasError(true);
            }}
            className="max-w-full max-h-full object-contain rounded-md shadow"
          />
        </Box>
      ) : (
        <Stack align="center" justify="center" color="muted" className="text-center" padding={6}>
          <Icon icon={ImageIcon} size="2xl" color="muted" />
          <Text variant="sans" size="xs" weight="font-bold" uppercase tracking="wider">
            {hasError ? 'Snapshot Error' : 'No Snapshot Available'}
          </Text>
        </Stack>
      )}
    </Box>
  );
};

export default ViewportFrame;
