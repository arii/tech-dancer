import type { SchedulePreset } from '../data/californiaEvents';
import type { ScheduleSession } from '../services/liveScheduleExtractor';

const escapeText = (value: string) => value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/[,;]/g, '\\$&');
const calendarTime = (value: string) => value.replace(/[-:]/g, '') + '00';

function fold(line: string) {
  const encoder = new TextEncoder();
  let length = 0;
  let result = '';
  for (const character of line) {
    const bytes = encoder.encode(character).length;
    if (length + bytes > 75) {
      result += '\r\n ';
      length = 1;
    }
    result += character;
    length += bytes;
  }
  return result;
}

async function stableUID(id: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(id));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('') + '@boomtick.blog';
}

async function formatEvents(entries: { id: string; properties: string[] }[]) {
  const stamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, '');
  const events = await Promise.all(entries.map(async ({ id, properties }) => [
    'BEGIN:VEVENT',
    'UID:' + await stableUID(id),
    'DTSTAMP:' + stamp,
    ...properties,
    'END:VEVENT',
  ]));
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BoomTick//WCS Navigator//EN', ...events.flat(), 'END:VCALENDAR', ''].map(fold).join('\r\n');
}

export function formatCalendar(sessions: ScheduleSession[]) {
  return formatEvents(sessions.map(session => ({ id: session.id, properties: [
    'DTSTART:' + calendarTime(session.start),
    ...(session.end ? ['DTEND:' + calendarTime(session.end)] : []),
    'SUMMARY:' + escapeText(session.title),
    ...(session.room ? ['LOCATION:' + escapeText(session.room)] : []),
    'DESCRIPTION:' + escapeText([session.type, session.division].filter(Boolean).join(' / ')),
  ] })));
}

export function formatPresetCalendar(preset: SchedulePreset) {
  const end = new Date(preset.lastDate);
  end.setUTCDate(end.getUTCDate() + 1);
  return formatEvents([{ id: preset.id, properties: [
    'DTSTART;VALUE=DATE:' + preset.startDate.replace(/-/g, ''),
    'DTEND;VALUE=DATE:' + end.toISOString().slice(0, 10).replace(/-/g, ''),
    'SUMMARY:' + escapeText(preset.name),
    'LOCATION:' + escapeText(preset.location),
    'DESCRIPTION:' + escapeText(preset.note),
    'URL:' + preset.source,
  ] }]);
}

export function downloadScheduleFile(content: string, filename: string, mime: string) {
  const url = URL.createObjectURL(new Blob([content], { type: mime + ';charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
