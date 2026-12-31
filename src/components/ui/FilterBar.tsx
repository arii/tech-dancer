import { useSearchParam } from '@/hooks/useSearchParam';
import { Box, Stack } from '@/layouts/Primitives';
import { formatCategory } from '@/lib/utils';
import { FilterButton } from './FilterButton';

export interface FilterBarProps {
  categories: string[];
  activeCategory: string;
}

export const FilterBar = ({ categories, activeCategory }: FilterBarProps) => {
  const [, setActiveCategory] = useSearchParam('category', 'All');

  return (
    <Box
      border="b"
      width="full"
      minWidth={0}
      position="sticky"
      zIndex={40}
      className="bg-bg/80 backdrop-blur-md top-16 lg:top-0"
      paddingY={3}
    >
      <Stack
        direction="row"
        gap={2}
        wrap
        width="full"
        minWidth={0}
        role="group"
        aria-label="Filter by category"
      >
        {categories.map((cat) => (
          <FilterButton
            key={cat}
            label={formatCategory(cat)}
            onClick={() => setActiveCategory(cat)}
            isActive={activeCategory === cat}
            className="transition-colors text-sm"
          />
        ))}
      </Stack>
    </Box>
  );
};
