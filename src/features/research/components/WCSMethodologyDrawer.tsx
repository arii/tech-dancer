import { useState } from 'react';
import { ShieldCheck, ChevronDown, ChevronUp, Zap, CheckCircle2 } from 'lucide-react';
import { Box, Stack, Text, Grid } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';

/** Expandable methodology & architecture drawer. */
const WCSMethodologyDrawer = () => {
  const [isMethodologyOpen, setIsMethodologyOpen] = useState(false);

  return (
      <Box border radius="xl" surface="default" className="overflow-hidden">
        <Box
          as="button"
          type="button"
          padding={4}
          width="full"
          display="flex"
          align="center"
          justify="between"
          onClick={() => setIsMethodologyOpen(!isMethodologyOpen)}
          className="text-left hover:bg-line/20 motion-safe:transition-colors"
          aria-expanded={isMethodologyOpen}
          aria-controls="methodology-drawer-content"
          data-testid="methodology-drawer-toggle"
        >
          <Box display="flex" align="center" gap={3}>
            <ShieldCheck className="w-5 h-5 text-accent shrink-0" />
            <Text variant="mono" size="xs" weight="font-bold" uppercase tracking="wider">
              View Data Integrity & Architecture Specs
            </Text>
          </Box>
          {isMethodologyOpen ? (
            <ChevronUp className="w-5 h-5 text-dim shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-dim shrink-0" />
          )}
        </Box>

        {isMethodologyOpen && (
          <Box id="methodology-drawer-content" className="border-t" padding={6} surface="muted">
            <Grid cols={{ base: 1, md: 3 }} gap={6}>
              <Stack gap={2}>
                <Box display="flex" align="center" gap={2}>
                  <Icon icon={Zap} size="sm" color="accent" />
                  <Text weight="font-bold" size="xs" uppercase tracking="widest" color="accent">Safe Access</Text>
                </Box>
                <Text size="xs" color="dim">
                  Asynchronous extraction with intentional delays and zero-impact rate-limiting to protect origin host server performance.
                </Text>
              </Stack>
              <Stack gap={2}>
                <Box display="flex" align="center" gap={2}>
                  <Icon icon={ShieldCheck} size="sm" color="accent" />
                  <Text weight="font-bold" size="xs" uppercase tracking="widest" color="accent">Public Data Integrity</Text>
                </Box>
                <Text size="xs" color="dim">
                  Strictly indexing public scoring data for aggregate research and statistical trend modeling across division tiers.
                </Text>
              </Stack>
              <Stack gap={2}>
                <Box display="flex" align="center" gap={2}>
                  <Icon icon={CheckCircle2} size="sm" color="accent" />
                  <Text weight="font-bold" size="xs" uppercase tracking="widest" color="accent">Dual-ID Verification</Text>
                </Box>
                <Text size="xs" color="dim">
                  We verify score fidelity across multiple data points (Result IDs, Dancer IDs, and Event URLs) to maintain zero false positives.
                </Text>
              </Stack>
            </Grid>
          </Box>
        )}
      </Box>
  );
};

export default WCSMethodologyDrawer;
