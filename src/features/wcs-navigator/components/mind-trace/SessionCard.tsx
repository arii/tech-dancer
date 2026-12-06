import { Clock, MapPin, X } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';
import type { AuditSession } from '../../types';

const getSessionCategory = (session: AuditSession) => {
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
};

export interface SessionCardProps {
  session: AuditSession;
  onToggleSession: (id: string) => void;
}

const SessionCard = ({ session, onToggleSession }: SessionCardProps) => {
  const { badge, style } = getSessionCategory(session);

  return (
    <Box
      padding={{ default: 4, sm: 5 }}
      radius="xl"
      border
      className={`transition-all ${style} hover:border-white/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6`}
    >
      <Stack
        direction={{ base: 'row', sm: 'col' }}
        align={{ base: 'center', sm: 'start' }}
        justify={{ base: 'between', sm: 'center' }}
        gap={2}
        paddingBottom={{ base: 2.5, sm: 0 }}
        paddingRight={{ base: 0, sm: 4 }}
        className="sm:w-60 md:w-64 shrink-0 min-w-0 border-b sm:border-b-0 sm:border-r border-line"
      >
        <Stack direction="row" align="center" gap={2} className="min-w-0">
          <Clock className="w-4 h-4 text-brand-cyan shrink-0" />
          <Text variant="mono" size="sm" weight="font-bold" color="main" tracking="wide" className="break-words">
            {session.time}
          </Text>
        </Stack>
        <Text variant="mono" size="xs" weight="font-semibold" paddingX={2.5} paddingY={1} radius="md" className="bg-white/10 w-fit shrink-0">
          {badge}
        </Text>
      </Stack>

      <Stack gap={1.5} justify="center" flex={1} minWidth={0} className="min-w-0">
        <Text as="h4" weight="font-bold" size="base" color="main" leading="snug" className="break-words">
          {session.title}
        </Text>
        <Stack direction="col" gap={1} className="text-xs text-text-dim">
          <Stack direction="row" align="center" gap={1.5}>
            <MapPin className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
            <Text as="span" size="xs" color="main" weight="font-medium" className="break-words">{session.location}</Text>
          </Stack>
          {session.justification && (
            <Text as="span" size="xs" color="dim" className="leading-relaxed break-words text-text-dim/80">
              {session.justification}
            </Text>
          )}
        </Stack>
      </Stack>

      <Stack direction="row" align="center" justify="end" paddingTop={{ base: 2, sm: 0 }} className="shrink-0 border-t sm:border-t-0 border-line">
        <Stack
          as="button"
          direction="row"
          align="center"
          gap={1.5}
          paddingX={3.5}
          paddingY={2}
          radius="lg"
          type="button"
          onClick={() => onToggleSession(session.id)}
          aria-label={`Remove ${session.title}`}
          title="Remove from my schedule"
          className="min-h-11 text-xs font-mono text-text-dim hover:text-error hover:bg-error/10 bg-surface/50 border border-line/60 hover:border-error/40 transition-colors cursor-pointer font-medium"
        >
          <Icon icon={X} size="xs" />
          <span>Remove</span>
        </Stack>
      </Stack>
    </Box>
  );
};

export default SessionCard;
