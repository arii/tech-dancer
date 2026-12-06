import { useMemo } from 'react';
import Fuse from 'fuse.js';
import { useQueries } from '@tanstack/react-query';
import { getPosts, getResources, getStudies } from '@/lib/content';
import { withSimulationDelay } from '@/lib/utils';

export interface SearchResult {
  type: 'post' | 'blog' | 'resource' | 'study';
  slug: string;
  title: string;
  excerpt: string;
}

/**
 * Loads posts, resources and studies while the search dialog is open and
 * returns fuzzy-matched results for `query`.
 */
export const useSearchResults = (isOpen: boolean, query: string) => {
  const [postsQuery, resourcesQuery, studiesQuery] = useQueries({
    queries: [
      { queryKey: ['posts'], queryFn: withSimulationDelay(getPosts), enabled: isOpen },
      { queryKey: ['resources'], queryFn: withSimulationDelay(getResources), enabled: isOpen },
      { queryKey: ['studies'], queryFn: withSimulationDelay(getStudies), enabled: isOpen },
    ],
  });

  const allContent = useMemo(() => {
    return [
      ...(postsQuery.data || []),
      ...(resourcesQuery.data || []).map(r => ({ ...r, type: 'resource' as const })),
      ...(studiesQuery.data || []).map(s => ({ ...s, type: 'study' as const }))
    ];
  }, [postsQuery.data, resourcesQuery.data, studiesQuery.data]);

  const fuse = useMemo(() => {
    return new Fuse(allContent, {
      keys: [
        { name: 'title', weight: 0.7 },
        { name: 'tags', weight: 0.5 },
        { name: 'excerpt', weight: 0.3 },
        { name: 'content', weight: 0.1 }
      ],
      threshold: 0.2,
      ignoreLocation: true
    });
  }, [allContent]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return fuse.search(query).map(result => result.item);
  }, [fuse, query]);

  const isPending = postsQuery.isPending || resourcesQuery.isPending || studiesQuery.isPending;

  return { results, isPending };
};
