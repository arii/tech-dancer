import { useMemo } from 'react';
import type { AuditSession, ThemeDressCode } from '../types';

/** Buckets included sessions and dress-code themes by convention day. */
export const useDayGroups = (includedSessions: AuditSession[], themes: ThemeDressCode[] | undefined) => {
  const sessionsByDay = useMemo(() => {
    const thursday = includedSessions.filter((s) => s.time.toLowerCase().includes('thu'));
    const friday = includedSessions.filter((s) => s.time.toLowerCase().includes('fri'));
    const saturday = includedSessions.filter((s) => s.time.toLowerCase().includes('sat'));
    const sunday = includedSessions.filter((s) => s.time.toLowerCase().includes('sun'));
    const other = includedSessions.filter((s) => {
      const t = s.time.toLowerCase();
      return !t.includes('thu') && !t.includes('fri') && !t.includes('sat') && !t.includes('sun');
    });

    return { thursday, friday, saturday, sunday, other };
  }, [includedSessions]);

  const themesByDay = useMemo(() => {
    const rawThemes = themes || [];
    const thursday = rawThemes.find((t) => t.day.toLowerCase().includes('thu'));
    const friday = rawThemes.find((t) => t.day.toLowerCase().includes('fri'));
    const saturday = rawThemes.find((t) => t.day.toLowerCase().includes('sat'));
    const sunday = rawThemes.find((t) => t.day.toLowerCase().includes('sun'));

    return { thursday, friday, saturday, sunday };
  }, [themes]);

  return { sessionsByDay, themesByDay };
};
