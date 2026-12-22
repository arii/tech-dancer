import { useMemo } from 'react';
import { Resource } from '@/lib/content';
import { MERCH_PRODUCTS } from '@/data/merch';
import { isMerchResource } from '@/utils/schema';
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

  const isMerchItem = forcedIsMerch ?? (Boolean(matchedMerch) || isMerchResource(post));

  if (isMerchItem) {
    return <MerchPostDetail post={post} matchedMerch={matchedMerch} onBack={onBack} backLabel={backLabel} />;
  }

  return <EditorialPostDetail post={post} onBack={onBack} backLabel={backLabel} />;
}
