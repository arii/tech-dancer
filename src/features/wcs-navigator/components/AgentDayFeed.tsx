import { useMemo } from 'react';
import { Stack } from '@/layouts/Primitives';
import type { AuditSession, ThemeDressCode } from '../types';
import { FlightBufferTimeline } from './FlightBufferTimeline';
import DayPanel from './DayPanel';

export interface AgentDayFeedProps {
  sessions: AuditSession[];
  themes?: ThemeDressCode[];
  activeEventName: string;
  onToggleSession: (id: string) => void;
}

/** Day-by-day itinerary: one panel per festival day, plus any sessions with no recognised day. */
const AgentDayFeed = ({ sessions, themes, activeEventName, onToggleSession }: AgentDayFeedProps) => {
  const sessionsByDay = useMemo(() => {
    const thursday = sessions.filter((s) => s.time.toLowerCase().includes('thu'));
    const friday = sessions.filter((s) => s.time.toLowerCase().includes('fri'));
    const saturday = sessions.filter((s) => s.time.toLowerCase().includes('sat'));
    const sunday = sessions.filter((s) => s.time.toLowerCase().includes('sun'));
    const other = sessions.filter((s) => {
      const t = s.time.toLowerCase();
      return !t.includes('thu') && !t.includes('fri') && !t.includes('sat') && !t.includes('sun');
    });

    return { thursday, friday, saturday, sunday, other };
  }, [sessions]);

  const themesByDay = useMemo(() => {
    const rawThemes = themes || [];
    const thursday = rawThemes.find((t) => t.day.toLowerCase().includes('thu'));
    const friday = rawThemes.find((t) => t.day.toLowerCase().includes('fri'));
    const saturday = rawThemes.find((t) => t.day.toLowerCase().includes('sat'));
    const sunday = rawThemes.find((t) => t.day.toLowerCase().includes('sun'));

    return { thursday, friday, saturday, sunday };
  }, [themes]);

  return (
    <Stack gap={6} width="full">
      {(sessionsByDay.thursday.length > 0 || themesByDay.thursday) && (
        <DayPanel
          title="Thursday — Early Arrivals &amp; Pre-Party"
          label="Day 0"
          sessions={sessionsByDay.thursday}
          theme={themesByDay.thursday}
          onToggleSession={onToggleSession}
        />
      )}
      <DayPanel
        title="Friday — Arrival, Warmup &amp; Prelims"
        label="Day 1"
        sessions={sessionsByDay.friday}
        theme={themesByDay.friday}
        onToggleSession={onToggleSession}
        emptyMessage={'No Friday sessions currently in your itinerary. Use "View All Schedule" to add sessions.'}
      >
        <FlightBufferTimeline activeEventName={activeEventName} />
      </DayPanel>
      <DayPanel
        title="Saturday — Daytime Workshops &amp; Champions Gala"
        label="Day 2"
        sessions={sessionsByDay.saturday}
        theme={themesByDay.saturday}
        onToggleSession={onToggleSession}
        emptyMessage={'No Saturday sessions currently in your itinerary. Use "View All Schedule" to add sessions.'}
      />
      <DayPanel
        title="Sunday — Intensive Masterclasses &amp; Survivor Social"
        label="Day 3"
        sessions={sessionsByDay.sunday}
        theme={themesByDay.sunday}
        onToggleSession={onToggleSession}
        emptyMessage={'No Sunday sessions currently in your itinerary. Use "View All Schedule" to add sessions.'}
      />
      {sessionsByDay.other.length > 0 && (
        <DayPanel
          title="Other Scheduled Sessions"
          label="Additional"
          sessions={sessionsByDay.other}
          onToggleSession={onToggleSession}
        />
      )}
    </Stack>
  );
};

export default AgentDayFeed;
