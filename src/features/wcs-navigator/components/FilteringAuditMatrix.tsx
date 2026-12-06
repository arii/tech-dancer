import { useState, useMemo } from 'react';
import { Box, Stack, Grid, Text } from '@/layouts/Primitives';
import { AuditSession } from '../types';
import AuditSessionCard from './audit-matrix/AuditSessionCard';
import AuditTabBar, { type AuditTab } from './audit-matrix/AuditTabBar';
import { DEFAULT_SESSIONS } from './audit-matrix/defaultSessions';

export interface FilteringAuditMatrixProps {
  sessions?: AuditSession[];
  className?: string;
}

export const FilteringAuditMatrix: React.FC<FilteringAuditMatrixProps> = ({
  sessions = DEFAULT_SESSIONS,
  className,
}) => {
  // Default to 'included' so only matched sessions are visible by default
  const [activeTab, setActiveTab] = useState<AuditTab>('included');

  const includedSessions = useMemo(
    () => sessions.filter((s) => s.status === 'included'),
    [sessions]
  );
  const filteredSessions = useMemo(
    () => sessions.filter((s) => s.status === 'filtered'),
    [sessions]
  );

  const displayedSessions = useMemo(() => {
    if (activeTab === 'included') return includedSessions;
    if (activeTab === 'filtered') return filteredSessions;
    return sessions;
  }, [activeTab, sessions, includedSessions, filteredSessions]);

  return (
    <Stack gap={4} className={`w-full min-w-0 ${className || ''}`}>
      <Box display="flex" align="center" justify="between" wrap gap={2} className="min-w-0">
        <Stack gap={1} className="min-w-0">
          <Box as="h3" className="text-base sm:text-lg font-bold text-text-main break-words">
            Your Workshops &amp; Schedule
          </Box>
          <Box as="p" className="text-xs text-text-dim break-words">
            Personalized workshop recommendations, division calls, and social dance times tailored to your profile
          </Box>
        </Stack>
      </Box>

      <AuditTabBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        counts={{ included: includedSessions.length, filtered: filteredSessions.length, all: sessions.length }}
      />

      {/* Session Cards Grid (Single-column on mobile default, 2-cols on md) */}
      {displayedSessions.length > 0 ? (
        <Grid cols={{ default: 1, md: 2 }} gap={4} className="min-w-0">
          {displayedSessions.map((session) => (
            <AuditSessionCard key={session.id} session={session} showStatusTag={activeTab === 'all'} />
          ))}
        </Grid>
      ) : (
        <Box padding={8} textAlign="center" surface="surface" radius="lg" border className="border-line">
          <Text size="sm" color="dim">
            No sessions match the selected tab filter.
          </Text>
        </Box>
      )}
    </Stack>
  );
};
