import { useState } from 'react';
import { Smartphone, Monitor, Tablet } from 'lucide-react';
import { VIEWPORTS, type ViewportAnalysis, type UXReport } from '@/features/ux-auditor/useUXAuditor';
import { Box, Stack, Grid, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';
import CopyPromptButton from './CopyPromptButton';
import FindingsTable from './FindingsTable';
import ViewportFrame from './ViewportFrame';

const viewportIcons = {
  Mobile: <Icon icon={Smartphone} size="md" />,
  Tablet: <Icon icon={Tablet} size="md" />,
  Desktop: <Icon icon={Monitor} size="md" />,
  Laptop: <Icon icon={Monitor} size="md" />,
  Ultrawide: <Icon icon={Monitor} size="md" />,
};

export interface CondensedReportMatrixProps {
  report: UXReport;
}

const CondensedReportMatrix = ({ report }: CondensedReportMatrixProps) => {
  const [activeTab, setActiveTab] = useState<string>('All');

  const availableViewports = VIEWPORTS.filter(
    vp => report[`findings_${vp.name.toLowerCase()}`] || report[`image_${vp.name.toLowerCase()}`]
  );

  const selectedVp = VIEWPORTS.find(vp => vp.name === activeTab) || availableViewports[0] || VIEWPORTS[0];
  const activeSnapshotSrc = report[`image_${selectedVp.name.toLowerCase()}`] as string | undefined;

  const allItems = VIEWPORTS.flatMap(vp => {
    const data = report[`findings_${vp.name.toLowerCase()}`] as ViewportAnalysis | undefined;
    if (!data?.improvements) return [];
    // Stable per-finding id: a report's findings never reorder, and the viewport name keeps ids unique across tabs.
    return data.improvements.map((imp, i) => ({
      ...imp,
      id: `${vp.name}-${i}`,
      viewportName: vp.name
    }));
  });

  const filteredItems = activeTab === 'All'
    ? allItems
    : allItems.filter(i => i.viewportName === activeTab);

  return (
    <Stack gap={6} width="full">
      {availableViewports.map(vp => {
        const data = report[`findings_${vp.name.toLowerCase()}`] as ViewportAnalysis | undefined;
        if (!data || (activeTab !== 'All' && activeTab !== vp.name)) return null;
        return (
          <Stack key={vp.name} gap={1}>
            <Text size="sm">
              {vp.name}: {data.unavailable ?? 'Audit complete'}.{data.unavailable && ` ${data.summary}`}
            </Text>
            {data.unavailable && <CopyPromptButton suggestion={data.summary} />}
          </Stack>
        );
      })}
      {/* Viewport Tabs */}
      <Stack direction="row" align="center" gap={2} overflow="auto" paddingBottom={1} border="b">
        <Box
          as="button"
          onClick={() => setActiveTab('All')}
          paddingX={4}
          paddingY={2}
          radius="md"
          className={`font-sans text-xs font-bold transition-colors ${
            activeTab === 'All'
              ? 'bg-accent text-bg shadow-sm'
              : 'surface-muted text-muted hover:text-text-main'
          }`}
        >
          All Viewports ({allItems.length})
        </Box>
        {availableViewports.map(vp => {
          const count = (report[`findings_${vp.name.toLowerCase()}`] as ViewportAnalysis | undefined)?.improvements?.length || 0;
          return (
            <Box
              key={vp.name}
              as="button"
              onClick={() => setActiveTab(vp.name)}
              display="flex"
              align="center"
              gap={2}
              paddingX={4}
              paddingY={2}
              radius="md"
              className={`font-sans text-xs font-bold transition-colors ${
                activeTab === vp.name
                  ? 'bg-accent text-bg shadow-sm'
                  : 'surface-muted text-muted hover:text-text-main'
              }`}
            >
              {viewportIcons[vp.name as keyof typeof viewportIcons]}
              <span>{vp.name}</span>
              <span className="opacity-75">({count})</span>
            </Box>
          );
        })}
      </Stack>

      {/* Snapshot Preview & Compact Table Matrix */}
      <Grid cols={{ base: 1, xl: 12 }} gap={6}>
        {/* CORS-Free Snapshot Preview Pane */}
        <Box span={{ base: 1, xl: 5 }} minHeight={350}>
          <ViewportFrame
            key={activeSnapshotSrc || selectedVp.name}
            imageSrc={activeSnapshotSrc}
            width={selectedVp.width}
            height={selectedVp.height}
            vpName={selectedVp.name}
          />
        </Box>

        {/* Compact Micro-Matrix Table */}
        <Box span={{ base: 1, xl: 7 }}>
          <FindingsTable items={filteredItems} />
        </Box>
      </Grid>
    </Stack>
  );
};

export default CondensedReportMatrix;
