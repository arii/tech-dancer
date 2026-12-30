import type { ReactNode } from 'react';
import { Box, Stack, Text } from '@/layouts/Primitives';

export interface PolicySectionProps {
  title: ReactNode;
  children: ReactNode;
  fullWidth?: boolean;
}

export const PolicySection = ({ title, children, fullWidth = false }: PolicySectionProps) => (
  <Box padding={{ base: 6, md: 8 }} radius="md" border surface="card" width={fullWidth ? 'full' : undefined}>
    <Stack gap={4}>
      <Text variant="headline" size="lg" weight="font-bold" tracking="tight">
        {title}
      </Text>
      {children}
    </Stack>
  </Box>
);
