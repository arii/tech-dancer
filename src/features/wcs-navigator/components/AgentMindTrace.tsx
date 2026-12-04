import React, { useState } from 'react';
import { Stack } from '@/layouts/Primitives';
import { AgentDecisionTrace } from '../types';
import { DiscoveryResponse, QuestionAnswerValue } from '../types/navigator';
import { ServiceTelemetry } from '../services/wcsApiClient';
import { FullScheduleModal } from './FullScheduleModal';
import { DecisionDebugInspector } from './DecisionDebugInspector';
import AgentMindTraceToolbar from './AgentMindTraceToolbar';
import AgentDayFeed from './AgentDayFeed';
import FeedbackToast from './FeedbackToast';
import { downloadIcsFile, downloadMarkdownFile } from '../utils/icsDownloader';
import { buildDynamicIcs, buildVisualScheduleMarkdown } from '../utils/scheduleExport';
import { useFeedbackToast } from '../hooks/useFeedbackToast';
import { useScheduleCustomization } from '../hooks/useScheduleCustomization';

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
  const { isVisible: showToast, toast, showFeedbackToast, dismissToast } = useFeedbackToast();
  const { allSessions, includedSessions, handleToggleSession, handleResetToAiPlan } =
    useScheduleCustomization(trace, activeEventName, showFeedbackToast);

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
      buildVisualScheduleMarkdown({
        eventName: activeEventName,
        division: selectedDivision,
        role: selectedRole,
        sessions: includedSessions,
        themes: trace?.themeDressCodes || [],
        buffer: trace?.bufferTimeline,
      }),
      'wcs-visual-schedule.md'
    );
    showFeedbackToast(
      'Mobile Schedule Downloaded (.md)',
      'is ready to view on your device.',
      'wcs-visual-schedule.md'
    );
  };

  return (
    <Stack gap={6} className={className} width="full">
      {showToast && <FeedbackToast {...toast} onDismiss={dismissToast} />}

      <AgentMindTraceToolbar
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
        onDownloadVisualSchedule={handleDownloadVisualSchedule}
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

      <AgentDayFeed
        sessions={includedSessions}
        themes={trace?.themeDressCodes}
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
