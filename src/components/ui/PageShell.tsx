import { ReactNode } from 'react';
import { Stack } from '@/layouts/Primitives';
import type { BaseProps } from '@/layouts/Box';
import { cn } from '@/lib/utils';

export interface PageShellProps {
  children: ReactNode;
  className?: string;
  maxWidth?: BaseProps['maxWidth'];
}

export const PageShell = ({ children, className, maxWidth = '7xl' }: PageShellProps) => (
  <Stack
    gap={0}
    paddingX={{ base: 4, md: 6, lg: 10 }}
    paddingTop={{ base: 8, md: 6 }}
    paddingBottom={{ base: 20, md: 12 }}
    flex={1}
    direction="col"
    marginX="auto"
    maxWidth={maxWidth}
    width="full"
    minWidth={0}
    className={cn('min-w-0', className)}
  >
    {children}
  </Stack>
);
