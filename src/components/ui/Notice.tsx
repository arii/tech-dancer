import { Box, Text } from '@/layouts/Primitives';

interface NoticeProps {
  type?: 'info' | 'warning' | 'related';
  children: React.ReactNode;
}

/**
 * Margin reset utility for markdown content inside the notice.
 * Targets first/last children to ensure consistent internal padding.
 * Note: Paragraphs are rendered as 'div.markdown-paragraph' by MarkdownRenderer.
 */
const PROSE_MARGIN_RESET = "[&>.markdown-paragraph:first-child]:mt-0 [&>.markdown-paragraph:last-child]:mb-0 [&>ul:first-child]:mt-0 [&>ul:last-child]:mb-0";

export function Notice({ type = 'info', children }: NoticeProps) {
  const surface = type === 'warning' ? 'warning' : 'accent';
  const label = type === 'warning' ? 'Caution' : undefined;

  return (
    <Box
      surface={surface}
      border
      padding={6}
      marginY={8}
      radius="none"
      position="relative"
      className="overflow-hidden"
    >
      {label && (
        <Text size="sm" weight="font-bold" intent="warning" marginBottom={2} display="block">
          {label}
        </Text>
      )}
      <Box className={`prose-direct-children ${PROSE_MARGIN_RESET}`}>
        {children}
      </Box>
    </Box>
  );
}
