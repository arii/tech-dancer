import { useMemo } from 'react';
import { Resource } from '@/lib/content';
import { MERCH_PRODUCTS } from '@/data/merch';
import { MerchPostDetail } from './MerchPostDetail';
import { EditorialPostDetail } from './EditorialPostDetail';

interface GearPostDetailProps {
  post: Resource;
  onBack: () => void;
  backLabel: string;
  isMerch?: boolean;
}

export function GearPostDetail({ post, onBack, backLabel, isMerch: forcedIsMerch }: GearPostDetailProps) {
  const matchedMerch = useMemo(() => {
    return MERCH_PRODUCTS.find(
      (p) =>
        (post.slug && (p.gearSlug === post.slug || p.id === post.slug)) ||
        (post.shopUrl && p.printfulUrl === post.shopUrl)
    );
  }, [post]);

  const isMerchItem = useMemo(() => {
    if (typeof forcedIsMerch === 'boolean') return forcedIsMerch;
    if (matchedMerch) return true;
    return (
      post.provider === 'printful' ||
      post.tags?.includes('merch') ||
      post.category?.toLowerCase() === 'fashion' ||
      post.category?.toLowerCase() === 'apparel' ||
      post.category?.toLowerCase() === 'accessories'
    );
  }, [forcedIsMerch, matchedMerch, post]);

  if (isMerchItem) {
    return <MerchPostDetail post={post} matchedMerch={matchedMerch} onBack={onBack} backLabel={backLabel} />;
  }

  return <EditorialPostDetail post={post} onBack={onBack} backLabel={backLabel} />;
}
