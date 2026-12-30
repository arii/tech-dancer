import { isDayHeading, timeRange } from './liveScheduleExtractor';

/** Text and drawn boxes of one PDF page, in display coordinates (y grows downward). */
export interface PdfBox { x: number; y: number; w: number; h: number }
export interface PdfText extends PdfBox { text: string }
export interface PdfPage { texts: PdfText[]; boxes: PdfBox[]; height: number }

interface Label { y: number; start: string; end?: string; minutes: number }

const clockOnly = /^[-–—~\s]*(?:\d{1,2}(?:[:.]\d{2})?\s*[ap]\.?m\.?|\d{1,2}[:.]\d{2}|noon|midnight)?[-–—\s]*(?:\d{1,2}(?:[:.]\d{2})?\s*[ap]\.?m\.?|\d{1,2}[:.]\d{2}|noon|midnight)?[-–—\s]*$/i;
const isTime = (text: string) => text.length < 40 && /\d|noon|midnight/i.test(text) && clockOnly.test(text);
const middle = (box: PdfBox) => box.y + box.h / 2;
const centre = (box: PdfBox) => box.x + box.w / 2;
const byRow = (a: PdfBox, b: PdfBox) => a.y - b.y || a.x - b.x;

function minutes(text: string) {
  const parts = text.toLowerCase().match(/(\d{1,2})(?:[:.](\d{2}))?\s*([ap])?/);
  if (/noon/i.test(text)) return 720;
  if (!parts) return 0;
  return (parts[3] ? Number(parts[1]) % 12 + (parts[3] === 'p' ? 12 : 0) : Number(parts[1])) * 60 + Number(parts[2] ?? 0);
}

// Written the way the label beside it is: "5:00 PM" after "4:00 PM", "5:00" after "4:00".
function clockText(total: number, like: string) {
  const value = (total + 1440) % 1440;
  const tail = ':' + String(value % 60).padStart(2, '0');
  if (!/[ap]|noon|midnight/i.test(like)) return Math.floor(value / 60) + tail;
  return (Math.floor(value / 60) % 12 || 12) + tail + (value < 720 ? ' AM' : ' PM');
}

// Runs of text on one baseline become one line, unless a wide gap or a time separates them.
function joinLines(texts: PdfText[]) {
  const lines: PdfText[] = [];
  const rows: PdfText[][] = [];
  // Office fonts often leave the "ti" ligature unmapped; it arrives as a NUL character.
  const readable = texts.map(item => ({ ...item, text: item.text.replaceAll('\0', 'ti') })).filter(item => /[\p{L}\p{N}]/u.test(item.text));
  for (const item of readable.sort((a, b) => a.y + a.h - b.y - b.h)) {
    const row = rows.at(-1);
    if (row && Math.abs(row[0].y + row[0].h - item.y - item.h) < 2) row.push(item);
    else rows.push([item]);
  }
  for (const item of rows.flatMap(row => row.sort((a, b) => a.x - b.x))) {
    const last = lines.at(-1);
    const gap = last ? item.x - last.x - last.w : Infinity;
    if (last && Math.abs(last.y + last.h - item.y - item.h) < 2 && gap < last.h * 1.2 && gap > -last.h && !isTime(last.text)) {
      last.text += (gap > last.h * 0.15 && !/\s$/.test(last.text) ? ' ' : '') + item.text;
      last.w = item.x + item.w - last.x;
    } else lines.push({ ...item, text: item.text.trim() });
  }
  return lines.map(line => ({ ...line, text: line.text.trim().replace(/\s+/g, ' ') }));
}

// A time column is a vertical run of times with almost nothing else in its strip of the page.
function timeColumns(lines: PdfText[]) {
  const columns: PdfText[][] = [];
  for (const line of lines.filter(item => isTime(item.text)).sort((a, b) => centre(a) - centre(b))) {
    const column = columns.at(-1);
    if (column && centre(line) - centre(column.at(-1)!) < 14) column.push(line);
    else columns.push([line]);
  }
  return columns.filter(column => {
    const left = Math.min(...column.map(item => item.x));
    const right = Math.max(...column.map(item => item.x + item.w));
    const strip = lines.filter(item => centre(item) >= left && centre(item) <= right);
    return column.length >= 3 && column.length >= strip.length * 0.7;
  }).map(column => ({ left: Math.min(...column.map(item => item.x)), items: column.sort(byRow) }));
}

function readLabels(items: PdfText[]) {
  const labels: Label[] = [];
  for (let index = 0; index < items.length; index++) {
    const item = items[index];
    const next = items[index + 1];
    const stacked = next && next.y - item.y < item.h * 1.7 && (/[-–—]\s*$/.test(item.text) || /^\s*[-–—]/.test(next.text));
    const text = stacked ? item.text + ' ' + next.text : item.text;
    const range = text.replace(/([-–—])\s*[-–—]/, '$1').match(timeRange);
    if (stacked) index++;
    if (!range) continue;
    const [start, end] = range[1] ? [range[1], range[2]] : [range[3], range[4]];
    labels.push({ y: stacked ? (middle(item) + middle(next)) / 2 : middle(item), start, end, minutes: minutes(start) });
  }
  return labels;
}

