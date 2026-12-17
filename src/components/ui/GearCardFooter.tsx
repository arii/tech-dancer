import { Box, Text } from '@/layouts/Primitives';
import { NavLink } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';

interface GearCardFooterProps {
  isExternal: boolean;
  resolvedHref: string;
}

export function GearCardFooter({ isExternal, resolvedHref }: GearCardFooterProps) {
  return (
    <Box display="flex" align="center" justify="between" marginTop="auto" paddingTop={3} border="t" className="border-line/30">
      {/* View Deal / Read Review button */}
      {isExternal ? (
        <Box
          as="a"
          href={resolvedHref}
          target="_blank"
          rel="sponsored nofollow noopener"
          display="flex"
          align="center"
          gap={1.5}
          className="group-hover:translate-x-1 transition-transform outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Text variant="mono" size="sm" weight="font-bold" color="accent">
            View deal
          </Text>
          <Box as={ExternalLink} width={4} height={4} className="text-accent" aria-hidden="true" />
        </Box>
      ) : (
        <Box
          as={NavLink}
          to={resolvedHref}
          display="flex"
          align="center"
          gap={1.5}
          className="group-hover:translate-x-1 transition-transform outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Text variant="mono" size="sm" weight="font-bold" color="accent">
            Read review
          </Text>
          <Box as={ArrowRight} width={4} height={4} className="text-accent" aria-hidden="true" />
        </Box>
      )}
    </Box>
  );
}
