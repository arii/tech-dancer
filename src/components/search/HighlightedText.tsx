import { Box } from '@/layouts/Primitives';
import { getHighlightedParts } from '@/lib/utils';

export interface HighlightedTextProps {
  text: string;
  query: string;
}

/** Renders `text` with every case-insensitive match of `query` emphasised. */
const HighlightedText = ({ text, query }: HighlightedTextProps) => {
  const parts = getHighlightedParts(text, query);
  if (parts.length === 1) return <>{text}</>;

  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase()
          ? <Box as="span" key={i} className="text-accent underline decoration-accent/30 underline-offset-4">{part}</Box>
          : part
      )}
    </>
  );
};

export default HighlightedText;
