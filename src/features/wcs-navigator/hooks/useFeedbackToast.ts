import { useState, useEffect, useRef, useCallback } from 'react';

export interface FeedbackToastContent {
  title: string;
  message: string;
  file: string;
}

const TOAST_DURATION_MS = 4500;

/** State for a transient confirmation toast that auto-dismisses. */
export function useFeedbackToast() {
  const [isVisible, setIsVisible] = useState(false);
  const [toast, setToast] = useState<FeedbackToastContent>({ title: '', message: '', file: '' });
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const showFeedbackToast = useCallback((title: string, message: string, file: string) => {
    setToast({ title, message, file });
    setIsVisible(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setIsVisible(false), TOAST_DURATION_MS);
  }, []);

  const dismissToast = useCallback(() => setIsVisible(false), []);

  return { isVisible, toast, showFeedbackToast, dismissToast };
}
