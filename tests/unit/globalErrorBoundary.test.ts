// @vitest-environment jsdom
import { createElement } from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { createMemoryRouter, data, RouterProvider } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GlobalErrorBoundary } from '@/components/GlobalErrorBoundary';
import { reportError } from '@/utils/telemetry';

vi.mock('@/utils/telemetry', () => ({ reportError: vi.fn() }));

const renderRoute = (loader: () => never) => render(createElement(RouterProvider, {
  router: createMemoryRouter([{
    path: '/',
    element: createElement('div'),
    errorElement: createElement(GlobalErrorBoundary),
    loader,
  }]),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe('route error boundary', () => {
  it('renders object response data as text in development', async () => {
    vi.stubEnv('DEV', true);
    renderRoute(() => { throw data({ reason: 'incomplete record' }, { status: 422 }); });
    await screen.findByText(/"reason": "incomplete record"/);
  });

  it('can render when route data cannot be serialized', async () => {
    vi.stubEnv('DEV', true);
    const payload: { self?: unknown } = {};
    payload.self = payload;
    renderRoute(() => { throw data(payload, { status: 422 }); });
    await screen.findByText('Route error data could not be displayed.');
  });

  it('reports a thrown Error without displaying its message or stack in production', async () => {
    vi.stubEnv('DEV', false);
    const exception = new Error('internal route diagnostic');
    const { container } = renderRoute(() => { throw exception; });
    await screen.findByText('Application Error');
    expect(container.textContent).not.toContain(exception.message);
    expect(container.querySelector('pre')).toBeNull();
    expect(reportError).toHaveBeenCalledWith({
      type: 'react-error',
      message: exception.message,
      stack: exception.stack,
    });
  });
});
