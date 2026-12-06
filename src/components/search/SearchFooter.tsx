import { Box, Text } from '@/layouts/Primitives';

export interface SearchFooterProps {
  resultCount: number;
}

const KEY_HINTS = [
  { key: 'ESC', label: 'CLOSE' },
  { key: 'TAB', label: 'RESULTS' },
  { key: '↵', label: 'OPEN', bold: true },
];

const SearchFooter = ({ resultCount }: SearchFooterProps) => (
  <Box border="t" paddingX={5} paddingY={3} surface="alt" display="flex" justify="between" align="center" shrink={false} wrap gap={3}>
    <Box display="flex" align="center" gap={4}>
      {KEY_HINTS.map(hint => (
        <Box key={hint.key} display="flex" align="center" gap={2}>
          <Box border paddingX={1.5} paddingY={0.5} radius="sm" surface="default" display="flex" align="center" justify="center" className="border-line">
            <Text variant="mono" size="tiny" color="dim" className={`leading-none ${hint.bold ? 'font-bold' : ''}`}>{hint.key}</Text>
          </Box>
          <Text variant="mono" size="micro" color="dim" opacityVariant="high" className="leading-none">{hint.label}</Text>
        </Box>
      ))}
    </Box>
    <Text
      variant="mono"
      size="micro"
      color="dim"
      weight="font-bold"
      tracking="widest"
      opacityVariant="high"
      className="whitespace-nowrap"
      data-testid="search-results-count"
    >
      {resultCount} RESULTS FOUND
    </Text>
  </Box>
);

export default SearchFooter;
