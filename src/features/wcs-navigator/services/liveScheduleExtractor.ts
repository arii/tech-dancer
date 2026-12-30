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
const weekdays = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const weekday = /^(sun|mon|tue|wed|thu|fri|sat)(?:s|nes|rs?|ur)?(?:day)?(?![a-z])[\s,.:–—-]*/i;
const clock = String.raw`\d{1,2}(?:[:.]\d{2})?(?:\s*[ap]\.?m\.?|[ap])|\d{1,2}[:.]\d{2}|noon|midnight`;
const separator = String.raw`\s*(?:[-–—|\t]|to|until|till)\s*`;
export const timeRange = new RegExp(String.raw`(?<![\w:.$/])(?:(\d{1,2})${separator}(${clock})|(${clock})(?:${separator}(${clock}))?)(?=[\s|,;:)/–—-]|$)`, 'i');
const lineBreak = String.raw`[ \t\r]*\n(?:[ \t\r]*\n)?[ \t]*`;
// PDF text often breaks "9:00 PM –" and "3:00 AM" onto separate lines.
const brokenRange = [
  new RegExp(String.raw`^([ \t]*(?:${clock}))[ \t]*[-–—]${lineBreak}(?=${clock})`, 'gim'),
  new RegExp(String.raw`^([ \t]*(?:${clock}))${lineBreak}(?=[-–—][ \t]*(?:${clock}))`, 'gim'),
];
const joinRanges = (text: string) => text.replace(brokenRange[0], '$1 – ').replace(brokenRange[1], '$1 ');
const rooms = /room|ballroom|salon|hall|studio|foyer|lobby|suite|terrace|pool|floor|lounge/i;
const numbered = /(?:room|salon|hall|studio|suite|floor|part|level|track|stage|group|day|no\.?|#)\s*$/i;

// "Salon 2 - 9am" numbers a room, and "Midnight Madness 11pm" starts at 11pm.
function findRange(line: string) {
  let range = line.match(timeRange);
  let from = 0;
  for (let tries = 0; range && tries < 3; tries++) {
    const [at, word] = [from + range.index!, /^(?:noon|midnight)$/i.test(range[0])];
    const skip = range[1] ? numbered.test(line.slice(0, at)) && range[1].length : word && /^\s+[a-z]/i.test(line.slice(at + range[0].length)) && range[0].length;
    const next = skip ? line.slice(at + skip).match(timeRange) : null;
    if (!skip || (word && !next)) return Object.assign(range, { index: at });
    [range, from] = [next, at + skip];
  }
  return range && Object.assign(range, { index: from + range.index! });
}

const isoDate = (year: string, month: number, day: string) => [year.padStart(4, '20'), String(month).padStart(2, '0'), day.padStart(2, '0')].join('-');

function readDate(line: string, firstDay?: string, opening = false) {
  const day = line.match(weekday);
  const text = day ? line.slice(day[0].length) : line;
  const year = firstDay?.slice(0, 4);
  const iso = text.match(/^\d{4}-\d{2}-\d{2}\b/);
  const written = text.match(/^([a-z]{3,})\.?\s+(\d{1,2})(?:st|nd|rd|th)?\b(?![:.]\d|\s*[ap]\.?m)(?:[\s,]+(\d{4})\b)?/i);
  const numeric = text.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{4}|\d{2}))?(?![\d/])/);
  // "1/2 Price Party" is a title: a bare numeric date carries a weekday, a year, or nothing wordy after it.
  const loose = numeric && !day && !numeric[3] && /^\s*[a-z]/i.test(text.slice(numeric[0].length));
  const month = written ? months.findIndex(name => name.startsWith(written[1].toLowerCase())) : -1;
  let date = iso?.[0] ?? '';
  let used = iso?.[0] ?? '';
  if (!date && written && month >= 0 && (written[3] ?? year)) {
    date = isoDate(written[3] ?? year ?? '', month + 1, written[2]);
    used = written[0];
  } else if (!date && numeric && !loose && (numeric[3] ?? year)) {
    date = isoDate(numeric[3] ?? year ?? '', Number(numeric[1]), numeric[2]);
    used = numeric[0];
  }
  // A yearless date long before the first day is next year; one just before it is a pre-party.
  if (date && !iso && firstDay && !(written?.[3] ?? numeric?.[3]) && Date.parse(firstDay) - Date.parse(date) > 180 * 86_400_000) {
    date = String(Number(year) + 1) + date.slice(4);
  }
  if (date) {
    const stamp = new Date(date + 'T00:00:00Z');
    if (!Number.isFinite(stamp.valueOf()) || stamp.toISOString().slice(0, 10) !== date) {
      if (iso) throw new Error('Invalid schedule date: ' + date);
      date = used = '';
    }
  }
  if (!date && !day) return undefined;
  if (!date && firstDay) {
    const start = Date.parse(firstDay + 'T00:00:00Z');
    const offset = (weekdays.indexOf(day![1].toLowerCase()) - new Date(start).getUTCDay() + 7) % 7;
    // A first heading one or two weekdays before the first day is a pre-party.
    date = new Date(start + (opening && offset >= 5 ? offset - 7 : offset) * 86_400_000).toISOString().slice(0, 10);
  }
  const rest = used || !/^[a-z]/i.test(text) ? text.slice(used.length) : line;
  return { date, rest: rest.replace(/^[\s|,:;–—-]+/, ''), named: rest === line && month < 0 && !numeric };
}

