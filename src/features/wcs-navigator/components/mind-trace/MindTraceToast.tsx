import { CheckCircle2, X } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';
import type { FeedbackToastMessage } from '../../hooks/useFeedbackToast';

export interface MindTraceToastProps {
  message: FeedbackToastMessage;
  onDismiss: () => void;
}

const MindTraceToast = ({ message, onDismiss }: MindTraceToastProps) => (
    <Box
      role="status"
      aria-live="polite"
      padding={4}
      radius="xl"
      border
      shadow="2xl"
      className="fixed bottom-6 right-4 sm:right-6 md:right-8 z-50 max-w-sm w-full bg-surface-alt/95 backdrop-blur-xl border-brand-cyan/40 motion-safe:transition-all"
    >
      <Box display="flex" align="start" justify="between" gap={3}>
        <Box display="flex" align="start" gap={3}>
          <Box padding={1.5} radius="full" className="bg-brand-cyan/20 text-brand-cyan shrink-0">
            <Icon icon={CheckCircle2} size="sm" color="accent" />
          </Box>
          <Stack gap={0.5}>
            <Text weight="font-bold" size="sm" color="main">
              {message.title}
            </Text>
            <Text size="xs" color="dim" leading="relaxed">
              <span className="text-white font-mono font-semibold">{message.file}</span> {message.message}
            </Text>
          </Stack>
        </Box>
        <Box
          as="button"
          type="button"
          aria-label="Dismiss notification"
          onClick={onDismiss}
          className="text-text-dim hover:text-white cursor-pointer"
        >
          <Icon icon={X} size="xs" />
        </Box>
      </Box>
    </Box>
);

export default MindTraceToast;
