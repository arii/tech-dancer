import { ReactNode } from 'react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import type { BaseProps } from '@/layouts/Box';

export interface PageHeaderProps {
  title: string;
  description?: string;
  as?: keyof JSX.IntrinsicElements;
  align?: 'left' | 'center';
  paddingBottom?: BaseProps['paddingBottom'];
  border?: BaseProps['border'];
  descriptionMaxWidth?: BaseProps['maxWidth'];
  titleSize?: 'fluid-5' | 'fluid-6' | 'fluid-7' | 'fluid-8';
  cta?: ReactNode;
  ctaMarginTop?: BaseProps['marginTop'];
}

export const PageHeader = ({
  title,
  description,
  as = 'h1',
  align = 'left',
  paddingBottom = 8,
  border = 'b',
  descriptionMaxWidth = 'prose',
  titleSize = 'fluid-5',
  cta,
  ctaMarginTop = 4,
}: PageHeaderProps) => {
  const isCentered = align === 'center';

  return (
    <Box
      width="full"
      minWidth={0}
      paddingBottom={paddingBottom}
      border={border}
      textAlign={align}
    >
      <Stack gap={3} align={isCentered ? 'center' : 'start'} minWidth={0}>
        <Text
          as={as}
          variant="headline"
          size={titleSize}
          weight="font-black"
          leading="tight"
          tracking="tight"
          className="max-w-full break-words"
        >
          {title}
        </Text>
        {description && (
          <Text
            variant="body"
            size={{ base: 'lg', lg: 'xl' }}
            color="dim"
            maxWidth={descriptionMaxWidth}
            marginX={isCentered ? 'auto' : undefined}
            className="leading-relaxed text-pretty"
          >
            {description}
          </Text>
        )}
        {cta && (
          <Box
            display="flex"
            justify={isCentered ? 'center' : 'start'}
            marginTop={ctaMarginTop}
            width="full"
            minWidth={0}
          >
            {cta}
          </Box>
        )}
      </Stack>
    </Box>
  );
};
