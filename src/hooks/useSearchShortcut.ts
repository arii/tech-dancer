import { useState } from 'react';

const detectShortcut = (): string | null => {
  if (typeof window === 'undefined') return null;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent);
  return isTouch ? null : isApple ? '⌘K' : 'Ctrl K';
};

export const useSearchShortcut = () => {
  const [shortcut] = useState<string | null>(detectShortcut);
  return shortcut;
};
