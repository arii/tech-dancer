import { useEffect, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';

import { SEO } from '@/components/SEO';
import { PageHeader } from '@/components/ui/PageHeader';
import { BASE_URL } from '@/config/constants';
import { Box, Stack } from '@/layouts/Primitives';

import { ScheduleResults } from './components/ScheduleResults';
import { schedulePresets } from './data/californiaEvents';
import { useNavigatorStorage } from './hooks/useNavigatorStorage';
import { parseSchedule } from './services/liveScheduleExtractor';
import { extractWithLocalAI, localAIAvailability } from './services/localScheduleAI';
import { readPdfSchedule } from './services/pdfScheduleText';
import { downloadScheduleFile, formatCalendar, formatPresetCalendar } from './utils/icsDownloader';

const description = 'Build a West Coast Swing itinerary on your device. Paste a schedule, pick sessions, and export a calendar.';
const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'WCS Navigator',
  applicationCategory: 'UtilitiesApplication',
  description,
  url: BASE_URL + '/wcs-navigator',
};
const button = 'min-h-11 rounded border border-line bg-surface px-3';
const manageAI = 'https://developer.chrome.com/docs/ai/prompt-api';

export const WCSNavigatorPage = () => {
  const { draft, setDraft, storageFailed } = useNavigatorStorage();
  const [capability, setCapability] = useState<Awaited<ReturnType<typeof localAIAvailability>> | 'checking' | 'failed'>('checking');
  const [progress, setProgress] = useState<number>();
  const [step, setStep] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [skipped, setSkipped] = useState<string[]>([]);
  const preset = schedulePresets.find(option => option.id === draft.presetId);
  const firstDay = preset?.startDate ?? (draft.firstDay || undefined);
  const picks = draft.sessions.filter(session => draft.selected.includes(session.id));

  useEffect(() => {
    let active = true;
    void localAIAvailability().then(
      result => { if (active) setCapability(result); },
      () => { if (active) setCapability('failed'); },
    );
    return () => { active = false; };
  }, []);

  const capabilityMessage = {
    checking: 'Checking Chrome local AI…',
    available: 'Chrome local AI is ready.',
    downloadable: 'Chrome local AI needs a one-time Gemma download. Select “Use Chrome local AI” to start.',
    downloading: 'Chrome is downloading Gemma. Select “Use Chrome local AI” to see progress.',
    unavailable: 'Chrome local AI is unavailable on this browser or device.',
    failed: 'Could not check Chrome local AI capability.',
  }[capability];

  const handleText = (text: string, presetId: string) => {
    setError('');
    setSkipped([]);
    setDraft(previous => ({ ...previous, text, presetId, sessions: [], selected: [], source: undefined }));
  };

  const handleExtract = async (useAI: boolean) => {
    setError('');
    setSkipped([]);
    setProgress(undefined);
    setBusy(true);
    let source: 'Chrome local AI' | 'Local parser' = useAI ? 'Chrome local AI' : 'Local parser';
    try {
      if (useAI && capability === 'failed') {
        throw new Error('Chrome local AI is unavailable. Follow the Chrome setup instructions or choose the local parser.');
      }
      const localResult = useAI && capability !== 'unavailable'
        ? await extractWithLocalAI(draft.text, firstDay, setProgress, setStep)
        : null;
      if (!localResult) source = 'Local parser';
      if (useAI) setCapability(localResult ? 'available' : 'unavailable');
      const { sessions, skipped: ignored } = localResult ?? parseSchedule(draft.text, firstDay);
      setSkipped(ignored);
      setDraft(previous => ({ ...previous, sessions, selected: [], source }));
    } catch (cause) {
      setError((source === 'Chrome local AI' ? 'Local AI extraction failed: ' : 'Local parser failed: ') + (cause instanceof Error ? cause.message : String(cause)));
    } finally {
      setProgress(undefined);
      setStep('');
      setBusy(false);
    }
  };

  const handlePdf = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setStep('reading the PDF');
    setBusy(true);
    try {
      handleText(await readPdfSchedule(file), draft.presetId);
    } catch (cause) {
      setError('Could not read that PDF: ' + (cause instanceof Error ? cause.message : String(cause)));
    } finally {
      setStep('');
      setBusy(false);
    }
  };

  const handlePick = (id: string) => setDraft(previous => ({
    ...previous,
    selected: previous.selected.includes(id) ? previous.selected.filter(value => value !== id) : [...previous.selected, id],
  }));

  const handleCalendar = async () => {
    try {
      downloadScheduleFile(await formatCalendar(picks), 'wcs-itinerary.ics', 'text/calendar');
    } catch (cause) {
      setError('Calendar export failed: ' + (cause instanceof Error ? cause.message : String(cause)));
    }
  };

  const handlePresetCalendar = async () => {
    if (!preset) return;
    setError('');
    try {
      downloadScheduleFile(await formatPresetCalendar(preset), preset.id + '.ics', 'text/calendar');
    } catch (cause) {
      setError('Calendar export failed: ' + (cause instanceof Error ? cause.message : String(cause)));
    }
  };

  const handleMarkdown = () => downloadScheduleFile(
    ['# WCS itinerary', '', 'Times are event-local.', '', ...picks.map(session =>
      '- ' + [session.start, session.end && 'to ' + session.end, session.title, session.room, session.division, session.type].filter(Boolean).join(' — ')), ''].join('\n'),
    'wcs-itinerary.md', 'text/markdown',
  );

  return (
    <Stack as="section" marginX="auto" width="full" maxWidth="4xl" gap={5} paddingX={4}>
      <SEO title="WCS Navigator" description={description} schema={schema} noindex />
      <PageHeader title="WCS Navigator" as="h1" />
      <p>{description}</p>
      <p>Picking a Jack &amp; Jill division? Check the <Link className="underline" to="/blog/2026-06-16-wsdc-points-tier-calculation">WSDC points tiers and advancement rules</Link>.</p>
      <Box padding={3} className="rounded border border-line">
        <p role="status">{progress !== undefined && progress < 100 ? 'Downloading Gemma: ' + progress + '%' : busy ? 'Extracting schedule on this device' + (step && ' (' + step + ')') + '…' : capabilityMessage}</p>
        <p className="text-sm text-text-dim">Schedule text and PDFs stay on this device. Both modes cost $0 in API fees.</p>
        {capability !== 'available' && <a className="underline" href={manageAI}>Chrome Prompt API setup instructions</a>}
      </Box>
      <Stack as="label" gap={1}>
        Event preset
        <select className={button + ' min-w-0 w-full'} value={draft.presetId} disabled={busy} onChange={event => {
          handleText('', event.target.value);
        }}>
          <option value="">Paste my own schedule</option>
          {schedulePresets.map(option => <option key={option.id} value={option.id}>{option.name} — {option.dates}, 2027</option>)}
        </select>
      </Stack>
      {preset && (
        <Stack gap={2}>
          <p>{preset.location}. {preset.note} No session times are included. Paste the published program below to plan individual sessions. <a className="underline" href={preset.source}>Event source</a></p>
          <button type="button" className={button + ' self-start'} onClick={() => void handlePresetCalendar()}>Download event dates (.ics)</button>
        </Stack>
      )}
      {!preset && (
        <Stack as="label" gap={1}>
          First day of the event (needed when the schedule only says Friday, Saturday…)
          <input className={button + ' self-start'} type="date" value={draft.firstDay ?? ''} disabled={busy}
            onChange={event => setDraft(previous => ({ ...previous, firstDay: event.target.value }))} />
        </Stack>
      )}
      <Stack as="label" gap={1}>
        Schedule PDF (read on this device, then shown below to check)
        <input className={button + ' max-w-full self-start py-2'} type="file" accept="application/pdf,.pdf" disabled={busy}
          onChange={event => void handlePdf(event)} />
      </Stack>
      <Stack as="label" gap={1}>
        Schedule text
        <Box as="textarea" minHeight={32} width="full" padding={3} className="rounded border border-line bg-surface" disabled={busy} value={draft.text}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => handleText(event.target.value, draft.presetId)} aria-describedby="schedule-format" />
      </Stack>
      <p id="schedule-format" className="text-sm text-text-dim">Paste the schedule as the event published it. Each day needs a heading (Friday, October 1 or 2027-10-01) and each session a start time, such as 9:00am – 10:00am Workshop title (Ballroom A). Columns separated by | or tabs are read as title, room, division and type.</p>
      <Stack direction="row" wrap gap={3}>
        <button type="button" className={button} disabled={busy || !draft.text.trim()} onClick={() => void handleExtract(false)}>Use local parser</button>
        <button type="button" className={button} disabled={busy || !draft.text.trim() || capability === 'checking'} onClick={() => void handleExtract(true)}>Use Chrome local AI</button>
      </Stack>
      {error && <p role="alert">{error}</p>}
      {storageFailed && <p role="alert">Draft could not be saved to browser storage.</p>}
      {skipped.length > 0 && <details><summary>{skipped.length} timed lines could not be parsed</summary><ul className="break-words">{skipped.map((line, index) => <li key={line + index}>{line}</li>)}</ul></details>}
      {draft.source && <p>Extracted with: {draft.source}. Review times and rooms before exporting.</p>}
      {draft.sessions.length > 0 && <ScheduleResults sessions={draft.sessions} picks={picks} buffer={draft.buffer}
        onPick={handlePick} onBuffer={buffer => setDraft(previous => ({ ...previous, buffer }))}
        onCalendar={() => void handleCalendar()} onMarkdown={handleMarkdown} />}
    </Stack>
  );
};
