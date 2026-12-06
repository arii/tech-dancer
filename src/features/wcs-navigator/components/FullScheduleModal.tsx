import React, { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { Box, Stack, Text, Button } from '@/layouts/Primitives';
import { AuditSession } from '../types';
import { X, Check } from 'lucide-react';
import { Icon } from '@/components/ui/Icon';
import { useScrollLock } from '@/hooks/useScrollLock';
import ScheduleFilterBar, { type ScheduleDay } from './ScheduleFilterBar';
import ScheduleSessionRow from './ScheduleSessionRow';

export interface FullScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: AuditSession[];
  onToggleSession: (sessionId: string) => void;
  eventName?: string;
}

export const FullScheduleModal: React.FC<FullScheduleModalProps> = ({
  isOpen,
  onClose,
  sessions,
  onToggleSession,
  eventName = 'Event Schedule',
}) => {
  const [activeDay, setActiveDay] = useState<ScheduleDay>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSessions = useMemo(() => {
    return sessions.filter((s) => {
      const matchesDay =
        activeDay === 'all' ||
        (activeDay === 'thursday' && s.time.toLowerCase().includes('thu')) ||
        (activeDay === 'friday' && s.time.toLowerCase().includes('fri')) ||
        (activeDay === 'saturday' && s.time.toLowerCase().includes('sat')) ||
        (activeDay === 'sunday' && s.time.toLowerCase().includes('sun'));

      const matchesSearch =
        !searchQuery.trim() ||
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.decisionBadge.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesDay && matchesSearch;
    });
  }, [sessions, activeDay, searchQuery]);

  useScrollLock(isOpen);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <Box
      role="dialog"
      aria-modal="true"
      aria-labelledby="full-schedule-title"
      position="fixed"
      inset
      zIndex={50}
      display="flex"
      align="center"
      justify="center"
      padding={{ base: 4, sm: 6, md: 8 }}
      className="bg-surface/90 backdrop-blur-xl animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <Stack
        direction="col"
        width="full"
        maxWidth="4xl"
        maxHeight="full"
        surface="surface"
        border
        radius="2xl"
        shadow="standard"
        overflow="hidden"
        marginY="auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <Box
          display="flex"
          align="center"
          justify="between"
          padding={4}
          border="b"
          borderColor="line"
          surface="alt"
          shrink={0}
        >
          <Stack gap={0.5}>
            <Text id="full-schedule-title" weight="font-bold" size="base" color="main">
              Full Event Timetable &amp; Schedule Customizer
            </Text>
            <Text size="xs" color="dim">
              {eventName} • Click any item to add or remove from your personal itinerary.
            </Text>
          </Stack>

          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            aria-label="Close schedule browser"
            className="text-text-dim hover:text-white"
          >
            <Icon icon={X} size="sm" />
          </Button>
        </Box>

        <ScheduleFilterBar
          activeDay={activeDay}
          onDayChange={setActiveDay}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Sessions Scrollable Feed */}
        <Box flex={1} overflow="auto" padding={4} className="min-h-0 overscroll-contain">
          {filteredSessions.length === 0 ? (
            <Box padding={8} textAlign="center">
              <Text size="sm" color="dim">
                No sessions match your active day and search query.
              </Text>
            </Box>
          ) : (
            <Stack gap={2.5} width="full">
              {filteredSessions.map((session) => (
                <ScheduleSessionRow key={session.id} session={session} onToggleSession={onToggleSession} />
              ))}
            </Stack>
          )}
        </Box>

        {/* Modal Footer */}
        <Box
          display="flex"
          align="center"
          justify="between"
          padding={4}
          border="t"
          borderColor="line"
          surface="alt"
          shrink={0}
        >
          <Text size="xs" color="dim" variant="mono">
            {sessions.filter((s) => s.status === 'included').length} of {sessions.length} sessions active in your itinerary
          </Text>

          <Button variant="primary" size="sm" onClick={onClose}>
            <Stack direction="row" align="center" gap={1.5}>
              <Icon icon={Check} size="sm" />
              <span>Done Customizing</span>
            </Stack>
          </Button>
        </Box>
      </Stack>
    </Box>,
    document.body
  );
};
