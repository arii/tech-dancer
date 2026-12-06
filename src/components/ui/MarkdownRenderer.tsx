import { useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
import { Box, Text, Stack, Grid } from '@/layouts/Primitives';
import { MARKDOWN_SANITIZATION_SCHEMA } from '@/lib/constants/markdown-schema';
import MarkdownBlockquote from './markdown/MarkdownBlockquote';
import MarkdownCode from './markdown/MarkdownCode';
import { RenderNotice, RenderAdSlot } from './markdown/MarkdownEmbeds';
import MarkdownLink from './markdown/MarkdownLink';
import { markdownElements } from './markdown/markdownElements';
import { preprocessMarkdown, propMap } from './markdown/markdownProps';

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const processedContent = useMemo(() => preprocessMarkdown(content), [content]);

  return (
    <Box className="prose-counters">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          rehypeRaw,
          [rehypeSanitize, MARKDOWN_SANITIZATION_SCHEMA]
        ]}
        components={{
          // Explicitly map layout primitives for clarity and type safety
          Grid: (props) => <Grid {...propMap(props)} />,
          grid: (props) => <Grid {...propMap(props)} />,
          Stack: (props) => <Stack {...propMap(props)} />,
          stack: (props) => <Stack {...propMap(props)} />,
          Box: (props) => <Box {...propMap(props)} />,
          box: (props) => <Box {...propMap(props)} />,
          Text: (props) => <Text {...propMap(props)} />,
          text: (props) => <Text {...propMap(props)} />,
          ...markdownElements,
          a: MarkdownLink,
          blockquote: MarkdownBlockquote,
          code: MarkdownCode,
          notice: RenderNotice,
          Notice: RenderNotice,
          adslot: RenderAdSlot,
          AdSlot: RenderAdSlot
        }}
      >
        {processedContent}
      </ReactMarkdown>
    </Box>
  );
}
