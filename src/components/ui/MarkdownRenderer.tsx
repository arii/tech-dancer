
import React, { useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
import { affiliateRel, rehypeAffiliateLinks } from '@/lib/affiliateLinks';
import { Box, Text, Stack, Grid } from '@/layouts/Primitives';
import { Link } from 'react-router-dom';
import { normalizeAsset } from '@/lib/content';
import { MARKDOWN_SANITIZATION_SCHEMA } from '@/lib/constants/markdown-schema';
import { preprocessMarkdown, propMap } from './MarkdownHelpers';
import { RenderCode } from './MarkdownCode';
import { RenderAdSlot, RenderBlockquote, RenderNotice } from './MarkdownCallouts';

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
          [rehypeSanitize, MARKDOWN_SANITIZATION_SCHEMA],
          rehypeAffiliateLinks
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
          input: ({node: _node, checked, disabled, type, ...props}: React.InputHTMLAttributes<HTMLInputElement> & { node?: unknown }) => {
            if (type === 'checkbox') {
              return (
                <Box
                  as="span"
                  display="inline-flex"
                  align="center"
                  justify="center"
                  minWidth={12}
                  minHeight={12}
                >
                  <input
                    type="checkbox"
                    defaultChecked={checked}
                    className="w-4 h-4 rounded border-line text-accent focus:ring-accent accent-accent cursor-pointer"
                    {...props}
                  />
                </Box>
              );
            }
            return <input type={type} defaultChecked={checked} disabled={disabled} {...props} />;
          },
          a: ({node: _node, href, ...props}) => {
            const isInternal = href?.startsWith('/');
            if (isInternal) {
              return <Link to={href} {...props} />;
            }
            const rel = affiliateRel(href ?? '');

            return <a href={href} {...props} rel={rel} target="_blank" />;
          },
          blockquote: RenderBlockquote,
          h2: ({node: _node, ...props}) => (
            <Box marginTop={{ base: 10, md: 16 }} marginBottom={10} className="prose-section group">
              <Text
                variant="mono"
                display="block"
                marginBottom={1}
                className="editorial-section-number"
              />
              <Text as="h2" variant="h2" size="3xl" color="main" margin={{ base: 0 }} leading="tight" {...props} />
              <Box height={0.5} width={12} marginTop={6} className="bg-accent transition-all group-hover:w-20" />
            </Box>
          ),
          h3: ({node: _node, ...props}) => (
            <Box marginTop={12} marginBottom={6}>
              <Text
                as="h3"
                variant="h3"
                size="xl"
                color="main"
                margin={0}
                {...props}
              />
            </Box>
          ),
          table: ({node: _node, ...props}) => (
            <Box width="full" overflowX="auto" marginY={6} radius="lg" border className="max-w-full min-w-0">
              <Box as="table" width="full" className="border-collapse" {...props} />
            </Box>
          ),
          th: ({node: _node, ...props}) => (
            <Text
              as="th"
              variant="mono"
              size="xs"
              color="dim"
              weight="font-bold"
              padding={4}
              textAlign="left"
              surface="surface"
              className="border-b border-line"
              {...props}
            />
          ),
          td: ({node: _node, ...props}) => (
            <Box as="td" padding={4} className="border-b border-line/50" {...props} />
          ),
          img: ({node: _node, src, alt, ...props}) => {
            const normalizedSrc = normalizeAsset(src || '');
            return (
              <Box marginY={8} width="full" display="flex" justify="center" className="markdown-image-wrapper">
                <Box
                  as="img"
                  src={normalizedSrc}
                  radius="xl"
                  shadow="md"
                  border
                  loading="lazy"
                  alt={alt || "Article illustration"}
                  maxHeight="96"
                  className="w-auto border-line object-contain"
                  {...props}
                />
              </Box>
            );
          },
          p: ({node: _node, children, ...props}) => {
            // Always render as div to safely contain any children (block or inline)
            // while preserving paragraph-like styling. This prevents hydration errors.
            return <Text as="div" color="dim" leading="relaxed" marginBottom={6} size="lg" className="markdown-paragraph" {...props}>{children}</Text>;
          },
          ul: ({node: _node, ...props}) => (
            <Box as="ul" marginY={4} paddingLeft={6} className="list-disc space-y-1.5" {...props} />
          ),
          ol: ({node: _node, ...props}) => (
            <Box as="ol" marginY={4} paddingLeft={6} className="list-decimal space-y-1.5" {...props} />
          ),
          li: ({node: _node, ...props}) => (
            <Box as="li" className="text-text-dim leading-relaxed" {...props} />
          ),
          hr: ({node: _node, ...props}) => (
            <Box marginY={10} height={0} className="border-t border-line/40" {...props} />
          ),
          code: RenderCode,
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
