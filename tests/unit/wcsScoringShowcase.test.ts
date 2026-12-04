// @vitest-environment jsdom
import { createElement } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { asyncBufferFromUrl, parquetReadObjects } from 'hyparquet';
import { WCSScraperTool } from '@/features/research/components/WCSScraperTool';

vi.mock('hyparquet', () => ({
  asyncBufferFromUrl: vi.fn(),
  parquetReadObjects: vi.fn(),
}));
vi.mock('@/features/research/components/WCSChartContainers', () => ({
  ScoreDistributionChart: () => null,
  AvgScoreTrendChart: () => null,
}));

const renderShowcase = () => render(createElement(MemoryRouter, null, createElement(WCSScraperTool)));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

describe('WCS scoring showcase', () => {
  it.each([
    [404, /scoring dataset is not published/i],
    [503, /data synchronisation failed/i],
  ])('retains methodology without interactive data tools on HTTP %i', async (status, notice) => {
    vi.mocked(asyncBufferFromUrl).mockRejectedValue(new Error('range request failed'));
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status })));
    renderShowcase();
    await screen.findByText(notice);
    expect(screen.getByRole('button', { name: /data integrity & architecture/i })).toBeDefined();
    expect(screen.queryByTestId('wcs-search-input')).toBeNull();
    expect(screen.queryByText('EXPORT_CSV')).toBeNull();
    expect(screen.queryByText('EXPORT_PDF_REPORT')).toBeNull();
    expect(screen.getByTestId('kpi-total-events').textContent).toBe('—');
  });

  it('keeps data controls and distinguishes a loaded search with no matches', async () => {
    vi.mocked(parquetReadObjects).mockResolvedValue([{
      Dancer_ID: '12', competitor_name: 'Fixture Dancer', result_id: '1', event_title: 'Fixture Event',
      event_date: '01/01/2026', Registry_Points_Sum: 20, Promoted: true,
    }]);
    renderShowcase();
    await screen.findByText('Fixture Dancer');
    expect(screen.getByText('EXPORT_CSV')).toBeDefined();
    expect(screen.getByText('EXPORT_PDF_REPORT')).toBeDefined();
    fireEvent.change(screen.getByTestId('wcs-search-input'), { target: { value: 'No such dancer' } });
    await screen.findByText('No results found for this search.');
    expect(screen.getByTestId('kpi-total-events').textContent).toBe('1');
  });
});
