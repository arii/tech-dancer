import { useCallback, useState } from 'react';
import { CALIFORNIA_2026_EVENTS, WCSCaliforniaEvent } from '../data/californiaEvents';
import { MOCK_EVENT_RESULTS, createGenericMockResult, EventMockData } from '../data/mockResults';
import type { UserPreferences } from '../components/EventSearchHero';
import { DiscoveryResponse, QuestionAnswerValue } from '../types/navigator';
import { AgentDecisionTrace } from '../types';
import { discoverSchedule, generateSchedule, ServiceTelemetry } from '../services/wcsApiClient';
import { adaptTraceToUserPreferences, extractUserDivision, extractUserRole } from '../utils/scheduleRuleEngine';
import { buildVisualScheduleMarkdownDoc } from '../utils/scheduleExport';
import { useNavigatorStorage } from './useNavigatorStorage';

export type WizardStep = 'search' | 'discovering' | 'fallback-choice' | 'discovery-error' | 'questionnaire' | 'generating' | 'results';

/** All state and handlers for the WCS Navigator wizard (search → discovery → questionnaire → results). */
export function useNavigatorWizard() {
  const [step, setStep] = useState<WizardStep>('search');
  const [isMockMode, setIsMockMode] = useState<boolean>(false);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [generationReady, setGenerationReady] = useState(false);
  const [generationFallback, setGenerationFallback] = useState(false);
  const finishGeneration = useCallback(() => {
    if (generationReady) setStep('results');
  }, [generationReady]);

  // Selected State
  const [activeEventName, setActiveEventName] = useState<string>(CALIFORNIA_2026_EVENTS[0].name);
  const [activeEventId, setActiveEventId] = useState<string>(CALIFORNIA_2026_EVENTS[0].id);
  const [activeDivision, setActiveDivision] = useState<string>('novice');
  const [activeRole, setActiveRole] = useState<string>('');
  const [activeAnswers, setActiveAnswers] = useState<Record<string, QuestionAnswerValue>>({});
  const [activeTelemetry, setActiveTelemetry] = useState<ServiceTelemetry | undefined>();

  // Custom Upload & Live Gateway State
  const [uploadedPayload, setUploadedPayload] = useState<File | string | null>(null);
  const [uploadType, setUploadType] = useState<'pdf' | 'url'>('pdf');
  const [discoveryFailed, setDiscoveryFailed] = useState(false);
  const [isDiscoveryLoading, setIsDiscoveryLoading] = useState<boolean>(false);
  const [customTrace, setCustomTrace] = useState<AgentDecisionTrace | null>(null);
  const [discoverySource, setDiscoverySource] = useState<'live_api' | 'client_heuristic'>('live_api');
  const [discoveryErrorReason, setDiscoveryErrorReason] = useState<string | undefined>();

  const { saveDraftDebounced } = useNavigatorStorage(activeEventId || activeEventName);

  // Data State
  const [discoveryData, setDiscoveryData] = useState<DiscoveryResponse>(
    MOCK_EVENT_RESULTS['south-bay-dance-fling-2026'].discovery
  );
  const [decisionTrace, setDecisionTrace] = useState<AgentDecisionTrace>(
    MOCK_EVENT_RESULTS['south-bay-dance-fling-2026'].decisionTrace
  );

  const handleSelectEventPreset = (event: WCSCaliforniaEvent, prefs?: Partial<UserPreferences>) => {
    setDiscoveryFailed(false);
    setActiveEventName(event.name);
    setActiveEventId(event.id);
    setUploadedPayload(null);
    setCustomTrace(null);
    setDiscoverySource('live_api');
    setDiscoveryErrorReason(undefined);
    if (prefs?.division) setActiveDivision(prefs.division);
    if (prefs?.role) setActiveRole(prefs.role);
    else setActiveRole('');

    const mockData: EventMockData =
      MOCK_EVENT_RESULTS[event.id] || createGenericMockResult(event.name);

    setDiscoveryData(mockData.discovery);
    setDecisionTrace(mockData.decisionTrace);
    setActiveTelemetry({
      endpoint: `preset://${event.id}`,
      method: 'PRESET_LOAD',
      timestamp: new Date().toISOString(),
      durationMs: 14,
      engine: 'Pre-Indexed California Convention Preset',
      httpStatus: 200,
      requestPayload: { eventId: event.id, preferences: prefs },
      responsePayload: mockData.discovery,
    });

    setStep('discovering');
  };

  const handleStartCustomDiscovery = async (target: File | string, eventName?: string) => {
    const isUrl = typeof target === 'string';
    const name = eventName || (target instanceof File ? target.name.replace(/\.pdf$/i, '') : target);
    setActiveEventName(name);
    setActiveEventId('');
    setUploadedPayload(target);
    setUploadType(isUrl ? 'url' : 'pdf');
    setIsDiscoveryLoading(true);
    setDiscoveryFailed(false);
    setCustomTrace(null);
    setDiscoverySource('live_api');
    setDiscoveryErrorReason(undefined);

    setStep('discovering');

    try {
      const result = await discoverSchedule(target, isMockMode);
      setDiscoveryData(result.discovery);
      setDecisionTrace(result.decisionTrace);
      setCustomTrace(result.decisionTrace);
      setDiscoverySource(result.source);
      setDiscoveryErrorReason(result.errorReason);
      if (result.telemetry) {
        setActiveTelemetry(result.telemetry);
      }
    } catch (err) {
      console.error('[WCS Navigator] Custom discovery error:', err);
      setDiscoveryFailed(true);
    } finally {
      setIsDiscoveryLoading(false);
    }
  };

  const handleDiscoveryComplete = () => {
    if (discoveryFailed) {
      setStep('discovery-error');
      return;
    }
    if (activeEventId && MOCK_EVENT_RESULTS[activeEventId]) {
      const mockData: EventMockData = MOCK_EVENT_RESULTS[activeEventId];
      setDiscoveryData(mockData.discovery);
      setDecisionTrace(mockData.decisionTrace);
    } else if (customTrace) {
      setDecisionTrace(customTrace);
    }
    setStep(uploadedPayload && discoverySource === 'client_heuristic' ? 'fallback-choice' : 'questionnaire');
  };

  const resolveActiveTrace = async (answers: Record<string, QuestionAnswerValue>): Promise<AgentDecisionTrace> => {
    if (!activeEventId && uploadedPayload) {
      const genResult = await generateSchedule(
        uploadedPayload,
        answers,
        activeEventName,
        customTrace || undefined,
        isMockMode
      );
      if (genResult.telemetry) {
        setActiveTelemetry(genResult.telemetry);
      }
      setGenerationFallback(genResult.source === 'fallback');
      return genResult.decisionTrace;
    }

    const mockData = MOCK_EVENT_RESULTS[activeEventId] || createGenericMockResult(activeEventName);
    setActiveTelemetry({
      endpoint: `local://${activeEventId || 'custom'}`,
      method: 'LOCAL_RULE_ENGINE',
      timestamp: new Date().toISOString(),
      durationMs: 18,
      engine: 'Client Schedule Rule Engine',
      httpStatus: 200,
      requestPayload: { eventName: activeEventName, answers },
      responsePayload: customTrace || mockData.decisionTrace,
    });
    return customTrace || mockData.decisionTrace;
  };

  const handleGenerateItinerary = async (answers: Record<string, QuestionAnswerValue>) => {
    const detectedDivision = extractUserDivision(answers);
    const detectedRole = extractUserRole(answers);

    if (detectedDivision) setActiveDivision(detectedDivision);
    if (detectedRole) setActiveRole(detectedRole);
    setActiveAnswers(answers);

    saveDraftDebounced({
      eventId: activeEventId || activeEventName,
      eventName: activeEventName,
      division: detectedDivision || activeDivision,
      role: detectedRole || activeRole,
      answers,
    });

    setGenerationReady(false);
    setGenerationFallback(false);
    setStep('generating');

    let activeTrace = await resolveActiveTrace(answers);
    activeTrace = adaptTraceToUserPreferences(activeTrace, answers, activeEventName);

    const trackVal = String(answers.track || answers.workshop_focus || '');
    if (trackVal.includes('all_workshops') || trackVal === 'all_workshops') {
      activeTrace = {
        ...activeTrace,
        sessions: activeTrace.sessions.map((s) => {
          if (s.title.toLowerCase().includes('audition') && answers.division !== 'advanced_allstar') {
            return s;
          }
          return { ...s, status: 'included' as const };
        }),
      };
    }

    setDecisionTrace(activeTrace);

    const eventTitle = discoveryData?.preset_name || activeEventName;
    const markdownDoc = buildVisualScheduleMarkdownDoc(
      eventTitle,
      activeTrace.bufferTimeline,
      activeTrace.sessions,
      activeTrace.themeDressCodes
    );

    setDiscoveryData((prev) => ({ ...prev, visualScheduleMarkdown: markdownDoc }));
    setGenerationReady(true);
  };

  return {
    step,
    setStep,
    isMockMode,
    setIsMockMode,
    isGuideOpen,
    setIsGuideOpen,
    generationFallback,
    finishGeneration,
    activeEventName,
    activeDivision,
    activeRole,
    activeAnswers,
    activeTelemetry,
    uploadedPayload,
    uploadType,
    isDiscoveryLoading,
    discoverySource,
    discoveryErrorReason,
    discoveryData,
    decisionTrace,
    handleSelectEventPreset,
    handleStartCustomDiscovery,
    handleDiscoveryComplete,
    handleGenerateItinerary,
  };
}

export type NavigatorWizard = ReturnType<typeof useNavigatorWizard>;
