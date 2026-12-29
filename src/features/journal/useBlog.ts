import { useMemo } from "react";

import { useQuery } from '@tanstack/react-query';
import { useSearchParam } from '@/hooks/useSearchParam';
import { getPosts } from '@/lib/content';
import { safeSearch } from '@/lib/utils';

export function useBlog() {
  const { data: posts = [] } = useQuery({
    queryKey: ['posts'],
    queryFn: getPosts,
    initialData: getPosts,
  });
  const [categoryParam] = useSearchParam('category', 'All');
  const [searchTerm, setSearchTerm] = useSearchParam('search');


  const categories = useMemo(() => {
    const cats = posts.map(p => p.category);
    return ['All', ...new Set(cats)];
  }, [posts]);
  const activeCategory = categories.find(
    category => category.toLowerCase() === categoryParam.trim().toLowerCase(),
  ) ?? categoryParam;

  const filteredPosts = useMemo(() => {
    let result = posts;

    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (searchTerm) {
      result = result.filter(p =>
        safeSearch(p.title, searchTerm) ||
        safeSearch(p.category, searchTerm) ||
        safeSearch(p.excerpt, searchTerm)
      );
    }

    return result;
  }, [posts, activeCategory, searchTerm]);

  return {
    posts: filteredPosts,
    categories,
    activeCategory,
    searchTerm,
    setSearchTerm
  };
}
