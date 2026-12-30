import { useRef, useState } from 'react';
import type { ScheduleSession } from '../services/liveScheduleExtractor';

const storageKey = 'wcs-navigator-local-v1';
type Source = 'Local parser' | 'Chrome local AI';
interface Draft {
  text: string;
  presetId: string;
  firstDay?: string;
  sessions: ScheduleSession[];
  selected: string[];
  buffer: number;
  source?: Source;
}

const emptyDraft: Draft = { text: '', presetId: '', sessions: [], selected: [], buffer: 90 };

export function useNavigatorStorage() {
  const [draft, setDraftState] = useState<Draft>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) as Draft : emptyDraft;
    } catch {
      return emptyDraft;
    }
  });
  const currentDraft = useRef(draft);
  const [storageFailed, setStorageFailed] = useState(false);
  const setDraft = (update: (current: Draft) => Draft) => {
    const next = update(currentDraft.current);
    currentDraft.current = next;
    setDraftState(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStorageFailed(false);
    } catch {
      setStorageFailed(true);
    }
  };
  return { draft, setDraft, storageFailed };
}
