import { Camera } from 'lucide-react';
import { useUXAuditor } from '@/features/ux-auditor/useUXAuditor';
import ActiveReportHeader from '@/features/ux-auditor/components/ActiveReportHeader';
import AuditEvaluationScope from '@/features/ux-auditor/components/AuditEvaluationScope';
import AuditHistoryList from '@/features/ux-auditor/components/AuditHistoryList';
import AuditToolbar from '@/features/ux-auditor/components/AuditToolbar';
import CondensedReportMatrix from '@/features/ux-auditor/components/CondensedReportMatrix';
import { Stack, Grid, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';
import { SEO } from '@/components/SEO';
import { BASE_URL } from '@/config/constants';
import { RESEARCH_TOOLS } from '@/config/research-tools';
import { EmptyState } from '@/components/ui/EmptyState';

export default function UXAuditor() {
  const toolConfig = RESEARCH_TOOLS.find(t => t.id === 'ux-auditor');

  const {
    reports,
    isAnalyzing,
    activeReport,
    setActiveReport,
    url,
    setUrl,
    customApiKey,
    setCustomApiKey,
    snapshotService,
    setSnapshotService,
    selectedViewports,
    setSelectedViewports,
    selectedFoci,
    setSelectedFoci,
    selectedPreset,
    setSelectedPreset,
    isCopiedMarkdown,
    isExportingToGithub,
    runUXAudit,
    exportToGithub,
    copyMarkdown,
  } = useUXAuditor();

  return (
    <Stack gap={8} width="full" data-testid="ux-auditor-container">
      <SEO
        title="Visual UX Auditor | Perception Telemetry System"
        description="Run automated visual UX audits on any URL using multimodal AI. Identify usability issues and get improvement suggestions for Mobile, Tablet, and Desktop."
        canonical={`${BASE_URL}${toolConfig?.canonicalPath || '/ux-auditor'}`}
        noindex
      />
      <AuditToolbar
        url={url}
        onUrlChange={setUrl}
        isAnalyzing={isAnalyzing}
        onRunAudit={runUXAudit}
        customApiKey={customApiKey}
        onCustomApiKeyChange={setCustomApiKey}
        snapshotService={snapshotService}
        onSnapshotServiceChange={setSnapshotService}
      />

      <Grid cols={{ base: 1, lg: 4 }} gap={8}>
        {/* Reports List */}
        <Stack gap={4} span={{ lg: 1 }}>
          <Text variant="sans" size="xs" weight="font-bold" uppercase tracking="widest" color="muted" paddingX={1}>
            Audit History
          </Text>
          <AuditHistoryList
            reports={reports}
            activeReportId={activeReport?.id}
            onSelectReport={setActiveReport}
          />
        </Stack>

        {/* Scoped Configuration Controls & Detailed View */}
        <Stack gap={6} span={{ lg: 3 }} width="full">
          <AuditEvaluationScope
            selectedViewports={selectedViewports}
            setSelectedViewports={setSelectedViewports}
            selectedFoci={selectedFoci}
            setSelectedFoci={setSelectedFoci}
            selectedPreset={selectedPreset}
            setSelectedPreset={setSelectedPreset}
          />

          {activeReport ? (
            <>
              <ActiveReportHeader
                report={activeReport}
                isCopiedMarkdown={isCopiedMarkdown}
                isExportingToGithub={isExportingToGithub}
                onCopyMarkdown={copyMarkdown}
                onExportToGithub={exportToGithub}
              />

              {/* Matrix Table & Snapshot Section */}
              <CondensedReportMatrix report={activeReport} />
            </>
          ) : (
            <EmptyState
              minHeight={400}
              icon={<Icon icon={Camera} size="xl" color="muted" />}
              title="Ready to Audit"
              description="Configure your evaluation scope above and enter a URL to start the CORS-free visual analysis."
            />
          )}
        </Stack>
      </Grid>
    </Stack>
  );
}
