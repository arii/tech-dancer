import { motion, HTMLMotionProps } from 'motion/react';
import { Box, Stack, Text, BaseProps } from '@/layouts/Primitives';
import { BaseCard } from './BaseCard';
import { cn, pickRest } from '@/lib/utils';
import { CONTENT_METADATA_KEYS } from '@/lib/constants';

interface ContentCardProps extends BaseProps, Partial<HTMLMotionProps<"a">> {
  slug: string;
  canonicalPath?: string;
  title: string;
  category: string;
  excerpt?: string;
  basePath: string;
  date?: string;
  readingTime?: string;
  image?: string;
  imageAlt?: string;
  excerptClamp?: number;
  [key: string]: unknown;
}

const MotionArticle = motion.article;

export function ContentCard(props: ContentCardProps) {
  const {
    slug,
    canonicalPath,
    title,
    category,
    excerpt,
    basePath,
    date,
    readingTime,
    image,
    imageAlt,
    excerptClamp = 3,
  } = props;

  const motionProps = pickRest(props, [
    ...CONTENT_METADATA_KEYS,
    'readingTime',
    'basePath',
    'excerptClamp',
  ] as (keyof ContentCardProps)[]);

  return (
    <BaseCard
      as={MotionArticle}
      direction="col"
      height="full"
      to={canonicalPath || `${basePath}/${slug}`}
      ariaLabel={`Read article: ${title}`}
      className="overflow-hidden"
      {...motionProps}
    >
      {image && (
        <Box width="full" className="h-hero-mobile aspect-video bg-surface-alt border-b border-line overflow-hidden">
          <img
            src={image}
            alt={imageAlt || title}
            width={640}
            height={360}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
        </Box>
      )}

      <Stack gap={4} padding={6} flex={true}>
        <Stack gap={2}>
          <Text
            as="h2"
            variant="body"
            size="lg"
            weight="font-bold"
            color="main"
            leading="tight"
            className="group-hover:text-accent transition-colors line-clamp-2"
          >
            {title}
          </Text>

          <Text
            variant="body"
            size="sm"
            color="dim"
            leading="relaxed"
            className={cn(excerptClamp === 2 ? "line-clamp-2" : "line-clamp-3")}
            maxWidth="prose"
          >
            {excerpt}
          </Text>
        </Stack>

        <Box display="flex" align="center" justify="between" marginTop="auto">
          <Text variant="mono" size="xs" color="dim" data-testid="content-date">
            {[date, readingTime].filter(Boolean).join(' • ') || category}
          </Text>
          <Text
            variant="body"
            size="sm"
            color="body"
            className="group-hover:text-accent transition-colors duration-200"
          >
            Read article &rarr;
          </Text>
        </Box>
      </Stack>
    </BaseCard>
  );
}
