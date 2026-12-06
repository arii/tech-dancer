import type { ChangeEvent, RefObject } from 'react';
import { Search, X } from 'lucide-react';
import { Box, Text } from '@/layouts/Primitives';

export interface SearchInputBarProps {
  inputRef: RefObject<HTMLInputElement | null>;
  defaultValue: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onClose: () => void;
}

const SearchInputBar = ({ inputRef, defaultValue, onChange, onClose }: SearchInputBarProps) => (
  <Box border="b" padding={5} display="flex" align="center" gap={4} shrink={false} className="relative focus-within:ring-1 focus-within:ring-accent/50 focus-within:bg-accent/5 transition-all">
    <Box as={Search} width={5} height={5} shrink={0} className="text-accent" aria-hidden="true" />
    <Text
      as="input"
      ref={inputRef}
      type="text"
      placeholder="Search BoomTick guides, gear, and posts"
      aria-label="Search BoomTick"
      defaultValue={defaultValue}
      onChange={onChange}
      width="full"
      variant="sans"
      size="xl"
      weight="font-bold"
      color="main"
      className="bg-transparent border-none outline-none focus:ring-0 placeholder:text-text-dim/50"
    />
    <Box
      as="button"
      type="button"
      aria-label="Close search"
      onClick={onClose}
      padding={1.5}
      radius="sm"
      cursor="pointer"
      border
      className="group hover:bg-accent/10 transition-colors border-line/50"
    >
      <Box as={X} width={4} height={4} className="text-text-dim group-hover:text-accent" aria-hidden="true" />
    </Box>
  </Box>
);

export default SearchInputBar;
