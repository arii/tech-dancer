import { createContext, isValidElement, useContext, type ReactNode } from 'react';
import { Box, Text } from '@/layouts/Primitives';
import { Notice } from './Notice';
import { AffiliateCard } from './AffiliateCard';
import { affiliateManager } from '@/lib/affiliateManager';
import { AdSlot } from '@/components/ads/AdSlot';

export const RenderNotice = (props: { type?: string; id?: string; children?: ReactNode }) => {
  if (props.type === 'affiliate' && props.id) {
    const link = affiliateManager.getLink(props.id);
    if (link) {
      return (
        <Box marginY={4} width="full">
          <AffiliateCard link={link} />
        </Box>
      );
    }
  }
  return <Notice type={props.type as 'info' | 'warning' | 'related'}>{props.children}</Notice>;
};

/**
 * In-article ad slot from markdown. Defaults to the in-article placement;
 * unknown values fall back to it rather than crashing a post render.
 */
export const RenderAdSlot = (props: { placement?: string }) => {
  const placement = props.placement === 'sidebar' || props.placement === 'listing' ? props.placement : 'in-article';
  return <AdSlot placement={placement} />;
};

export const BlockquoteDepthContext = createContext<number>(0);

export const RenderBlockquote = ({ children, node: _node, ...props }: { children: ReactNode, node?: unknown }) => {
  const depth = useContext(BlockquoteDepthContext);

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
  const firstChild = childArray.find((c) => isValidElement(c));

  if (isValidElement(firstChild)) {
    const pChildren = firstChild.props.children;
    const pArr = Array.isArray(pChildren) ? pChildren : [pChildren];
    const firstStrong = pArr.find(
      (c) => isValidElement(c) && (c.type === 'strong' || (typeof c.type === 'function' && c.props?.as === 'strong'))
    );

    if (isValidElement(firstStrong) && firstStrong.props.children) {
      const raw = Array.isArray(firstStrong.props.children)
        ? firstStrong.props.children.join('')
        : String(firstStrong.props.children);
      label = raw.replace(/:$/, '').trim();
    }
  }
  return (
    <BlockquoteDepthContext.Provider value={depth + 1}>
      <Box border surface="warning" padding={6} marginY={12} radius="lg">
        <Text variant="mono" size="micro" weight="font-bold" intent="warning" marginBottom={3} display="block">
          {label}
        </Text>
        <blockquote className="italic font-medium text-text-main" {...props}>
          {children}
        </blockquote>
      </Box>
    </BlockquoteDepthContext.Provider>
  );
};
