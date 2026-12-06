import { Clock, MapPin, Plus, X } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';
import { AuditSession } from '../types';

const getCategoryTheme = (session: AuditSession) => {
  const title = session.title.toLowerCase();
  if (title.includes('prelim') || title.includes('strictly') || title.includes('competition') || title.includes('jack & jill')) {
    return {
      badge: '🏆 Competition',
      style: 'bg-surface-alt border-warning text-warning',
    };
  }
  if (title.includes('social') || title.includes('party') || title.includes('glow') || title.includes('gala') || title.includes('survivor')) {
    return {
      badge: '🌙 Social Dancing',
      style: 'bg-surface-alt border-accent-purple text-accent-purple',
    };
  }
  if (title.includes('break') || title.includes('lunch') || title.includes('dinner')) {
    return {
      badge: '🍽️ Meal / Rest Break',
      style: 'bg-surface-alt border-brand-green text-brand-green',
    };
  }
  return {
    badge: '🧠 Workshop',
    style: 'bg-surface-alt border-accent text-accent',
  };
};

export interface ScheduleSessionRowProps {
  session: AuditSession;
  onToggleSession: (sessionId: string) => void;
}

const ScheduleSessionRow = ({ session, onToggleSession }: ScheduleSessionRowProps) => {
  const isIncluded = session.status === 'included';
  const { badge, style } = getCategoryTheme(session);

  return (
    <Box
      padding={{ base: 4, sm: 5 }}
      radius="xl"
      border
      display="flex"
      direction={{ base: 'col', sm: 'row' }}
      align={{ base: 'stretch', sm: 'center' }}
      justify="between"
      gap={{ base: 4, sm: 6 }}
      className={`transition-all ${style} ${
        isIncluded ? 'ring-1 ring-line' : 'opacity-75 hover:opacity-100'
      }`}
    >
      {/* Left: Time & Badge Column */}
      <Stack
        direction={{ base: 'row', sm: 'col' }}
        align={{ base: 'center', sm: 'start' }}
        justify={{ base: 'between', sm: 'center' }}
        gap={2}
        paddingBottom={{ base: 2.5, sm: 0 }}
        paddingRight={{ base: 0, sm: 4 }}
        shrink={0}
        minWidth={0}
        className="sm:w-60 md:w-64 border-b sm:border-b-0 sm:border-r border-line"
      >
        <Stack direction="row" align="center" gap={2} minWidth={0}>
          <Icon icon={Clock} size="sm" color="accent" className="shrink-0" />
          <Text variant="mono" size="sm" weight="font-bold" color="main" tracking="wide" className="break-words">
            {session.time}
          </Text>
        </Stack>
        <Stack direction="row" align="center" gap={1.5} wrap shrink={0}>
          <Text variant="mono" size="xs" weight="font-semibold" paddingX={2} paddingY={0.5} radius="md" surface="muted" shrink={0}>
            {badge}
          </Text>
          <Box
            as="span"
            paddingX={2}
            paddingY={0.5}
            radius="full"
            surface="alt"
            className={`text-xs font-mono shrink-0 ${
isIncluded
  ? 'text-brand-green font-bold'
  : 'text-dim'
            }`}
          >
            {isIncluded ? '✓ In Itinerary' : 'Excluded'}
          </Box>
        </Stack>
      </Stack>

      {/* Center: Title & Location */}
      <Stack gap={1.5} justify="center" flex={1} minWidth={0}>
        <Text as="h4" weight="font-bold" size="base" color="main" leading="snug" className="break-words">
          {session.title}
        </Text>
        <Stack direction="row" align="center" gap={2} wrap>
          <Icon icon={MapPin} size="xs" color="accent" className="shrink-0" />
          <Text as="span" size="xs" color="dim" weight="font-medium" className="break-words">{session.location}</Text>
        </Stack>
      </Stack>

      {/* Right: Quieter Modal Action Button */}
      <Stack direction="row" align="center" justify="end" paddingTop={{ base: 2, sm: 0 }} className="border-t sm:border-t-0 border-line" shrink={0}>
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
          className={`min-h-11 text-xs font-mono font-medium transition-colors cursor-pointer ${
            isIncluded
? 'bg-surface-alt hover:bg-surface text-dim hover:text-error border border-line'
: 'bg-accent/15 hover:bg-accent/25 text-accent border border-accent/30 font-bold'
          }`}
        >
          {isIncluded ? (
            <>
<Icon icon={X} size="xs" />
<Text size="xs">Remove from Schedule</Text>
            </>
          ) : (
            <>
<Icon icon={Plus} size="xs" />
<Text size="xs">Add to Schedule</Text>
            </>
          )}
        </Stack>
      </Stack>
    </Box>
  );
};

export default ScheduleSessionRow;
