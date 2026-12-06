import { useState, useMemo, useCallback } from 'react';
import type { AuditSession } from '../types';
import { useNavigatorStorage } from './useNavigatorStorage';

type ShowToast = (title: string, message: string, file: string) => void;

/**
 * Merges the AI-recommended sessions with the user's saved/custom overrides,
 * and exposes toggle/reset actions that persist the itinerary.
 */
export const useItinerary = (
  sessions: AuditSession[] | undefined,
  activeEventName: string,
  showFeedbackToast: ShowToast
) => {
  const { getSavedSchedule, saveCustomSchedule, clearCustomSchedule } =
    useNavigatorStorage(activeEventName);

  const [customOverrides, setCustomOverrides] = useState<Record<string, 'included' | 'filtered'>>({});

  const allSessions = useMemo(() => {
    const raw = sessions || [];
    const savedIncludedIds = getSavedSchedule(activeEventName);

    return raw.map((s) => {
      if (customOverrides[s.id]) {
        return { ...s, status: customOverrides[s.id] };
      }
      if (savedIncludedIds && savedIncludedIds.length > 0) {
        return {
          ...s,
          status: savedIncludedIds.includes(s.id) ? ('included' as const) : ('filtered' as const),
        };
      }
      return s;
    });
  }, [sessions, customOverrides, activeEventName, getSavedSchedule]);

  const includedSessions = useMemo(() => {
    return allSessions.filter((s) => s.status === 'included');
  }, [allSessions]);

  const handleToggleSession = useCallback(
    (sessionId: string) => {
      const currentSession = allSessions.find((s) => s.id === sessionId);
      const nextStatus = currentSession?.status === 'included' ? ('filtered' as const) : ('included' as const);

      setCustomOverrides((prev) => ({
        ...prev,
        [sessionId]: nextStatus,
      }));

      const updatedIncludedIds = allSessions
        .map((s) => (s.id === sessionId ? { ...s, status: nextStatus } : s))
        .filter((s) => s.status === 'included')
        .map((s) => s.id);

      saveCustomSchedule(activeEventName, updatedIncludedIds);

      const actionLabel = nextStatus === 'included' ? 'Added to' : 'Removed from';
      showFeedbackToast(
        'Itinerary Updated',
        `${actionLabel} your schedule: ${currentSession?.title || 'Session'}`,
        'schedule.ics'
      );
    },
    [activeEventName, allSessions, saveCustomSchedule, showFeedbackToast]
  );

  const handleResetToAiPlan = useCallback(() => {
    clearCustomSchedule(activeEventName);
    setCustomOverrides({});
    showFeedbackToast(
      'Schedule Reset',
      'Restored original AI recommended schedule.',
      'wcs-schedule.ics'
    );
  }, [activeEventName, clearCustomSchedule, showFeedbackToast]);

  return { allSessions, includedSessions, handleToggleSession, handleResetToAiPlan };
};
