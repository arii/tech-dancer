import { Stack } from '@/layouts/Primitives';
import type { AuditSession, ThemeDressCode } from '../../types';
import { FlightBufferTimeline } from '../FlightBufferTimeline';
import DayPanel from './DayPanel';

export interface DayFeedProps {
  sessionsByDay: Record<'thursday' | 'friday' | 'saturday' | 'sunday' | 'other', AuditSession[]>;
  themesByDay: Record<'thursday' | 'friday' | 'saturday' | 'sunday', ThemeDressCode | undefined>;
  activeEventName: string;
  onToggleSession: (id: string) => void;
}

/** Unified day-by-day feed of the user's itinerary. */
const DayFeed = ({ sessionsByDay, themesByDay, activeEventName, onToggleSession }: DayFeedProps) => (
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

export default DayFeed;