const headingWords = /^[a-z]+[\s,.:–—-]+(?:(?:schedule|night|evening|morning|afternoon|workshops?|competitions?|events?|classes|sessions?|day(?:\s*\d)?|late)\b[\s:–—-]*)*(?:\(.*\))?$/i;

// "Friday Night Showcase" or "Saturday passes on sale" is a title or a note, not a day heading.
function readHeading(line: string, firstDay: string | undefined, first: string, afterTime: boolean) {
  const heading = readDate(line, firstDay || first || undefined, !first);
  if (!heading || (heading.date && first && heading.date < first)) return undefined;
  return heading.named && (afterTime || timeRange.test(line) || !headingWords.test(line)) ? undefined : heading;
}

function readTime(input: string, inheritedMeridiem?: string) {
  const text = input.toLowerCase().replace(/(\d)\.(\d)/, '$1:$2').replace(/[.\s]/g, '').replace(/([ap])$/, '$1m');
  if (text === 'noon') return 720;
  if (text === 'midnight') return 0;
  const parts = text.match(/^(\d{1,2})(?::(\d{2}))?([ap]m)?$/);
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
  if (/jack\s*(?:&|and)\s*jill|j\s*&\s*j|strictly|prelims?|finals?|competition|contest/i.test(title)) return 'Competition';
  if (/workshop|intensive|class|lesson/i.test(title)) return 'Workshop';
  if (/social|party|danc(?:e|ing)\b|late night/i.test(title)) return 'Social';
  return 'Other';
}

export const isDayHeading = (line: string) => readDate(line, '2000-01-01')?.named === false;

/** Groups schedule lines under the date of their day heading. */
export function splitDays(text: string, firstDay?: string) {
  const days: { date: string; lines: string[] }[] = [];
  let open = false;
  let first = '';
  let afterTime = false;
  for (const original of joinRanges(text).split(/\r?\n/)) {
    const line = original.trim();
    if (!line) continue;
    const heading = readHeading(line.replace(/^[-•*]\s+/, ''), firstDay, first, afterTime);
    afterTime = line.replace(timeRange, '') === '';
    if (heading) {
      first ||= heading.date;
      open = Boolean(heading.date);
      if (open && days.at(-1)?.date !== heading.date) days.push({ date: heading.date, lines: [] });
    }
    const content = heading ? heading.rest : line;
    if (open && content) days.at(-1)!.lines.push(content);
  }
  return days;
}

