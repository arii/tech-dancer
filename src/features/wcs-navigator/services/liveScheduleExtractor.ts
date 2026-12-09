export interface ScheduleSession {
  id: string;
  title: string;
  start: string;
  end?: string;
  room: string;
  division: string;
  type: string;
}

const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const time = String.raw`\d{1,2}(?::\d{2})?\s*[ap]\.?m\.?|\d{1,2}:\d{2}`;
const timeRange = new RegExp('^(' + time + String.raw`|\d{1,2})(?:\s*[-–—]\s*(` + time + String.raw`))?(?=\s|[|,;]|$)`, 'i');

function readDate(line: string) {
  const text = line.replace(/^(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)[\s,]+/i, '');
  const iso = text.match(/^\d{4}-\d{2}-\d{2}\b/);
  const written = text.match(/^([a-z]+)\.?\s+(\d{1,2})(?:st|nd|rd|th)?[\s,]+(\d{4})\b/i);
  const month = written ? months.findIndex(name => name === written[1].toLowerCase() || name.slice(0, 3) === written[1].toLowerCase()) : -1;
  const date = iso?.[0] ?? (written && month >= 0
    ? [written[3], String(month + 1).padStart(2, '0'), written[2].padStart(2, '0')].join('-') : '');
  if (!date) return undefined;
  const stamp = new Date(date + 'T00:00:00Z');
  if (!Number.isFinite(stamp.valueOf()) || stamp.toISOString().slice(0, 10) !== date) {
    throw new Error('Invalid schedule date: ' + date);
  }
  return { date, rest: text.slice((iso?.[0] ?? written?.[0] ?? '').length).replace(/^[\s|,:;–—]+/, '') };
}

function readTime(input: string, inheritedMeridiem?: string) {
  const parts = input.toLowerCase().replace(/[.\s]/g, '').match(/^(\d{1,2})(?::(\d{2}))?([ap]m)?$/);
  if (!parts) return undefined;
  const hours = Number(parts[1]);
  const minutes = Number(parts[2] ?? 0);
  const meridiem = parts[3] ?? (hours <= 12 ? inheritedMeridiem : undefined);
  if (minutes > 59 || (meridiem ? hours < 1 || hours > 12 : hours > 23 || !parts[2])) return undefined;
  return (meridiem ? hours % 12 + (meridiem === 'pm' ? 12 : 0) : hours) * 60 + minutes;
}

function dateTime(date: string, minutes: number) {
  return new Date(Date.parse(date + 'T00:00:00Z') + minutes * 60_000).toISOString().slice(0, 16);
}

function classify(title: string) {
  if (/jack\s*(?:&|and)\s*jill|strictly|prelims?|finals?|competition|contest/i.test(title)) return 'Competition';
  if (/workshop|intensive|class|lesson/i.test(title)) return 'Workshop';
  if (/social|party|open dancing/i.test(title)) return 'Social';
  return 'Other';
}

export function parseSchedule(text: string) {
  const sessions = new Map<string, ScheduleSession>();
  const skipped: string[] = [];
  let date = '';
  for (const original of text.split(/\r?\n/)) {
    let line = original.trim().replace(/^[-•]\s+/, '');
    const heading = readDate(line);
    if (heading) {
      date = heading.date;
      line = heading.rest;
    } else if (/^(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\s*:?$/i.test(line)) {
      date = '';
    }
    const range = line.match(timeRange);
    if (!range) continue;
    const end = range[2] ? readTime(range[2]) : undefined;
    const suffix = range[2]?.toLowerCase().replace(/[.\s]/g, '').match(/[ap]m$/)?.[0];
    let start = readTime(range[1], suffix);
    if (suffix && !/[ap]/i.test(range[1]) && start !== undefined && end !== undefined &&
      Number(range[1].split(':')[0]) <= 12 && (end - start + 1440) % 1440 > 720) {
      start = (start + 720) % 1440;
    }
    const [title, room = '', division = '', type = ''] = line.slice(range[0].length)
      .replace(/^[\s|,;–—-]+/, '').split(/\s*(?:\||\t)\s*/);
    if (!date || !title || start === undefined || (range[2] && end === undefined)) {
      skipped.push(original.trim());
      continue;
    }
    const startDateTime = dateTime(date, start);
    const id = [startDateTime, title, room, division].join('|');
    sessions.set(id, {
      id, title, room, division: division || title.match(/\b(newcomer|novice|intermediate|advanced|all star|champions?)\b/i)?.[0] || '',
      type: type || classify(title), start: startDateTime,
      end: end === undefined || end === start ? undefined : dateTime(date, end + (end < start ? 1440 : 0)),
    });
  }
  if (!sessions.size) throw new Error('No dated sessions found. Include a full date, a start time, and a title for each session.');
  return { sessions: [...sessions.values()].sort((a, b) => a.start.localeCompare(b.start)), skipped };
}