const holds = (outer: PdfBox, inner: PdfBox) => outer.x <= inner.x + 1 && outer.y <= inner.y + 1 &&
  outer.x + outer.w >= inner.x + inner.w - 1 && outer.y + outer.h >= inner.y + inner.h - 1;

// The smallest drawn box around a piece of text is its table cell.
const cellOf = (item: PdfBox, boxes: PdfBox[]) => boxes
  .filter(box => box.h > item.h * 1.2 && holds(box, item))
  .sort((a, b) => a.w - b.w || a.h - b.h)[0];

// Lines in one drawn cell, or directly under one another, form one cell of text.
function cells(lines: PdfText[], boxes: PdfBox[]) {
  const blocks: { lines: PdfText[]; drawn?: PdfBox }[] = [];
  for (const line of [...lines].sort(byRow)) {
    const drawn = cellOf(line, boxes);
    const block = blocks.find(candidate => {
      if (drawn || candidate.drawn) return drawn === candidate.drawn;
      const last = candidate.lines.at(-1)!;
      const overlap = Math.min(last.x + last.w, line.x + line.w) - Math.max(last.x, line.x);
      return line.y + line.h - last.y - last.h <= Math.max(last.h, line.h) * 1.5 && overlap > 0;
    });
    if (block) block.lines.push(line);
    else blocks.push({ lines: [line], drawn });
  }
  return blocks;
}

const bounds = (block: PdfBox[]) => {
  const x = Math.min(...block.map(item => item.x));
  const y = Math.min(...block.map(item => item.y));
  return { x, y, w: Math.max(...block.map(item => item.x + item.w)) - x, h: Math.max(...block.map(item => item.y + item.h)) - y };
};

