import { useEffect } from 'react';
import { useRouteError, isRouteErrorResponse, useNavigate } from 'react-router-dom';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { ActionButton } from '@/components/ui/ActionButton';
import { isChunkLoadError, handleChunkLoadError } from '@/lib/lazyWithRetry';
import { reportError } from '@/utils/telemetry';

const describeRouteData = (data: unknown): string => {
  if (typeof data === 'string') return data;
  try {
    return JSON.stringify(data, null, 2) ?? '';
  } catch {
    return 'Route error data could not be displayed.';
  }
};

export function GlobalErrorBoundary() {
  const error = useRouteError();
  const navigate = useNavigate();
  const routeError = isRouteErrorResponse(error) ? error : null;
  const exception = error instanceof Error ? error : null;
  const message = routeError
    ? `${routeError.status} ${routeError.statusText}`
    : exception?.message || (typeof error === 'string' ? error : 'An unexpected error occurred.');

  useEffect(() => {
    reportError({ message, type: 'react-error', stack: exception?.stack });
    if (isChunkLoadError(exception ?? message)) {
      handleChunkLoadError(exception ?? message);
    }
  }, [error, exception, message]);

  const errorDetail = import.meta.env.DEV
    ? routeError ? describeRouteData(routeError.data) : exception?.stack
    : '';

  return (
    <Stack
      as="main"
      id="main-content"
      display="flex"
      align="center"
      justify="center"
      minHeight="screen"
      padding={6}
      surface="main"
    >
      <Stack gap={8} align="center" maxWidth="2xl" textAlign="center">
        <Box
          padding={4}
          radius="full"
          emphasis="low"
          className="bg-error/10 text-error"
        >
          <Text variant="headline" size="5xl">⚠️</Text>
        </Box>
        
        <Stack gap={3}>
          <Text variant="h2" weight="bold">
            Application Error
          </Text>
          <Text color="dim">
            We've encountered an issue while rendering this page.
          </Text>
        </Stack>

        {import.meta.env.DEV && <Box
          padding={4}
          radius="md"
          surface="sunken"
          width="full"
          maxHeight={72}
          overflow="auto"
          textAlign="left"
          border
          className="border-line/50"
        >
          <Text weight="bold" color="error" marginBottom={2} display="block">
            {message}
          </Text>
          {errorDetail && (
            <Text
              as="pre"
              size="xs"
              className="opacity-high font-mono whitespace-pre-wrap"
            >
              {errorDetail}
            </Text>
          )}
        </Box>}

        <Stack direction="row" gap={4}>
          <ActionButton
            variant="ghost"
            paddingX={6}
            paddingY={3}
            onClick={() => window.location.reload()}
          >
            Reload Page
          </ActionButton>
          <ActionButton
            variant="primary"
            paddingX={6}
            paddingY={3}
            onClick={() => navigate('/')}
          >
            Go to Home
          </ActionButton>
        </Stack>
      </Stack>
    </Stack>
  );
}
