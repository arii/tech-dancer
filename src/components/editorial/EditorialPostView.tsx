import { ReactNode } from 'react';
import { Post } from '@/lib/content';
import { EditorialLayout } from './EditorialLayout';
import { EditorialHeader } from './EditorialHeader';
import { Box } from '@/layouts/Primitives';
import { MarkdownRenderer } from '@/components/ui/MarkdownRenderer';

interface EditorialPostViewProps {
  post: Post;
  hero?: ReactNode;
  sidebar?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  onShare?: () => void;
  isShared?: boolean;
}

export function EditorialPostView({
  post,
  hero,
  sidebar,
  footer,
  children,
  onShare,
  isShared
}: EditorialPostViewProps) {
  return (
    <EditorialLayout
      header={
        <EditorialHeader
          date={post.date}
          title={post.title}
          dek={post.excerpt}
          author={post.author}
          onShare={onShare}
          isShared={isShared}
          hero={hero}
        />
      }
      sidebar={sidebar}
      footer={footer}
    >
      <Box className="prose-editorial prose prose-invert max-w-none min-w-0">
        <MarkdownRenderer content={post.content} />
      </Box>
      {children}
    </EditorialLayout>
  );
}
