import { Link } from 'react-router-dom';
import { Box, Stack, Text } from '@/layouts/Primitives';

interface ArticleNavItem {
  title: string;
  href: string;
}

export interface ArticleNavigationProps {
  previous?: ArticleNavItem;
  next?: ArticleNavItem;
}

export const ArticleNavigation = ({ previous, next }: ArticleNavigationProps) => {
  if (!previous && !next) return null;

  return (
    <Box as="nav" aria-label="More posts" display="flex" justify="between" gap={4} wrap width="full" minWidth={0} paddingY={4}>
      {previous && (
        <Stack gap={1} minWidth={0} className="max-w-full">
          <Text variant="label" size="xs" color="dim">Previous post</Text>
          <Text as={Link} to={previous.href} size="sm" color="main" className="break-words text-accent hover:underline">
            ← {previous.title}
          </Text>
        </Stack>
      )}
      {next && (
        <Stack gap={1} minWidth={0} marginLeft="auto" className="max-w-full text-right">
          <Text variant="label" size="xs" color="dim">Next post</Text>
          <Text as={Link} to={next.href} size="sm" color="main" className="break-words text-accent hover:underline">
            {next.title} →
          </Text>
        </Stack>
      )}
    </Box>
  );
};
