import { NavLink } from 'react-router-dom';
import { Box, Grid, Text } from '@/layouts/Primitives';

const TOPICS = [
  { label: "Travel & packing", href: "/blog?category=Travel" },
  { label: "Gear & outfits", href: "/blog?category=Gear" },
  { label: "Competition & practice", href: "/blog?category=Guide" },
];

export function TopicGrid() {
  return (
    <Box as="section" width="full" maxWidth="full" minWidth={0}>
      <Text as="h2" variant="headline" size="2xl" weight="font-black" marginBottom={3}>
        Explore by topic
      </Text>
      <Grid cols={{ base: 1, sm: 3 }} gap={{ base: 2, sm: 4 }}>
        {TOPICS.map(({ label, href }) => (
          <Box
            key={label}
            as={NavLink}
            to={href}
            padding={4}
            radius="md"
            border
            surface="default"
            className="hover:bg-surface-alt transition-colors"
          >
            <Text variant="body" size="base" weight="font-bold">{label}</Text>
          </Box>
        ))}
      </Grid>
    </Box>
  );
}
