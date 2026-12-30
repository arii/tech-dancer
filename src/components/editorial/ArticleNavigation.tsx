import { Link } from 'react-router-dom';
import { Box, Text } from '@/layouts/Primitives';

interface ArticleNavItem {
  title: string;
  href: string;
}

interface ArticleNavigationProps {
  previous?: ArticleNavItem;
  next?: ArticleNavItem;
}

export function ArticleNavigation({ previous, next }: ArticleNavigationProps) {
  if (!previous && !next) return null;

  return (
    <Box as="nav" aria-label="More posts" display="flex" justify="between" gap={6} wrap paddingY={6} border="t" borderColor="line">
      {previous ? (
        <Text as={Link} to={previous.href} size="sm" color="dim" className="hover:text-accent">
          ← {previous.title}
        </Text>
      ) : <span />}
      {next && (
        <Text as={Link} to={next.href} size="sm" color="dim" className="hover:text-accent text-right">
          {next.title} →
        </Text>
      )}
    </Box>
  );
}
