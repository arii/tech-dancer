import { Link } from 'react-router-dom';
import { Box, Text } from '@/layouts/Primitives';
import { AFFILIATE_DISCLOSURE_PATH, DISCLOSURE_TEXT } from '@/lib/affiliateLinks';

interface AffiliateDisclosureProps {
  compact?: boolean;
}

export const AffiliateDisclosure = ({ compact = false }: AffiliateDisclosureProps) => {

  return (
    <Box
      paddingX={4}
      paddingY={3}
      surface="muted"
      radius="md"
      border
      width="full"
      className="border-line/40 bg-surface-alt/30"
    >
      <Text
        variant="body"
        size={compact ? 'xs' : 'sm'}
        color="dim"
        weight="font-semibold"
        className="not-italic leading-relaxed text-text-dim/90"
      >
        {DISCLOSURE_TEXT}{' '}
        <Link to={AFFILIATE_DISCLOSURE_PATH}>Affiliate disclosure</Link>
      </Text>
    </Box>
  );
};
