import { Box, Stack, Grid, Text } from '@/layouts/Primitives';
import { cardVariants } from '@/lib/variants';
import type { Improvement } from '@/features/ux-auditor/useUXAuditor';
import CopyPromptButton from './CopyPromptButton';
import SeverityBadge from './SeverityBadge';

export interface FindingItem extends Improvement {
  id: string;
  viewportName: string;
}

export interface FindingsTableProps {
  items: FindingItem[];
}

/** Compact matrix of findings: component, viewport, severity, issue and fix. */
const FindingsTable = ({ items }: FindingsTableProps) => (
  <Box className={cardVariants({ overflow: 'hidden' })}>
    <Box overflow="auto">
      <Stack gap={0} width="full">
        {/* Header */}
        <Grid cols={12} gap={2} padding={3} border="b" surface="muted">
          <Box span={3}>
            <Text variant="mono" size="xs" color="dim" uppercase weight="font-bold">Component</Text>
          </Box>
          <Box span={2}>
            <Text variant="mono" size="xs" color="dim" uppercase weight="font-bold">Viewport</Text>
          </Box>
          <Box span={2}>
            <Text variant="mono" size="xs" color="dim" uppercase weight="font-bold">Severity</Text>
          </Box>
          <Box span={2}>
            <Text variant="mono" size="xs" color="dim" uppercase weight="font-bold">Issue</Text>
          </Box>
          <Box span={3}>
            <Text variant="mono" size="xs" color="dim" uppercase weight="font-bold">Fix</Text>
          </Box>
        </Grid>

        {/* Rows */}
        {items.length === 0 ? (
          <Box padding={8} display="flex" align="center" justify="center">
            <Text variant="sans" size="xs" color="dim">
              No UX findings recorded for this viewport filter.
            </Text>
          </Box>
        ) : (
          items.map(item => (
            <Grid key={item.id} cols={12} gap={2} padding={3} border="b" className="hover:bg-surface-alt/50 transition-colors">
              <Box span={3}>
                <Text variant="sans" size="xs" weight="font-bold" color="main">
                  {item.element}
                </Text>
              </Box>
              <Box span={2}>
                <Text variant="mono" size="xs" color="dim">
                  {item.viewportName}
                </Text>
              </Box>
              <Box span={2}>
                <SeverityBadge severity={item.severity} />
              </Box>
              <Box span={2}>
                <Text variant="sans" size="xs" color="dim" className="break-words">
                  {item.issue}
                </Text>
              </Box>
              <Box span={3}>
                <Stack gap={1}>
                  <Text variant="sans" size="xs" weight="font-medium" color="main" className="break-words">
                    {item.suggestion}
                  </Text>
                  {item.element === "Manual Audit Required" && (
                    <CopyPromptButton suggestion={item.suggestion} />
                  )}
                </Stack>
              </Box>
            </Grid>
          ))
        )}
      </Stack>
    </Box>
  </Box>
);

export default FindingsTable;
