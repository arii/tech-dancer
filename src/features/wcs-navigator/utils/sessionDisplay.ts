import type { AuditSession } from '../types';

export function getSessionCategory(session: AuditSession) {
  const title = session.title.toLowerCase();
  if (title.includes('prelim') || title.includes('strictly') || title.includes('competition') || title.includes('jack & jill')) {
    return {
      badge: '🏆 Competition',
      style: 'bg-brand-amber/10 border-brand-amber/35 text-brand-amber',
    };
  }
  if (title.includes('social') || title.includes('party') || title.includes('glow') || title.includes('gala') || title.includes('survivor')) {
    return {
      badge: '🌙 Social Dancing',
      style: 'bg-brand-purple/10 border-brand-purple/35 text-brand-purple',
    };
  }
  if (title.includes('break') || title.includes('lunch') || title.includes('dinner')) {
    return {
      badge: '🍽️ Meal / Rest Break',
      style: 'bg-brand-green/10 border-brand-green/35 text-brand-green',
    };
  }
  return {
    badge: '🧠 Workshop',
    style: 'bg-brand-cyan/10 border-brand-cyan/35 text-brand-cyan',
  };
}

export function toTitleCase(str: string) {
  return str.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
}