function bandText(lines: PdfText[], labelItems: PdfText[], page: PdfPage) {
  const labels = readLabels(labelItems);
  const steps = labels.slice(1).map((label, index) => (label.minutes - labels[index].minutes + 1440) % 1440);
  const step = steps.sort((a, b) => a - b)[Math.floor(steps.length / 2)];
  const ladder = labels.length >= 6 && labels.every(label => !label.end) && steps.filter(value => value === step).length >= steps.length * 0.8;
  const headers = lines.filter(line => /^time$/i.test(line.text))
    .map(mark => ({ y: mark.y, rooms: lines.filter(line => line !== mark && Math.abs(middle(line) - middle(mark)) < mark.h * 0.6) }))
    .filter(header => header.rooms.length > 1);
  const headerLines = new Set(headers.flatMap(header => header.rooms));
  const content = lines.filter(line => !labelItems.includes(line) && !headerLines.has(line) && !/^time$/i.test(line.text));
  const entries = content.filter(line => isDayHeading(line.text)).map(line => ({ y: line.y, text: line.text }));

  // A box that also covers the time column is a table or page frame, not a cell.
  const boxes = page.boxes.filter(box => !labelItems.some(label => holds(box, label)));
  for (const { lines: block, drawn } of cells(content.filter(line => !isDayHeading(line.text)), boxes)) {
    const box = bounds(block);
    const header = headers.filter(candidate => candidate.y < box.y).at(-1);
    const room = header?.rooms.reduce((best, item) => Math.abs(centre(item) - centre(box)) < Math.abs(centre(best) - centre(box)) ? item : best).text ?? '';
    const row = (titles: string[], time: string, y: number) => entries.push({
      y, text: [time, titles.filter(Boolean).slice(0, 3).join(' — ').replace(/: — /g, ': ').replace(/\|/g, '/'), room].join(' | '),
    });
    // A cell that prints its own time range is split at each range.
    let titles: string[] = [];
    let ranged = false;
    for (const line of block) {
      const own = line.text.replace(/^\(/, '').match(timeRange);
      const complete = own?.index === 0 && (own[1] ? own[2] : own[4]);
      if (!own || !complete) {
        titles.push(line.text);
        continue;
      }
      const rest = line.text.replace(/^\(/, '').slice(own[0].length).replace(/^[\s):,–—-]+/, '');
      const named = titles.filter(text => /^[^a-z]/.test(text));
      if (named.length || rest) row([...(named.length ? named : titles), rest], own[0], line.y);
      [titles, ranged] = [[], true];
    }
    if (ranged || !titles.length) continue;
    // Otherwise the time comes from the labels beside the cell, or from its drawn box in a time ladder.
    const [top, bottom] = drawn && ladder ? [drawn.y + 1, drawn.y + drawn.h - 1] : [box.y - block[0].h * 0.6, box.y + box.h + block[0].h * 0.6];
    let inside = labels.filter(label => label.y >= top && label.y <= bottom);
    const nearest = labels.reduce<Label | undefined>((best, label) => !best || Math.abs(label.y - middle(box)) < Math.abs(best.y - middle(box)) ? label : best, undefined);
    if (!inside.length && nearest && Math.abs(nearest.y - middle(box)) < block[0].h * 2.5) inside = [nearest];
    const [first, last] = [inside[0], inside.at(-1)];
    if (inside.length > 1 && !ladder && !drawn) {
      // Rows printed without a gap: each line belongs to the time label nearest to it.
      for (const label of inside) {
        const own = titles.filter((_, index) => inside.reduce((best, other) =>
          Math.abs(other.y - middle(block[index])) < Math.abs(best.y - middle(block[index])) ? other : best) === label);
        if (own.length) row(own, label.end ? label.start + ' - ' + label.end : label.start, label.y);
      }
    } else if (first && last) {
      const end = last.end ?? (ladder ? labels[labels.indexOf(last) + 1]?.start ?? clockText(last.minutes + step, last.start) : undefined);
      row(titles, end ? first.start + ' - ' + end : first.start, box.y);
    } else if (titles.some(text => timeRange.test(text))) entries.push(...block.map(line => ({ y: line.y, text: line.text })));
  }
  return entries.sort((a, b) => a.y - b.y).map(entry => entry.text);
}

/** Rebuilds schedule text from PDF pages: page columns, time columns and room grids become one session per line. */
export function layoutScheduleText(pages: PdfPage[]) {
  return pages.flatMap(page => {
    const lines = joinLines(page.texts);
    const columns = timeColumns(lines);
    if (!columns.length) {
      const rows: PdfText[][] = [];
      for (const line of [...lines].sort((a, b) => middle(a) - middle(b) || a.x - b.x)) {
        const row = rows.at(-1);
        if (row && Math.abs(middle(row[0]) - middle(line)) < line.h * 0.5) row.push(line);
        else rows.push([line]);
      }
      return rows.map(row => row.sort((a, b) => a.x - b.x).map(line => line.text).join('\t'));
    }
    return columns.flatMap((column, index) => {
      const right = columns[index + 1]?.left ?? Infinity;
      const left = index ? column.left : -Infinity;
      return bandText(lines.filter(line => centre(line) >= left - 4 && centre(line) < right - 4), column.items, page);
    });
  }).join('\n');
}

/** Reads a schedule PDF in the browser; nothing is uploaded. */
export async function readPdfSchedule(file: File) {
  const [pdf, worker] = await Promise.all([
    import('pdfjs-dist/legacy/build/pdf.mjs'),
    import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'),
  ]);
  pdf.GlobalWorkerOptions.workerSrc = worker.default;
  const task = pdf.getDocument({ data: await file.arrayBuffer() });
  try {
    const document = await task.promise;
    const pages: PdfPage[] = [];
    for (let number = 1; number <= Math.min(document.numPages, 30); number++) {
      const page = await document.getPage(number);
      const view = page.getViewport({ scale: 1 });
      const texts = (await page.getTextContent()).items.flatMap(item => {
        if (!('str' in item)) return [];
        const placed = pdf.Util.transform(view.transform, item.transform);
        return [{ text: item.str, x: placed[4], y: placed[5] - item.height, w: item.width, h: item.height }];
      });
      // Clip and stroke paths outline table cells; filled areas are backgrounds that span several.
      const operators = await page.getOperatorList();
      const boxes: PdfBox[] = [];
      const saved: number[][] = [];
      let matrix = [1, 0, 0, 1, 0, 0];
      operators.fnArray.forEach((operator, index) => {
        const args = operators.argsArray[index] as unknown[];
        if (operator === pdf.OPS.save) saved.push(matrix);
        else if (operator === pdf.OPS.restore) matrix = saved.pop() ?? matrix;
        else if (operator === pdf.OPS.transform) matrix = pdf.Util.transform(matrix, args as number[]);
        else if (operator === pdf.OPS.constructPath && args[2] && args[0] !== pdf.OPS.fill && args[0] !== pdf.OPS.eoFill) {
          const [x0, y0, x1, y1] = args[2] as number[];
          const full = pdf.Util.transform(view.transform, matrix);
          const xs = [x0, x1].flatMap(x => [y0, y1].map(y => full[0] * x + full[2] * y + full[4]));
          const ys = [x0, x1].flatMap(x => [y0, y1].map(y => full[1] * x + full[3] * y + full[5]));
          boxes.push({ x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) });
        }
      });
      pages.push({ texts, boxes, height: view.height });
    }
    const text = layoutScheduleText(pages);
    if (!text.trim()) throw new Error('this PDF has no readable text. A scanned schedule has to be typed or pasted.');
    return text;
  } finally {
    await task.destroy();
  }
}
