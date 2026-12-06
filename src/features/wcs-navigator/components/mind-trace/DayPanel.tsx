import type { ReactNode } from 'react';
import { Calendar } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import type { AuditSession, ThemeDressCode } from '../../types';
import SessionCard from './SessionCard';
import ThemeCard from './ThemeCard';

export interface DayPanelProps {
  title: string;
  label: string;
  sessions: AuditSession[];
  onToggleSession: (id: string) => void;
  theme?: ThemeDressCode;
  emptyMessage?: string;
  children?: ReactNode;
}

const DayPanel = ({ title, label, sessions, onToggleSession, theme, emptyMessage, children }: DayPanelProps) => (
  <Stack gap={4} width="full" padding={5} radius="xl" border className="bg-surface-alt/30 border-line/40">
    <Stack direction="row" align="center" justify="between" paddingBottom={2} className="border-b border-line/30">
      <Stack direction="row" align="center" gap={2}>
        <Calendar className="w-4 h-4 text-brand-cyan" />
        <Text as="h3" weight="font-bold" size="base" color="main">
          {title}
        </Text>
      </Stack>
      <Text size="xs" color="dim">{label}</Text>
    </Stack>
    {children}
    {sessions.length > 0 ? (
      <Stack gap={2.5} width="full">
        {sessions.map((session) => (
          <SessionCard key={session.id} session={session} onToggleSession={onToggleSession} />
        ))}
      </Stack>
    ) : emptyMessage ? (
      <Box padding={4} className="text-center bg-surface/30 rounded-xl border border-line/30">
        <Text size="xs" color="dim">{emptyMessage}</Text>
      </Box>
    ) : null}
    <ThemeCard theme={theme} />
  </Stack>
);

export default DayPanel;
