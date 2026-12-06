import { useState, useRef, useEffect, useCallback } from 'react';

export interface FeedbackToastMessage {
  title: string;
  message: string;
  file: string;
}

const TOAST_DURATION_MS = 4500;

/** Transient confirmation toast state with an auto-dismiss timer. */
export const useFeedbackToast = () => {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState<FeedbackToastMessage>({ title: '', message: '', file: '' });
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const showFeedbackToast = useCallback((title: string, message: string, file: string) => {
    setToastMessage({ title, message, file });
    setShowToast(true);
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = setTimeout(() => {
      setShowToast(false);
    }, TOAST_DURATION_MS);
  }, []);

  const dismissToast = useCallback(() => setShowToast(false), []);

  return { showToast, toastMessage, showFeedbackToast, dismissToast };
};
