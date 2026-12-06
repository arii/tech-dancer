import { Shirt } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import type { ThemeDressCode } from '../../types';
import { toTitleCase } from '../../utils/textFormat';

export interface ThemeCardProps {
  theme?: ThemeDressCode;
}

const ThemeCard = ({ theme }: ThemeCardProps) => {
  if (!theme) return null;

  return (
    <Box
      display="flex"
      flex="col"
      align="start"
      gap={2.5}
      padding={3.5}
      radius="xl"
      marginY={1}
      width="full"
      className="bg-surface-alt/70 border border-white/10 text-xs"
    >
      <Stack direction="row" align="center" gap={2} flexWrap="wrap">
        <Shirt className="w-4 h-4 text-brand-cyan shrink-0" />
        <span className="font-semibold text-xs sm:text-sm text-white">
          {theme.day} Theme: {theme.themeTitle}
        </span>
        <Text as="span" size="xs" color="dim">
          ({theme.vibe})
        </Text>
      </Stack>
      <Box display="flex" wrap gap={1.5} align="center">
        {theme.recommendedAttire.map((attire) => (
          <Text
            as="span"
            key={`${theme.id}-${attire}`}
            size="xs"
            color="main"
            weight="font-medium"
            paddingX={3}
            paddingY={1}
            radius="full"
            border
            className="bg-surface border-line/60 shadow-sm"
          >
            {toTitleCase(attire)}
          </Text>
        ))}
      </Box>
    </Box>
  );
};

export default ThemeCard;
