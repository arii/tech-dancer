import type { ReactNode } from 'react';
import { Box } from '@/layouts/Primitives';
import { Notice } from '../Notice';
import { AffiliateCard } from '../AffiliateCard';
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
