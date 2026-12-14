import { Box } from '@/layouts/Primitives';
import { useBlog } from './useBlog';
import { SEO } from '@/components/SEO';
import FolioGrid from '@/components/ui/FolioGrid';
import { FilterBar } from '@/components/ui/FilterBar';
import { BLOG_METADATA } from '@/config/route-metadata';
import { generateBlogCollectionSchema } from '@/utils/schema';

export default function BlogFeed() {
  const { posts, categories, activeCategory, view, setView } = useBlog();

  return (
    <>
      <SEO
        title={BLOG_METADATA.title}
        description={BLOG_METADATA.description}
        schema={generateBlogCollectionSchema()}
      />
      <FolioGrid
        items={posts}
        categoryTitle={BLOG_METADATA.heading}
        as="h1"
        label="Insights"
        description="A searchable, categorized folio of posts covering travel, lifestyle, practical tools, technical portfolio pieces, and everything about West Coast Swing."
        basePath="/blog"
        searchPlaceholder="Search posts..."
        view={view}
        onViewChange={setView}
      >
        <Box marginTop={8}>
          <FilterBar
            categories={categories}
            activeCategory={activeCategory}
          />
        </Box>
      </FolioGrid>
    </>
  );
}
