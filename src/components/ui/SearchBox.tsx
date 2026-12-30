import { ChangeEvent, useId } from 'react';
import { Search } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import type { BaseProps } from '@/layouts/Box';

export interface SearchBoxProps {
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  label?: string;
  id?: string;
  maxWidth?: BaseProps['maxWidth'];
}

export const SearchBox = ({
  value,
  onChange,
  placeholder = 'Search articles, guides, or gear...',
  label,
  id,
  maxWidth = 'full',
}: SearchBoxProps) => {
  const generatedId = useId();
  const inputId = id ?? `search-${generatedId}`;
  const accessibleLabel = label ?? placeholder;

  return (
    <Stack gap={2} width="full" maxWidth={maxWidth} minWidth={0}>
      {label && (
        <Text as="label" htmlFor={inputId} variant="label" size="sm" color="main" weight="font-bold">
          {label}
        </Text>
      )}
      <Box
        display="flex"
        align="center"
        gap={3}
        border
        radius="md"
        surface="surface"
        paddingX={3}
        paddingY={2}
        width="full"
        minWidth={0}
        minHeight={12}
        className="transition-colors focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/30"
      >
        <Box
          as={Search}
          width={5}
          height={5}
          shrink={0}
          pointerEvents="none"
          className="text-text-dim"
          aria-hidden="true"
        />
        <Text
          as="input"
          id={inputId}
          type="search"
          placeholder={placeholder}
          aria-label={accessibleLabel}
          autoComplete="off"
          size="sm"
          width="full"
          minWidth={0}
          color="main"
          className="bg-transparent border-none outline-none focus:ring-0 placeholder:text-text-dim"
          value={value}
          onChange={onChange}
          data-testid="search-input"
        />
      </Box>
    </Stack>
  );
};
