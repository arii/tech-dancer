import { ActionButton } from '@/components/ui/ActionButton';
import { HOME_HEADING } from '@/config/route-metadata';
import { HOME_CALL_TO_ACTION } from '@/config/site-brand';
import { Stack, Text, Box } from '@/layouts/Primitives';

export function HeroSection() {
  return (
    <Stack
      as="section"
      align="start"
      justify="center"
      overflow="hidden"
      position="relative"
      width="full"
      maxWidth="full"
      minWidth={0}
      gap={0}
      className="hero-section"
      aria-label="Site hero"
    >
      {/* Bottom Fade Gradient for better contrast with the site background */}
      <Box
        position="absolute"
        inset="bottom"
        height={0}
        zIndex={5}
        className="hero-bottom-gradient"
        aria-hidden="true"
      />

      {/* Content sits above the bottom gradient via z-index. Set pointer-events-none on decorative elements to prevent interception of Global Search clicks in tests. */}
      <Stack
        position="relative"
        zIndex={10}
        align="start"
        gap={0}
        paddingTop={{ base: 2, lg: 8 }}
        paddingBottom={{ base: 0, lg: 0 }}
        maxWidth="screen-xl"
        marginX={{ base: 0, xl: "auto" }}
      >
        {/* Visual-style Headline - Editorial Serif with Balanced Visual Weight */}
        <Stack
          as="h1"
          marginTop={{ base: 2, lg: 6 }}
          align="start"
          gap={0}
          width="full"
          maxWidth="full"
          opacity={0}
          pointerEvents="auto"
          className="hero-headline-anim"
        >
          <Text
            as="span"
            variant="hero"
            color="white"
            size={{ base: "3xl", md: "5xl", lg: "6xl" }}
            display="block"
          >
            {HOME_HEADING[0]}
          </Text>
          {' '}
          <Text
            as="span"
            variant="hero"
            size={{ base: "4xl", md: "6xl", lg: "7xl" }}
            display="block"
          >
            <span className="hero-accent-color">{HOME_HEADING[1]}</span>
          </Text>
        </Stack>

        {/* Tagline with Vertical Accent Bar */}
        <Stack
          direction="row"
          align="stretch"
          gap={5}
          marginTop={{ base: 1, lg: 4 }}
          maxWidth="2xl"
          opacity={0}
          className="hero-tagline-anim"
        >
          <Box
            width="0.5"
            className="bg-white/20 shrink-0"
            aria-hidden="true"
          />
          <Text
            as="p"
            variant="body"
            weight="font-normal"
            align="left"
            size={{ base: "sm", md: "lg", lg: "xl" }}
            className="hero-tagline-text"
          >
            The west coast swing dancer's guide to gear, travel, and better dance weekends.
          </Text>
        </Stack>
        <ActionButton
          as="a"
          href={HOME_CALL_TO_ACTION.href}
          marginTop={5}
          paddingX={4}
          paddingY={3}
          radius="md"
          className="normal-case focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          {HOME_CALL_TO_ACTION.label}
        </ActionButton>
      </Stack>
    </Stack>
  );
}
