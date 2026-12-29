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
const clock = String.raw`\d{1,2}(?:[:.]\d{2})?\s*[ap]\.?m\.?|\d{1,2}[:.]\d{2}|noon|midnight`;
const separator = String.raw`\s*(?:[-–—|\t]|to|until|till)\s*`;
const timeRange = new RegExp(String.raw`(?<![\w:.$/])(?:(\d{1,2})${separator}(${clock})|(${clock})(?:${separator}(${clock}))?)(?=[\s|,;:)]|$)`, 'i');
const rooms = /room|ballroom|salon|hall|studio|foyer|lobby|suite|terrace|pool|floor|lounge/i;

const isoDate = (year: string, month: number, day: string) => [year.padStart(4, '20'), String(month).padStart(2, '0'), day.padStart(2, '0')].join('-');

function readDate(line: string, firstDay?: string) {
  const day = line.match(weekday);
  const text = day ? line.slice(day[0].length) : line;
  const year = firstDay?.slice(0, 4);
  const iso = text.match(/^\d{4}-\d{2}-\d{2}\b/);
  const written = text.match(/^([a-z]{3,})\.?\s+(\d{1,2})(?:st|nd|rd|th)?\b(?![:.]\d|\s*[ap]\.?m)(?:[\s,]+(\d{4})\b)?/i);
  const numeric = text.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{4}|\d{2}))?(?![\d/])/);
  const month = written ? months.findIndex(name => name.startsWith(written[1].toLowerCase())) : -1;
  let date = iso?.[0] ?? '';
  let used = iso?.[0] ?? '';
  if (!date && written && month >= 0 && (written[3] ?? year)) {
    date = isoDate(written[3] ?? year ?? '', month + 1, written[2]);
    used = written[0];
  } else if (!date && numeric && (numeric[3] ?? year)) {
    date = isoDate(numeric[3] ?? year ?? '', Number(numeric[1]), numeric[2]);
    used = numeric[0];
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
    date = new Date(start + offset * 86_400_000).toISOString().slice(0, 10);
  }
  const rest = used || !/^[a-z]/i.test(text) ? text.slice(used.length) : line;
  return { date, rest: rest.replace(/^[\s|,:;–—-]+/, '') };
}

function readTime(input: string, inheritedMeridiem?: string) {
  const text = input.toLowerCase().replace(/[.\s]/g, match => match === '.' && /\d\.\d/.test(input) ? ':' : '');
  if (text === 'noon') return 720;
  if (text === 'midnight') return 0;
  const parts = text.replace(/(\d):?([ap])m?$/, '$1$2m').match(/^(\d{1,2})(?::(\d{2}))?([ap]m)?$/);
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

/** Groups schedule lines under the date of their day heading. */
export function splitDays(text: string, firstDay?: string) {
  const days: { date: string; lines: string[] }[] = [];
  let open = false;
  for (const original of text.split(/\r?\n/)) {
    const line = original.trim();
    const heading = readDate(line.replace(/^[-•*]\s+/, ''), firstDay);
    if (heading) {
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
  let undated = false;
  let previous = -1;
  let late = false;
  let pending: { date: string; start: number; end?: number } | undefined;
  const add = (day: string, start: number, end: number | undefined, text: string) => {
    const [cell, column = '', division = '', type = ''] = text.split(/\s*(?:\||\t)\s*/);
    const aside = column ? null : cell.match(/^(.*\S)\s*(?:\(([^()]+)\)|@\s*(.+))$/);
    const [title, room] = aside && (aside[3] || rooms.test(aside[2])) ? [aside[1], aside[3] ?? aside[2]] : [cell, column];
    const startDateTime = dateTime(day, start);
    const id = [startDateTime, title, room, division].join('|');
    sessions.set(id, {
      id, title, room, division: division || title.match(/\b(newcomer|novice|intermediate|advanced|all star|champions?)\b/i)?.[0] || '',
      type: type || classify(title), start: startDateTime,
      end: end === undefined || end === start ? undefined : dateTime(day, end + (end < start ? 1440 : 0)),
    });
  };
  for (const original of text.split(/\r?\n/)) {
    let line = original.trim().replace(/^[-•*]\s+/, '');
    if (!line) continue;
    const heading = readDate(line, firstDay);
    if (heading) {
      if (heading.date !== date) [previous, late] = [-1, false];
      date = heading.date;
      undated ||= !date;
      line = heading.rest;
      if (!line) continue;
    }
    const range = line.match(timeRange);
    if (!range) {
      if (pending && !heading) add(pending.date, pending.start, pending.end, line);
      pending = undefined;
      continue;
    }
    pending = undefined;
    const [startText, endText] = range[1] ? [range[1], range[2]] : [range[3], range[4]];
    let end = endText ? readTime(endText) : undefined;
    const suffix = endText?.toLowerCase().replace(/[.\s]/g, '').match(/[ap]m?$/)?.[0].padEnd(2, 'm');
    const bare = !/[ap]|noon|midnight/i.test(startText);
    let start = readTime(startText, suffix);
    if (suffix && bare && start !== undefined && end !== undefined &&
      Number(startText.split(/[:.]/)[0]) <= 12 && (end - start + 1440) % 1440 > 720) {
      start = (start + 720) % 1440;
    }
    const title = (line.slice(0, range.index) + '\t' + line.slice(range.index! + range[0].length))
      .replace(/^[\s|,;:–—-]+|(?:\s+(?:at|from))?[\s|,;:–—(@-]+$/gi, '');
    if (!date || start === undefined || (endText && end === undefined)) {
      skipped.push(original.trim());
      continue;
    }
    // Clock times without am/pm: read "1:00" after "11:00" as the afternoon.
    if (bare && !suffix && end !== undefined && !endText.startsWith('0') && end < start && end + 720 > start) end += 720;
    if (bare && !suffix && !startText.startsWith('0') && start < 720) {
      if (start < previous && start + 720 >= previous) {
        start += 720;
        if (end !== undefined && end < 720) end += 720;
      }
    }
    // After an evening session, small-hours times belong to the next morning.
    const shift = late && start < 360 ? 1440 : 0;
    if (!shift) previous = start;
    late ||= start >= 1020;
    if (title) add(date, start + shift, end === undefined ? undefined : end + shift, title);
    else pending = { date, start: start + shift, end: end === undefined ? undefined : end + shift };
  }
  if (!sessions.size) {
    throw new Error(undated
      ? 'This schedule names weekdays without dates. Pick an event or set the first day of the event, then try again.'
      : 'No dated sessions found. Include a day heading, a start time, and a title for each session.');
  }
  return { sessions: [...sessions.values()].sort((a, b) => a.start.localeCompare(b.start)), skipped };
}
