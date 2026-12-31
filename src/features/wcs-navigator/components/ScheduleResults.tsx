import { useState } from 'react';
import { Box, Button, Stack, Text } from '@/layouts/Primitives';
import type { ScheduleSession } from '../services/liveScheduleExtractor';

export interface ScheduleResultsProps {
  sessions: ScheduleSession[];
  picks: ScheduleSession[];
  buffer: number;
  onPick: (id: string) => void;
  onBuffer: (minutes: number) => void;
  onCalendar: () => void;
  onMarkdown: () => void;
}

const localTime = (time: string) => time.replace('T', ' · ');
const fieldClass = 'min-h-11 w-full min-w-0 rounded-md border border-line bg-surface px-3 py-2 text-sm text-text-main placeholder:text-text-dim focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 disabled:cursor-not-allowed disabled:opacity-60';

export const ScheduleResults = ({ sessions, picks, buffer, onPick, onBuffer, onCalendar, onMarkdown }: ScheduleResultsProps) => {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('');
  const types = [...new Set(sessions.map(session => session.type))].sort();
  const shown = sessions.filter(session => (!type || session.type === type) &&
    [session.title, session.room, session.division, session.start].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  const arrival = picks[0] && new Date(Date.parse(picks[0].start + ':00Z') - buffer * 60_000).toISOString().slice(0, 16);

  return (
    <Stack as="section" gap={4} minWidth={0} aria-label="Extracted sessions">
      <Text as="h2" variant="headline" size="xl" weight="font-bold" color="main">Choose sessions</Text>
      <Stack direction={{ base: 'col', sm: 'row' }} wrap gap={3} width="full" minWidth={0}>
        <Stack as="label" gap={2} width="full" minWidth={0} className="sm:max-w-md">
          <Text variant="label" size="sm" color="main" weight="font-bold">Search title, room, division or date</Text>
          <input aria-label="Search title, room, division or date" className={fieldClass} value={query} onChange={event => setQuery(event.target.value)} />
        </Stack>
        <Stack as="label" gap={2} width="full" minWidth={0} className="sm:max-w-xs">
          <Text variant="label" size="sm" color="main" weight="font-bold">Session type</Text>
          <select aria-label="Session type" className={fieldClass} value={type} onChange={event => setType(event.target.value)}>
            <option value="">All types</option>
            {types.map(value => <option key={value}>{value}</option>)}
          </select>
        </Stack>
      </Stack>
      {!shown.length && <Text as="p" size="sm" color="dim">No matching sessions.</Text>}
      <Stack as="ul" gap={2} width="full" minWidth={0}>
        {shown.map(session => (
          <Box as="li" key={session.id} minWidth={0}>
            <Stack as="label" direction="row" align="start" gap={3} padding={3} width="full" minWidth={0} className="min-h-11 cursor-pointer rounded-md border border-line">
              <Box as="span" marginTop={1} shrink={0}>
                <input type="checkbox" className="h-4 w-4 accent-accent" checked={picks.some(pick => pick.id === session.id)} onChange={() => onPick(session.id)} />
              </Box>
              <Box as="span" flex={1} minWidth={0} className="min-w-0 [overflow-wrap:anywhere]">
                <Text as="strong" size="sm" color="main" weight="font-bold" className="block min-w-0 [overflow-wrap:anywhere]">{session.title}</Text>
                <Text as="span" size="sm" color="dim" className="block min-w-0 [overflow-wrap:anywhere]">
                  {[localTime(session.start), session.end && 'to ' + localTime(session.end), session.room, session.division, session.type].filter(Boolean).join(' · ')}
                </Text>
              </Box>
            </Stack>
          </Box>
        ))}
      </Stack>
      <Stack as="section" gap={3} padding={4} radius="md" border width="full" minWidth={0} aria-label="Your itinerary">
        <Text as="h2" variant="headline" size="base" weight="font-bold" color="main">Your itinerary ({picks.length} picked)</Text>
        <Stack as="label" width="full" maxWidth={{ base: 'full', sm: 'xs' }} gap={2} minWidth={0}>
          <Text variant="label" size="sm" color="main" weight="font-bold">Arrival buffer (minutes)</Text>
          <input aria-label="Arrival buffer (minutes)" className={fieldClass} type="number" min="0" max="1440" step="1" value={buffer}
            onChange={event => onBuffer(Math.max(0, Math.min(1440, Math.trunc(Number(event.target.value) || 0))))} />
        </Stack>
        <Text as="p" size="sm" color="dim" className="break-words">{arrival ? 'Arrive by ' + localTime(arrival) + ' (event local time)' : 'Pick a session to calculate when to arrive.'}</Text>
        <Text as="p" size="sm" color="dim" leading="relaxed">Calendar times use the event’s local clock without a time zone. Check your calendar’s time zone before importing.</Text>
        <Stack direction={{ base: 'col', sm: 'row' }} wrap gap={3} minWidth={0}>
          <Button type="button" variant="primary" width={{ base: 'full', sm: 'auto' }} disabled={!picks.length} onClick={onCalendar}>Download .ics</Button>
          <Button type="button" variant="outline" width={{ base: 'full', sm: 'auto' }} disabled={!picks.length} onClick={onMarkdown}>Download Markdown</Button>
        </Stack>
      </Stack>
    </Stack>
  );
};
