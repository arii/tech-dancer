import type { ChangeEvent } from 'react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import type { AuditSession } from '@/features/wcs-navigator/types';

export interface FilteringAuditTabProps {
  filterQuery: string;
  setFilterQuery: (q: string) => void;
  filteredSessionList: AuditSession[];
  totalSessions: number;
}

const FilteringAuditTab = ({
  filterQuery,
  setFilterQuery,
  filteredSessionList,
  totalSessions,
}: FilteringAuditTabProps) => {
  return (
    <Stack gap={3} width="full" className="animate-in fade-in duration-150">
      <Box display="flex" align="center" justify="between" gap={3} flexWrap="wrap">
        <Box
          as="input"
          type="text"
          placeholder="Search audit sessions or rule justifications..."
          value={filterQuery}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setFilterQuery(e.target.value)}
          paddingX={3}
          paddingY={1.5}
          radius="lg"
          maxWidth="sm"
          width="full"
          border
          className="bg-surface border-line/60 text-xs font-mono text-white placeholder-text-dim/60 focus:outline-none focus:border-brand-cyan"
        />
        <Text size="xs" color="dim" variant="mono">
          Showing {filteredSessionList.length} of {totalSessions} evaluated sessions
        </Text>
      </Box>

      <Box radius="xl" border className="bg-surface/40 border-line/50 overflow-hidden max-h-80 overflow-y-auto">
        {filteredSessionList.length === 0 ? (
          <Box padding={6} textAlign="center">
            <Text size="xs" color="dim" variant="mono">
              No sessions match filter query &quot;{filterQuery}&quot;
            </Text>
          </Box>
        ) : (
          <Stack gap={0}>
            {filteredSessionList.map((session, idx) => (
              <Box
                key={session.id}
                padding={3}
                className={`text-xs font-mono ${idx > 0 ? 'border-t border-line/30' : ''} ${
                  session.status === 'included' ? 'bg-brand-cyan/10' : 'bg-error/10'
                }`}
              >
                <Box display="flex" align="start" justify="between" gap={2}>
                  <Stack gap={0.5} minWidth={0}>
                    <Text as="span" weight="font-bold" color="main">{session.title}</Text>
                    <Text size="xs" color="dim">
                      🕒 {session.time} • 📍 {session.location}
                    </Text>
                  </Stack>
                  <Box
                    as="span"
                    paddingX={2}
                    paddingY={0.5}
                    radius="md"
                    shrink={0}
                    border
                    className={`text-xs font-bold ${
                      session.status === 'included'
                        ? 'bg-brand-green/20 text-brand-green border-brand-green/30'
                        : 'bg-error/20 text-error border-error/30'
                    }`}
                  >
                    {session.status === 'included' ? '✅ Included' : '⛔ Filtered Out'}
                  </Box>
                </Box>
                <Box marginTop={1} padding={1.5} radius="md" className="text-xs text-text-dim/90 bg-white/5">
                  <Text as="strong" className="text-white/80">Rule Reason:</Text> {session.justification}
                </Box>
              </Box>
            ))}
          </Stack>
        )}
      </Box>
    </Stack>
  );
};

export default FilteringAuditTab;
