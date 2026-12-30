import { useMemo } from 'react';
import { Resource } from '@/lib/content';
import { MERCH_PRODUCTS } from '@/data/merch';
import { isMerchResource } from '@/utils/schema';
import { MerchPostDetail } from './MerchPostDetail';
import { EditorialPostDetail } from './EditorialPostDetail';

interface GearPostDetailProps {
  post: Resource;
  isMerch?: boolean;
}

export function GearPostDetail({ post, isMerch: forcedIsMerch }: GearPostDetailProps) {
  const matchedMerch = useMemo(() => {
    return MERCH_PRODUCTS.find(
      (p) =>
        (post.slug && (p.gearSlug === post.slug || p.id === post.slug)) ||
        (post.shopUrl && p.printfulUrl === post.shopUrl)
    );
  }, [post]);

  const isMerchItem = forcedIsMerch ?? (Boolean(matchedMerch) || isMerchResource(post));

  if (isMerchItem) {
    return <MerchPostDetail post={post} matchedMerch={matchedMerch} />;
  }

  return <EditorialPostDetail post={post} />;
}
