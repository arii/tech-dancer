import { Share2 } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { ReactNode } from 'react';
import { journalVariants } from '@/lib/variants';

interface EditorialHeaderProps {
  date?: string;
  title: string;
  dek?: string;
  author?: string;
  onShare?: () => void;
  isShared?: boolean;
  hero?: ReactNode;
}

export function EditorialHeader({
  date,
  title,
  dek,
  author,
  onShare,
  isShared,
  hero,
}: EditorialHeaderProps) {
  return (
    <Stack gap={4}>
      <Stack gap={3}>
        <Text
          as="h1"
          variant="h1"
          weight="font-black"
          leading="tight"
          tracking="tight"
          className="break-words font-fluid-h1"
        >
          {title}
        </Text>

        {dek && (
          <Text variant="body" size={{ base: "xl", md: "2xl" }} color="dim" leading="relaxed" opacityVariant="solid" className="text-pretty font-medium">
            {dek}
          </Text>
        )}
      </Stack>

      {author && (
        <Stack direction="row" align="center" gap={4} wrap="wrap">
          <Text size="sm" color="dim">By {author}{date ? `, ${date}` : ''}</Text>
          {onShare && (
            <Stack
              as="button"
              direction="row"
              align="center"
              gap={1.5}
              minHeight={8}
              onClick={onShare}
              className={journalVariants.shareAction()}
              aria-label={isShared ? "URL copied to clipboard" : "Share article"}
            >
              <Share2 className="w-3.5 h-3.5" />
              <Text size="sm" color={isShared ? "accent" : "inherit"}>
                {isShared ? "Copied" : "Share"}
              </Text>
            </Stack>
          )}
        </Stack>
      )}

      {hero && (
        <Box width="full">
          {hero}
        </Box>
      )}
    </Stack>
  );
}
