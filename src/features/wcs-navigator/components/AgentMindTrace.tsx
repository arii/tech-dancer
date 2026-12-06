import React, { useState } from 'react';
import { Stack } from '@/layouts/Primitives';
import { AgentDecisionTrace } from '../types';
import { DiscoveryResponse, QuestionAnswerValue } from '../types/navigator';
import { ServiceTelemetry } from '../services/wcsApiClient';
import { FullScheduleModal } from './FullScheduleModal';
import { DecisionDebugInspector } from './DecisionDebugInspector';
import DayFeed from './mind-trace/DayFeed';
import MindTraceActionBar from './mind-trace/MindTraceActionBar';
import MindTraceToast from './mind-trace/MindTraceToast';
import { downloadIcsFile } from '../utils/icsDownloader';
import { buildDynamicIcs, buildVisualScheduleMarkdown, downloadMarkdownFile } from '../utils/itineraryExport';
import { useFeedbackToast } from '../hooks/useFeedbackToast';
import { useItinerary } from '../hooks/useItinerary';
import { useDayGroups } from '../hooks/useDayGroups';

export interface AgentMindTraceProps {
  trace?: Partial<AgentDecisionTrace>;
  visualScheduleMarkdown?: string;
  className?: string;
  activeEventName?: string;
  selectedDivision?: string;
  selectedRole?: string;
  telemetry?: ServiceTelemetry;
  answers?: Record<string, QuestionAnswerValue>;
  discoveryData?: DiscoveryResponse;
}

export const AgentMindTrace: React.FC<AgentMindTraceProps> = ({
  trace,
  visualScheduleMarkdown: _visualScheduleMarkdown,
  className,
  activeEventName = 'South Bay Dance Fling 2026',
  selectedDivision = 'novice',
  selectedRole,
  telemetry,
  answers = {},
  discoveryData,
}) => {
  const [isFullScheduleOpen, setIsFullScheduleOpen] = useState(false);
  const [isDebugInspectorOpen, setIsDebugInspectorOpen] = useState(false);

  const { showToast, toastMessage, showFeedbackToast, dismissToast } = useFeedbackToast();
  const { allSessions, includedSessions, handleToggleSession, handleResetToAiPlan } = useItinerary(
    trace?.sessions,
    activeEventName,
    showFeedbackToast
  );

  const handleDownloadCalendar = () => {
    const icsString = buildDynamicIcs(activeEventName, includedSessions, trace?.bufferTimeline);
    downloadIcsFile(
      icsString,
      `${activeEventName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-schedule.ics`
    );
    showFeedbackToast(
      'Calendar Downloaded (.ics)',
      'is ready to import into Apple Calendar, Google Calendar, or Outlook.',
      'wcs-schedule.ics'
    );
  };

  const handleDownloadVisualSchedule = () => {
    downloadMarkdownFile(
      buildVisualScheduleMarkdown(
        activeEventName,
        selectedDivision,
        selectedRole,
        includedSessions,
        trace?.themeDressCodes || [],
        trace?.bufferTimeline
      ),
      'wcs-visual-schedule.md'
    );

    showFeedbackToast(
      'Mobile Schedule Downloaded (.md)',
      'is ready to view on your device.',
      'wcs-visual-schedule.md'
    );
  };

  const { sessionsByDay, themesByDay } = useDayGroups(includedSessions, trace?.themeDressCodes);

  return (
    <Stack gap={6} className={className} width="full">
      {showToast && <MindTraceToast message={toastMessage} onDismiss={dismissToast} />}

      <MindTraceActionBar
        selectedDivision={selectedDivision}
        selectedRole={selectedRole}
        landingDeadline={trace?.bufferTimeline?.latestFlightArrivalDeadline}
        includedCount={includedSessions.length}
        totalCount={allSessions.length}
        durationMs={telemetry?.durationMs || 0}
        isDebugInspectorOpen={isDebugInspectorOpen}
        onToggleDebug={() => setIsDebugInspectorOpen(!isDebugInspectorOpen)}
        onOpenFullSchedule={() => setIsFullScheduleOpen(true)}
        onReset={handleResetToAiPlan}
        onDownloadCalendar={handleDownloadCalendar}
        onDownloadVisual={handleDownloadVisualSchedule}
      />

      {isDebugInspectorOpen && (
        <DecisionDebugInspector
          eventName={activeEventName}
          confirmedDivision={selectedDivision}
          confirmedRole={selectedRole}
          answers={answers}
          telemetry={telemetry}
          discoveryData={discoveryData}
          decisionTrace={trace as AgentDecisionTrace}
          bufferTimeline={trace?.bufferTimeline}
        />
      )}

      <DayFeed
        sessionsByDay={sessionsByDay}
        themesByDay={themesByDay}
        activeEventName={activeEventName}
        onToggleSession={handleToggleSession}
      />

      <FullScheduleModal
        isOpen={isFullScheduleOpen}
        onClose={() => setIsFullScheduleOpen(false)}
        sessions={allSessions}
        onToggleSession={handleToggleSession}
        eventName={activeEventName}
      />
    </Stack>
  );
};
