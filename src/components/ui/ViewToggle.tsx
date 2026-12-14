import { LayoutGrid, List } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Box } from '@/layouts/Primitives';

export type ViewMode = 'card' | 'list';

interface ViewToggleProps {
  view: ViewMode;
  onChange: (v: ViewMode) => void;
}

export function ViewToggle({ view, onChange }: ViewToggleProps) {
  return (
    <Box display="flex" gap={1}>
      {(['card', 'list'] as ViewMode[]).map((v) => (
        <Box
          as="button"
          key={v}
          onClick={() => onChange(v)}
          padding={3}
          display="flex"
          align="center"
          justify="center"
          minWidth={11}
          minHeight={11}
          border="b"
          className={cn(
            'transition-colors cursor-pointer',
            view === v 
              ? 'border-text-main text-text-main'
              : 'border-transparent text-text-dim hover:text-text-main'
          )}
          aria-label={v === 'card' ? 'Grid view' : 'List view'}
          aria-pressed={view === v}
        >
          {v === 'card' ? (
            <Box as={LayoutGrid} width={6} height={6} />
          ) : (
            <Box as={List} width={6} height={6} />
          )}
        </Box>
      ))}
    </Box>
  );
}
