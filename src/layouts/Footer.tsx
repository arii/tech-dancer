import { Link } from 'react-router-dom';
import { DISCLOSURE_TEXT } from '@/lib/affiliateLinks';
import { FOOTER_LINKS } from '@/config/footer';
import { Box, Stack, Text } from '@/layouts/Primitives';

export function Footer() {
  return (
    <Box as="footer" marginTop={12} width="full" minWidth={0} paddingY={6} border="t">
      <Stack gap={3} minWidth={0}>
        <Stack as="nav" aria-label="Footer" direction="row" gap={4} wrap minWidth={0}>
          {FOOTER_LINKS.map(({ label, path }) => (
            <Text key={path} as={Link} to={path} size="sm" color="main" className="underline">
              {label}
            </Text>
          ))}
        </Stack>
        <Text as="p" size="sm" color="dim" leading="relaxed" className="max-w-prose">{DISCLOSURE_TEXT}</Text>
      </Stack>
    </Box>
  );
}
