import { useState } from 'react';

import { Box, Stack } from '@/layouts/Primitives';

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
const fieldClass = 'min-h-11 rounded border border-line bg-surface px-3';

export const ScheduleResults = ({ sessions, picks, buffer, onPick, onBuffer, onCalendar, onMarkdown }: ScheduleResultsProps) => {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('');
  const types = [...new Set(sessions.map(session => session.type))].sort();
  const shown = sessions.filter(session => (!type || session.type === type) &&
    [session.title, session.room, session.division, session.start].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  const arrival = picks[0] && new Date(Date.parse(picks[0].start + ':00Z') - buffer * 60_000).toISOString().slice(0, 16);
  return (
    <Stack as="section" gap={4} aria-label="Extracted sessions">
      <h2 className="text-xl font-semibold">Choose sessions</h2>
      <Stack direction="row" wrap gap={3}>
        <Stack as="label" gap={1}>
          Search title, room, division or date
          <input className={fieldClass} value={query} onChange={event => setQuery(event.target.value)} />
        </Stack>
        <Stack as="label" gap={1}>
          Session type
          <select className={fieldClass} value={type} onChange={event => setType(event.target.value)}>
            <option value="">All types</option>
            {types.map(value => <option key={value}>{value}</option>)}
          </select>
        </Stack>
      </Stack>
      {!shown.length && <p>No matching sessions.</p>}
      <Stack as="ul" gap={2}>
        {shown.map(session => (
          <li key={session.id}>
            <Stack as="label" direction="row" align="start" gap={3} padding={3} className="min-h-11 cursor-pointer rounded border border-line">
              <Box as="span" marginTop={1}>
                <input type="checkbox" checked={picks.some(pick => pick.id === session.id)} onChange={() => onPick(session.id)} />
              </Box>
              <span className="min-w-0 break-words">
                <strong>{session.title}</strong>
                <span className="block text-sm text-text-dim">
                  {[localTime(session.start), session.end && 'to ' + localTime(session.end), session.room, session.division, session.type].filter(Boolean).join(' · ')}
                </span>
              </span>
            </Stack>
          </li>
        ))}
      </Stack>
      <Stack as="section" gap={3} padding={4} className="rounded border border-line" aria-label="Your itinerary">
        <h2 className="font-semibold">Your itinerary ({picks.length} picked)</h2>
        <Stack as="label" width="fit" gap={1}>
          Arrival buffer (minutes)
          <input className={fieldClass + ' w-32'} type="number" min="0" max="1440" step="1" value={buffer}
            onChange={event => onBuffer(Math.max(0, Math.min(1440, Math.trunc(Number(event.target.value) || 0))))} />
        </Stack>
        <p>{arrival ? 'Arrive by ' + localTime(arrival) + ' (event local time)' : 'Pick a session to calculate when to arrive.'}</p>
        <p className="text-sm text-text-dim">Calendar times use the event’s local clock without a time zone. Check your calendar’s time zone before importing.</p>
        <Stack direction="row" wrap gap={3}>
          <button type="button" className={fieldClass} disabled={!picks.length} onClick={onCalendar}>Download .ics</button>
          <button type="button" className={fieldClass} disabled={!picks.length} onClick={onMarkdown}>Download Markdown</button>
        </Stack>
      </Stack>
    </Stack>
  );
};
