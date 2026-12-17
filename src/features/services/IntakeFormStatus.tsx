import { Calendar } from 'lucide-react';
import { Box, Stack, Button } from '@/layouts/Primitives';

interface IntakeFormStatusProps {
  status: 'idle' | 'submitting' | 'success' | 'error';
  calendarUrl: string;
  onOpenBookingModal?: () => void;
}

export function IntakeFormStatus({ status, calendarUrl, onOpenBookingModal }: IntakeFormStatusProps) {
  return (
    <>
      {status === 'success' && (
        <Stack gap={3}>
          <Box
            role="status"
            aria-live="polite"
            padding={4}
            radius="lg"
            border
            className="bg-success/20 border-success/40 text-success text-sm"
          >
            <strong>Message sent!</strong> Thanks for reaching out. I&apos;ll review your project details and get back to you shortly.
          </Box>
          {onOpenBookingModal ? (
            <Button
              type="button"
              onClick={onOpenBookingModal}
              variant="primary"
              size="lg"
              width="full"
              className="shadow-md font-semibold"
            >
              <Stack direction="row" align="center" justify="center" gap={2}>
                <Calendar size={18} />
                <span>Book Discovery Call on Calendar →</span>
              </Stack>
            </Button>
          ) : (
            <Button
              as="a"
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
              width="full"
              className="shadow-md font-semibold"
            >
              <Stack direction="row" align="center" justify="center" gap={2}>
                <Calendar size={18} />
                <span>Book Discovery Call on Calendar →</span>
              </Stack>
            </Button>
          )}
        </Stack>
      )}

      {status === 'error' && (
        <Box
          role="alert"
          aria-live="assertive"
          padding={4}
          radius="lg"
          border
          className="bg-error/20 border-error/40 text-error text-sm"
        >
          <strong>Something went wrong.</strong> Please try again later, or reach out directly at{' '}
          <a
            href="mailto:ari@boomtick.blog"
            className="underline hover:text-white transition-colors"
          >
            ari@boomtick.blog
          </a>.
        </Box>
      )}
    </>
  );
}
