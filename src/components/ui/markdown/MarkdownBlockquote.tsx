import React from 'react';
import { Box, Text } from '@/layouts/Primitives';

const BlockquoteDepthContext = React.createContext<number>(0);

const MarkdownBlockquote = ({ children, node: _node, ...props }: { children: React.ReactNode, node?: unknown }) => {
  const depth = React.useContext(BlockquoteDepthContext);

  if (depth > 0) {
    return (
      <Box as="blockquote" paddingLeft={4} marginY={2} className="italic text-text-main" {...props}>
        {children}
      </Box>
    );
  }

  // Extract bold prefix (e.g. **Implemented:** or **Pattern:**) as the label
  const childArray = Array.isArray(children) ? children : [children];
  let label = 'Note';
  const firstChild = childArray.find((c) => React.isValidElement(c));

  if (React.isValidElement(firstChild)) {
    const pChildren = firstChild.props.children;
    const pArr = Array.isArray(pChildren) ? pChildren : [pChildren];
    const firstStrong = pArr.find(
      (c) => React.isValidElement(c) && (c.type === 'strong' || (typeof c.type === 'function' && c.props?.as === 'strong'))
    );

    if (React.isValidElement(firstStrong) && firstStrong.props.children) {
      const raw = Array.isArray(firstStrong.props.children)
        ? firstStrong.props.children.join('')
        : String(firstStrong.props.children);
      label = raw.replace(/:$/, '').trim();
    }
  }
  return (
    <BlockquoteDepthContext.Provider value={depth + 1}>
      <Box border surface="warning" padding={6} marginY={12} radius="lg">
        <Text variant="mono" size="micro" weight="font-bold" intent="warning" tracking="widest" uppercase marginBottom={3} display="block">
          {label}
        </Text>
        <blockquote className="italic font-medium text-text-main" {...props}>
          {children}
        </blockquote>
      </Box>
    </BlockquoteDepthContext.Provider>
  );
};

export default MarkdownBlockquote;
