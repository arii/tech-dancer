import React, { useState } from 'react';
import { Box, Stack } from '@/layouts/Primitives';
import { ServiceTelemetry } from '../services/wcsApiClient';
import { AgentDecisionTrace, AuditSession, FlightBuffer } from '../types';
import { DiscoveryResponse, QuestionAnswerValue } from '../types/navigator';
import ConfirmedInputsTab from './decision-debug/ConfirmedInputsTab';
import DebugInspectorHeader from './decision-debug/DebugInspectorHeader';
import DebugTabNav, { type DebugTab } from './decision-debug/DebugTabNav';
import FilteringAuditTab from './decision-debug/FilteringAuditTab';
import RawJsonTab from './decision-debug/RawJsonTab';
import TelemetryTab from './decision-debug/TelemetryTab';

export interface DecisionDebugInspectorProps {
  eventName: string;
  confirmedDivision?: string;
  confirmedRole?: string;
  answers: Record<string, QuestionAnswerValue>;
  telemetry?: ServiceTelemetry;
  discoveryData?: DiscoveryResponse;
  decisionTrace?: AgentDecisionTrace;
  bufferTimeline?: FlightBuffer;
  className?: string;
}

export const DecisionDebugInspector: React.FC<DecisionDebugInspectorProps> = ({
  eventName,
  confirmedDivision,
  confirmedRole,
  answers,
  telemetry,
  discoveryData,
  decisionTrace,
  bufferTimeline,
  className,
}) => {
  const [activeTab, setActiveTab] = useState<DebugTab>('inputs');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showRequestPayload, setShowRequestPayload] = useState<boolean>(false);
  const [showResponsePayload, setShowResponsePayload] = useState<boolean>(false);
  const [filterQuery, setFilterQuery] = useState<string>('');

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const sessions: AuditSession[] = decisionTrace?.sessions || [];
  const includedSessions = sessions.filter((s) => s.status === 'included');
  const filteredSessions = sessions.filter((s) => s.status === 'filtered');

  const filteredSessionList = sessions.filter((s) => {
    if (!filterQuery) return true;
    const q = filterQuery.toLowerCase();
    return (
      s.title.toLowerCase().includes(q) ||
      s.justification.toLowerCase().includes(q) ||
      s.location.toLowerCase().includes(q) ||
      s.time.toLowerCase().includes(q)
    );
  });

  const fullDebugState = {
    eventName,
    confirmedDivision: confirmedDivision || 'novice',
    confirmedRole: confirmedRole || 'not_specified',
    answers,
    telemetry: telemetry || {
      status: 'Ready',
      engine: 'In-Memory State',
    },
    bufferTimeline,
    totalSessions: sessions.length,
    includedSessions: includedSessions.length,
    filteredSessions: filteredSessions.length,
  };

  return (
    <Box
      padding={5}
      radius="2xl"
      border
      className={`bg-surface-alt/95 border-brand-cyan/40 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200 ${className || ''}`}
      width="full"
    >
      <Stack gap={4} width="full">
        <DebugInspectorHeader
          eventName={eventName}
          engine={telemetry?.engine}
          durationMs={telemetry?.durationMs}
          isCopied={copiedKey === 'all_debug'}
          onCopyFullTrace={() => handleCopy(JSON.stringify(fullDebugState, null, 2), 'all_debug')}
        />

        <DebugTabNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          labels={{
            inputs: `1. Confirmed Inputs (${Object.keys(answers).length})`,
            telemetry: `2. Gateway & Engine (${telemetry?.httpStatus ? `HTTP ${telemetry.httpStatus}` : 'Local'})`,
            filtering: `3. Rule Engine Audit (${includedSessions.length} / ${sessions.length})`,
            json: '4. Raw JSON Schemas',
          }}
        />

        {activeTab === 'inputs' && (
          <ConfirmedInputsTab
            confirmedDivision={confirmedDivision}
            confirmedRole={confirmedRole}
            bufferTimeline={bufferTimeline}
            answers={answers}
          />
        )}

        {activeTab === 'telemetry' && (
          <TelemetryTab
            telemetry={telemetry}
            eventName={eventName}
            answers={answers}
            discoveryData={discoveryData}
            decisionTrace={decisionTrace}
            showRequestPayload={showRequestPayload}
            setShowRequestPayload={setShowRequestPayload}
            showResponsePayload={showResponsePayload}
            setShowResponsePayload={setShowResponsePayload}
          />
        )}

        {activeTab === 'filtering' && (
          <FilteringAuditTab
            filterQuery={filterQuery}
            setFilterQuery={setFilterQuery}
            filteredSessionList={filteredSessionList}
            totalSessions={sessions.length}
          />
        )}

        {activeTab === 'json' && (
          <RawJsonTab
            decisionTrace={decisionTrace}
            copiedKey={copiedKey}
            handleCopy={handleCopy}
          />
        )}
      </Stack>
    </Box>
  );
};
