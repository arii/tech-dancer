import { useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { getPosts } from '@/lib/content';
import { CategoryPlaceholder } from '@/components/ui/CategoryPlaceholder';
import { FEATURED_GUIDE_IMAGE } from './FeaturedGuidePanel';

export function LatestPosts() {
  const posts = useMemo(() => getPosts().slice(0, 3), []);

  return (
    <Box as="section" width="full" maxWidth="full" minWidth={0}>
      <Box display="flex" align="center" justify="between" gap={2} marginBottom={4}>
        <Text as="h2" variant="headline" size="2xl" weight="font-black" className="min-w-0">
          Latest from BoomTick
        </Text>
        <Text
          as={NavLink}
          to="/blog"
          variant="mono"
          size="xs"
          color="dim"
          weight="font-bold"
          paddingY={{ base: 4, sm: 0 }}
          shrink={0}
          uppercase
          tracking="widest"
          className="transition-colors hover:text-accent"
        >
          View all →
        </Text>
      </Box>

      {/* Compact editorial post rows — no card wrapper, border-bottom only */}
      <Stack gap={0} border="t" borderColor="line">
        {posts.map((post) => (
          <Box
            key={post.slug}
            as={NavLink}
            to={post.canonicalPath || `/blog/${post.slug}`}
            display="flex"
            align="start"
            gap={4}
            border="b"
            borderColor="line"
            paddingY={3.5}
            width="full"
            maxWidth="full"
            minWidth={0}
            className="group transition-colors hover:bg-surface/50"
          >
            {/* Thumbnail — square-ish preview; smaller on mobile so titles keep width */}
            <Box
              radius="md"
              overflow="hidden"
              height={14}
              width={{ base: 14, sm: 18 }}
              shrink={0}
              marginTop={0.5}
              surface="alt"
            >
              {post.image && !post.image.endsWith(FEATURED_GUIDE_IMAGE) ? (
                <img
                  src={post.image}
                  alt={post.title}
                  className="block h-full w-full max-w-full object-cover"
                />
              ) : (
                <CategoryPlaceholder category={post.category} size="sm" />
              )}
            </Box>

            {/* Text content */}
            <Stack gap={1} flex={1} className="min-w-0">
              <Text variant="mono" size="xs" color="dim">
                {post.date}
              </Text>
              <Text variant="body" size="sm" weight="font-bold" className="line-clamp-2 transition-colors group-hover:text-accent">
                {post.title}
              </Text>
              <Box display={{ base: "none", sm: "block" }}>
                <Text variant="body" size="xs" color="dim" className="line-clamp-1">
                  {post.excerpt}
                </Text>
              </Box>
            </Stack>

            <Box marginTop={1} shrink={0} display={{ base: 'none', sm: 'flex' }}>
              <ArrowRight className="h-4 w-4 text-accent opacity-subtle transition-opacity group-hover:opacity-full" />
            </Box>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
