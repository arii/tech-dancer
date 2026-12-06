import { lazy, Suspense, type ReactNode } from 'react';
import { Box, Text, Stack } from '@/layouts/Primitives';
import { ResponsiveDiagram } from '../ResponsiveDiagram';

async function loadSyntaxHighlighter() {
  const [highlighterModule, styleModule] = await Promise.all([
    import('react-syntax-highlighter/dist/esm/prism-async'),
    import('react-syntax-highlighter/dist/esm/styles/prism/vsc-dark-plus')
  ]);

  return {
    default: ({ language, children, ...props }: { language: string; children: string; [key: string]: unknown }) => {
      const Highlighter = highlighterModule.default;
      return (
        <Highlighter
          style={styleModule.default}
          language={language || 'text'}
          PreTag="div"
          customStyle={{
            margin: 0,
            borderRadius: 0,
            background: 'var(--color-surface)',
            fontSize: '0.8rem',
            lineHeight: '1.6',
          }}
          {...props}
        >
          {children}
        </Highlighter>
      );
    }
  };
}

const SyntaxHighlighterLazy = lazy(loadSyntaxHighlighter);

const MarkdownCode = ({ className, children, node: _node, ...props }: { className?: string; children: ReactNode, node?: unknown }) => {
  const match = /language-(\w+)/.exec(className || '');
  const language = match ? match[1] : '';
  const isMermaid = language === 'mermaid';
  const codeString = String(children).replace(/\n$/, '');

  if (isMermaid) {
    return <ResponsiveDiagram chart={codeString} />;
  }

  const isBlock = codeString.includes('\n') || !!language;

  if (isBlock) {
    return (
      <Box marginY={12} radius="lg" border className="overflow-hidden">
        {language && (
          <Stack
            direction="row"
            align="center"
            gap={2}
            padding={2}
            paddingX={4}
            surface="surface"
            border="b"
            borderColor="line"
          >
            <Text variant="mono" size="micro" color="dim" uppercase tracking="widest">
              {language}
            </Text>
          </Stack>
        )}
        <Suspense
          fallback={
            <Box padding={4}>
              <Text variant="mono" size="xs" color="dim">Loading code snippet...</Text>
            </Box>
          }
        >
          <SyntaxHighlighterLazy
            language={language || 'text'}
            {...(props as object)}
          >
            {codeString}
          </SyntaxHighlighterLazy>
        </Suspense>
      </Box>
    );
  }

  // Inline code
  return (
    <Text
      as="code"
      variant="mono"
      size="xs"
      paddingX={3}
      paddingY={0.5}
      radius="sm"
      surface="surface"
      border
      borderColor="line"
      color="accent"
      className="normal-case"
      {...props}
    >
      {children}
    </Text>
  );
};

export default MarkdownCode;
