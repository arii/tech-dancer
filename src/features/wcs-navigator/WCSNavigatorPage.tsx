import { useEffect, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import { PageHeader } from '@/components/ui/PageHeader';
import { BASE_URL } from '@/config/constants';
import { Box, Button, Stack, Text } from '@/layouts/Primitives';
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
const fieldClass = 'min-h-11 w-full min-w-0 rounded-md border border-line bg-surface px-3 py-2 text-sm text-text-main placeholder:text-text-dim focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 disabled:cursor-not-allowed disabled:opacity-60';
const manageAI = 'https://developer.chrome.com/docs/ai/prompt-api';

export const WCSNavigatorPage = () => {
  const { draft, setDraft, storageFailed } = useNavigatorStorage();
  const [capability, setCapability] = useState<Awaited<ReturnType<typeof localAIAvailability>> | 'checking' | 'failed'>('checking');
  const [progress, setProgress] = useState<number>();
  const [step, setStep] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [skipped, setSkipped] = useState<string[]>([]);
  const [fileName, setFileName] = useState('');
  const preset = schedulePresets.find(option => option.id === draft.presetId);
  const firstDay = preset?.startDate ?? (draft.firstDay || undefined);
  const picks = draft.sessions.filter(session => draft.selected.includes(session.id));
  const chromeUnavailable = capability === 'unavailable' || capability === 'failed';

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
    setFileName(file.name);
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
    <Stack as="section" marginX="auto" width="full" maxWidth="4xl" minWidth={0} gap={6}>
      <SEO title="WCS Navigator" description={description} schema={schema} noindex />
      <PageHeader title="WCS Navigator" description={description} as="h1" />
      <Text as="p" size="base" color="dim" className="max-w-prose text-pretty">
        Picking a Jack &amp; Jill division? Read the <Link className="text-accent underline" to="/blog/2026-06-16-wsdc-points-tier-calculation">WSDC points guide</Link>.
      </Text>

      <Box padding={4} radius="md" border surface="alt" width="full" minWidth={0}>
        <Stack gap={2} minWidth={0}>
          <Text role="status" size="sm" color="main" className="break-words">
            {progress !== undefined && progress < 100 ? 'Downloading Gemma: ' + progress + '%' : busy ? 'Extracting schedule on this device' + (step && ' (' + step + ')') + '…' : capabilityMessage}
          </Text>
          <Text size="sm" color="dim" leading="relaxed">No API fees. Schedule text and PDFs stay on your device.</Text>
          {capability !== 'available' && (
            <Box as="a" className="text-sm text-accent underline" href={manageAI} target="_blank" rel="noopener noreferrer">
              Chrome Prompt API setup instructions
            </Box>
          )}
        </Stack>
      </Box>

      <Stack as="label" gap={2} minWidth={0}>
        <Text variant="label" size="sm" color="main" weight="font-bold">Event preset</Text>
        <select aria-label="Event preset" className={fieldClass} value={draft.presetId} disabled={busy} onChange={event => handleText('', event.target.value)}>
          <option value="">Paste my own schedule</option>
          {schedulePresets.map(option => <option key={option.id} value={option.id}>{option.name} — {option.dates}, 2027</option>)}
        </select>
      </Stack>

      {preset && (
        <Stack gap={3} minWidth={0}>
          <Text as="p" size="sm" color="dim" leading="relaxed" className="max-w-prose">
            {preset.location}. {preset.note} No session times are included. Paste the published program below to plan individual sessions. <Box as="a" className="text-accent underline" href={preset.source}>Event source</Box>
          </Text>
          <Button type="button" variant="outline" className="self-start" onClick={() => void handlePresetCalendar()}>Download event dates (.ics)</Button>
        </Stack>
      )}

      {!preset && (
        <Stack gap={2} minWidth={0}>
          <Stack as="label" gap={2} minWidth={0}>
            <Text variant="label" size="sm" color="main" weight="font-bold">First day</Text>
            <input aria-label="First day of the event" aria-describedby="first-day-help" className={fieldClass + ' self-start sm:max-w-xs'} type="date" value={draft.firstDay ?? ''} disabled={busy}
              onChange={event => setDraft(previous => ({ ...previous, firstDay: event.target.value }))} />
          </Stack>
          <Text id="first-day-help" size="sm" color="dim">Used when the schedule lists weekdays instead of dates.</Text>
        </Stack>
      )}

      <Stack gap={2} minWidth={0}>
        <Stack as="label" gap={2} minWidth={0}>
          <Text variant="label" size="sm" color="main" weight="font-bold">Schedule PDF</Text>
          <input aria-label="Schedule PDF" aria-describedby="schedule-pdf-help" className={fieldClass + ' cursor-pointer file:mr-3 file:rounded-md file:border-0 file:bg-accent file:px-3 file:py-2 file:text-sm file:font-bold file:text-bg'} type="file" accept="application/pdf,.pdf" disabled={busy}
            onChange={event => void handlePdf(event)} />
        </Stack>
        <Text id="schedule-pdf-help" size="sm" color="dim" aria-live="polite">
          {fileName ? `Selected file: ${fileName}. The PDF is read on this device.` : 'Choose a PDF to read it on this device, then review the extracted text below.'}
        </Text>
      </Stack>

      <Stack as="label" gap={2} minWidth={0}>
        <Text variant="label" size="sm" color="main" weight="font-bold">Schedule text</Text>
        <Box as="textarea" aria-label="Schedule text" minHeight={32} width="full" minWidth={0} padding={3} radius="md" border surface="surface" className="text-sm text-text-main placeholder:text-text-dim focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30" disabled={busy} value={draft.text}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => handleText(event.target.value, draft.presetId)} aria-describedby="schedule-format" />
      </Stack>

      <Box id="schedule-format" padding={4} radius="md" border surface="alt" width="full" minWidth={0}>
        <Stack gap={3} minWidth={0}>
          <Text as="h2" variant="headline" size="base" weight="font-bold" color="main">Schedule format</Text>
          <Box as="ol" paddingLeft={5} className="list-decimal space-y-2 text-sm leading-relaxed text-text-dim">
            <li>Add one day heading per day. Use ISO dates (YYYY-MM-DD) or month names; omit the year to infer it from First day.</li>
            <li>Add a start time and title for each session. Include an end time, room, division, or type when available.</li>
            <li>Review the extracted sessions before exporting. Columns separated by | or tabs are read as title, room, division, and type.</li>
          </Box>
          <Box as="pre" padding={3} className="max-w-full overflow-x-auto rounded-md border border-line bg-bg text-sm leading-relaxed text-text-main whitespace-pre-wrap break-words">
            <code>{'Friday, 2027-10-01\n9:00am – 10:00am Workshop title (Ballroom A)\n10:15am – 11:15am Novice Jack & Jill | Ballroom A | Novice | Competition'}</code>
          </Box>
        </Stack>
      </Box>

      <Stack gap={3} minWidth={0}>
        <Stack direction={{ base: 'col', sm: 'row' }} wrap gap={3} minWidth={0}>
          <Button type="button" variant="primary" width={{ base: 'full', sm: 'auto' }} disabled={busy || !draft.text.trim()} onClick={() => void handleExtract(false)}>Use local parser</Button>
          <Button type="button" variant="outline" width={{ base: 'full', sm: 'auto' }} disabled={busy || !draft.text.trim() || capability === 'checking' || chromeUnavailable} aria-describedby="chrome-ai-help" onClick={() => void handleExtract(true)}>Use Chrome local AI</Button>
        </Stack>
        <Text id="chrome-ai-help" size="sm" color="dim" leading="relaxed">
          {chromeUnavailable ? 'Chrome local AI is unavailable here. Use the local parser, or follow the setup instructions above to enable Chrome AI.' : 'Local parsing is the default. Chrome AI is optional and runs only when this browser supports it.'}
        </Text>
      </Stack>

      {error && <Text as="p" role="alert" color="error" size="sm" className="break-words">{error}</Text>}
      {storageFailed && <Text as="p" role="alert" color="error" size="sm">Draft could not be saved to browser storage.</Text>}
      {skipped.length > 0 && <details><summary>{skipped.length} timed lines could not be parsed</summary><ul className="break-words">{skipped.map((line, index) => <li key={line + index}>{line}</li>)}</ul></details>}
      {draft.source && <Text as="p" size="sm" color="dim">Extracted with: {draft.source}. Review times and rooms before exporting.</Text>}
      {draft.sessions.length > 0 && <ScheduleResults sessions={draft.sessions} picks={picks} buffer={draft.buffer}
        onPick={handlePick} onBuffer={buffer => setDraft(previous => ({ ...previous, buffer }))}
        onCalendar={() => void handleCalendar()} onMarkdown={handleMarkdown} />}
    </Stack>
  );
};
