import { Clock, MapPin } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import type { AuditSession } from '../../types';

export interface AuditSessionCardProps {
  session: AuditSession;
  /** Show the Selected/Filtered tag (used on the full-schedule tab). */
  showStatusTag: boolean;
}

const AuditSessionCard = ({ session, showStatusTag }: AuditSessionCardProps) => {
  const isIncluded = session.status === 'included';

  return (
    <Box
      padding={4}
      radius="lg"
      border
      className={`transition-all bg-surface/30 flex flex-col justify-between min-w-0 break-words ${
        isIncluded
          ? 'border-line/60 hover:border-line'
          : 'border-line/30 opacity-75'
      } ${
        showStatusTag && isIncluded
          ? 'ring-1 ring-brand-cyan/40 bg-brand-cyan/[0.03]'
          : ''
      }`}
    >
      <Stack gap={3.5} className="min-w-0">
        <Box display="flex" align="start" justify="between" gap={2} wrap className="min-w-0">
          <Stack gap={1} flex={1} className="min-w-0">
            {showStatusTag && (
              <Text
                as="span"
                variant="mono"
                size="xs"
                weight="font-bold"
                uppercase
                tracking="widest"
                paddingX={1.5}
                paddingY={0.5}
                radius="sm"
                className={`w-fit break-words ${
                  isIncluded
                    ? 'bg-brand-cyan/20 text-brand-cyan'
                    : 'bg-white/[0.05] text-text-dim'
                }`}
              >
                {isIncluded ? '★ Selected for Your Plan' : 'Filtered Out'}
              </Text>
            )}
            <Box as="h4" className="text-sm font-bold text-text-main leading-snug break-words">
              {session.title}
            </Box>
          </Stack>

          {/* Rationale Tag */}
          <Text
            variant="mono"
            size="micro"
            className="text-xs font-mono text-text-dim uppercase tracking-wider break-words max-w-full"
          >
            {session.decisionBadge}
          </Text>
        </Box>

        <Stack gap={1} className="text-xs text-text-dim font-mono min-w-0">
          <Box display="flex" align="center" gap={2} className="min-w-0">
            <Clock className="w-3.5 h-3.5 text-text-dim shrink-0" />
            <span className="break-words min-w-0">{session.time}</span>
          </Box>
          <Box display="flex" align="center" gap={2} className="min-w-0">
            <MapPin className="w-3.5 h-3.5 text-text-dim shrink-0" />
            <span className="break-words min-w-0">{session.location}</span>
          </Box>
        </Stack>

        {/* Justification Text */}
        <Box
          padding={3}
          radius="md"
          className="text-xs text-text-dim bg-surface/40 border border-line/30 leading-relaxed min-w-0 break-words"
        >
          <strong className="font-semibold text-text-main">
            {isIncluded ? 'Selection Reason:' : 'Filter Reason:'}
          </strong>{' '}
          {session.justification}
        </Box>
      </Stack>
    </Box>
  );
};

export default AuditSessionCard;
