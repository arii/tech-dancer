const ALLOWED_PROPS = new Set([
  'padding', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'paddingX', 'paddingY',
  'margin', 'marginTop', 'marginBottom', 'marginLeft', 'marginRight', 'marginX', 'marginY',
  'width', 'height', 'display', 'border', 'radius', 'surface', 'shadow', 'maxWidth', 'minWidth',
  'overflow', 'gap', 'span', 'cols', 'rows', 'direction', 'align', 'justify',
  'variant', 'size', 'weight', 'color', 'uppercase', 'intent', 'tracking', 'leading', 'as'
]);

/**
 * Preprocesses markdown content to fix rendering issues.
 * 1. Strips any accidental git merge conflict markers (e.g. <<<<<<< HEAD, =======, >>>>>>> branch)
 * 2. Expands self-closing Notice tags. HTML has no self-closing custom tags, so the parser would nest the rest of the article inside the notice.
 * 3. Ensures blank lines around Notice tag inner content so that markdown inside the tags is parsed correctly by rehype-raw.
 * 4. Lifts standalone image lines out of indented HTML containers so they render as images instead of literal text.
 */
export const preprocessMarkdown = (content: string): string => {
  const cleaned = content.replace(/^(?:<{7}[^\n]*|={7}|>{7}[^\n]*)\n?/gm, '');

  return cleaned
    .replace(/<(Notice|notice)\b([^>]*?)\s*\/>/g, '<$1$2></$1>')
    .replace(
      /<(Notice|notice)([^>]*)>([\s\S]*?)<\/\1>/g,
      (match, tag, attrs, inner) => `<${tag}${attrs}>\n\n${inner.trim()}\n\n</${tag}>`
    )
    .replace(/^[ \t]+(!\[[^\]\n]*\]\([^)\n]+\))[ \t]*$/gm, '\n$1\n');
};

/**
 * Parses a prop value from a markdown tag.
 * Markdown attributes are always strings when parsed via rehype-raw,
 * but we want to support JSX-like syntax for numbers, booleans, and responsive objects.
 * e.g. cols="{{ base: 1, md: 3 }}" or gap="{6}"
 */
export function parseProp<T>(val: unknown): T {
  if (typeof val !== 'string') return val as T;
  const trimmed = val.trim();

  // Handle JSX-style curly braces: {1} or {{base: 1}}
  if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
    const inner = trimmed.slice(1, -1).trim();

    try {
      // Safely parse JSON strings by converting non-quoted keys to quoted
      // e.g. { base: 1, md: 3 } -> { "base": 1, "md": 3 }
      let jsonStr = inner;
      if (!inner.startsWith('{') && inner.startsWith("'") && inner.endsWith("'")) {
        jsonStr = `"${inner.slice(1, -1)}"`;
      } else if (inner.startsWith('{')) {
        jsonStr = inner
          .replace(/(?:^|[{,]\s*)([a-zA-Z0-9_]+)\s*:/g, (match, key) => match.replace(key, `"${key}"`))
          .replace(/(?<![a-zA-Z])'|'(?![a-zA-Z])/g, '"');
      }
      return JSON.parse(jsonStr) as T;
    } catch (e) {
      console.warn('MarkdownRenderer: Failed to parse prop expression:', inner, e);
      return inner as T;
    }
  }

  // Auto-convert plain numeric strings (e.g. margin="4")
  const num = Number(trimmed);
  if (trimmed !== '' && !Number.isNaN(num)) return num as T;

  return val as T;
}

/**
 * Processes all incoming markdown attributes through parseProp to ensure
 * numbers, booleans, and objects are correctly converted.
 * Filters out internal markdown metadata and validates against a whitelist.
 */
export function propMap<T>(props: Record<string, unknown>): T {
  const result: Record<string, unknown> = {};
  Object.entries(props).forEach(([key, value]) => {
    // node is internal metadata, children should remain untouched
    if (key === 'node') return;
    if (key === 'children') {
      result[key] = value;
      return;
    }

    // Strictly validate against whitelist of allowed props to prevent injection
    if (ALLOWED_PROPS.has(key)) {
      result[key] = parseProp(value);
    }
  });
  return result as T;
}