export function parseSchedule(text: string, firstDay?: string) {
  const sessions = new Map<string, ScheduleSession>();
  const skipped: string[] = [];
  let date = '';
  let first = '';
  let undated = false;
  let previous = -1;
  let late = false;
  let ladder = false;
  let pending: { date: string; start: number; end?: number } | undefined;
  let last: ScheduleSession | undefined;
  let fromPending: ScheduleSession | undefined;
  let loose: string[] = [];
  const add = (day: string, start: number, end: number | undefined, text: string) => {
    const [cell, column = '', division = '', type = ''] = text.split(/\s*(?:\||\t)\s*/);
    const aside = column ? null : cell.match(/^(.*\S)(?:\s*\(([^()]+)\)|\s+@\s*(.+))$/);
    const [title, room] = aside && (aside[3] || rooms.test(aside[2])) ? [aside[1], aside[3] ?? aside[2]] : [cell, column];
    const startDateTime = dateTime(day, start);
    const id = [startDateTime, title, room, division].join('|');
    last = {
      id, title, room, division: division || title.match(/\b(newcomer|novice|intermediate|advanced|all star|champions?)\b/i)?.[0] || '',
      type: type || classify(title), start: startDateTime,
      end: end === undefined || end === start ? undefined : dateTime(day, end + (end < start ? 1440 : 0)),
    };
    sessions.set(id, last);
    return last;
  };
  for (const original of joinRanges(text).split(/\r?\n/)) {
    let line = original.trim().replace(/^[-•*]\s+/, '').replace(/\b12\s*(?=noon|midnight)/i, '');
    if (!/[\p{L}\p{N}]/u.test(line) || /^time$/i.test(line)) {
      [loose, fromPending] = [[], undefined];
      continue;
    }
    const heading = readHeading(line, firstDay, first, Boolean(pending));
    if (heading) {
      if (heading.date !== date) [previous, late] = [-1, false];
      date = heading.date;
      first ||= date;
      undated ||= !date;
      line = heading.rest;
      if (!line) {
        [pending, loose] = [undefined, []];
        continue;
      }
    }
    const range = findRange(line);
    const before = range ? line.slice(0, range.index) : '';
    const closing = /\b(?:until|till)\s*$/i.test(before);
    // A time inside the title of a session whose start is already known, or an "until" time.
    if (!range || closing || (pending && before)) {
      ladder = false;
      if (pending) {
        const until = closing ? readTime(range![3] ?? '') : undefined;
        fromPending = add(pending.date, pending.start, pending.end ?? until, line);
      } else if (last?.title.endsWith(':')) last.title += ' ' + line;
      // A room heading starts a new list of times for the same day.
      else if (line.length < 40 && rooms.test(line) && /^(?!(?:in|at|the|by|with)\b)[A-Z]/.test(line)) previous = -1;
      else if (date && /^\d{1,2}\s*(?:[-–—]|to)\s*\d{1,2}\b/i.test(line)) skipped.push(original.trim());
      pending = undefined;
      loose.push(line);
      continue;
    }
    const [startText, endText] = range[1] ? [range[1], range[2]] : [range[3], range[4]];
    let end = endText ? readTime(endText) : undefined;
    const suffix = endText?.toLowerCase().replace(/[.\s]/g, '').match(/[ap]m?$/)?.[0].padEnd(2, 'm');
    const bare = !/[ap]|noon|midnight/i.test(startText);
    let start = readTime(startText, suffix);
    if (suffix && bare && start !== undefined && end !== undefined &&
      Number(startText.split(/[:.]/)[0]) <= 12 && (end - start + 1440) % 1440 > 720) {
      start = (start + 720) % 1440;
    }
    const after = line.slice(range.index! + range[0].length);
    // "Salon 2 - 9am Class": a room before the time and the title after it.
    const lead = /[a-z]/i.test(after) && rooms.test(before) && /[:–—-]\s*$/.test(before) ? [after, before.replace(/[\s:–—-]+$/, '')] : [before, after];
    const title = lead.join('\t').replace('(\t)', '')
      .replace(/^[\s|,;:~/–—-]+|(?:\s+(?:at|from))?[\s|,;:–—(@-]+$/gi, '');
    if (!date || start === undefined || (endText && end === undefined)) {
      skipped.push(original.trim());
      continue;
    }
    // After an evening session, small-hours times belong to the next morning.
    let shift = (bare && !suffix ? previous >= 1020 : late) && start < 360 ? 1440 : 0;
    if (bare && !suffix && !startText.startsWith('0') && start >= 60 && start < 720) {
      // "1:00" after "12:00", or after an afternoon session, is pm. "7:00" first thing stays am.
      const afternoon = previous < 720 ? start < 360 : previous < 1440 && start + 720 >= previous;
      shift = !afternoon && previous >= 720 && start < 360 && start + 1440 >= previous ? 1440 : 0;
      if (afternoon) start += 720;
    }
    // "12:30 - 1:30" ends in the afternoon.
    if (!suffix && end !== undefined && !/^0|noon|midnight/i.test(endText!) && end < start && end + 720 >= start) end += 720;
    // A bare "12:00" after an evening session is midnight.
    if (bare && !suffix && start >= 720 && start < 780 && previous >= 1020) {
      start -= 720;
      shift = 1440;
    }
    previous = start + shift;
    late ||= start >= 1020;
    const ending = end === undefined ? undefined : end + shift;
    // Room grids print the title first and the session's own time range under it.
    const cell = !before && endText && loose.length && !fromPending?.end && (!title || /^part\b/i.test(title));
    if (cell) {
      if (fromPending) sessions.delete(fromPending.id);
      add(date, start + shift, ending, loose.find(text => /^[^a-z]/.test(text)) ?? loose[0]);
    } else if (title) add(date, start + shift, ending, title);
    // Two time-only lines in a row are a grid's time axis, not session starts.
    pending = title || cell || ladder ? undefined : { date, start: start + shift, end: ending };
    ladder = !title && !cell;
    [loose, fromPending] = [[], undefined];
  }
  if (!sessions.size) {
    throw new Error(undated
      ? 'This schedule names weekdays without dates. Pick an event or set the first day of the event, then try again.'
      : 'No dated sessions found. Include a day heading, a start time, and a title for each session.');
  }
  return { sessions: [...sessions.values()].sort((a, b) => a.start.localeCompare(b.start)), skipped };
}
