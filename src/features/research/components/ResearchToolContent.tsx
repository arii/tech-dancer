import { lazy, Suspense, type ComponentType } from 'react';
import { Database, Activity, Search } from 'lucide-react';
import { Box, Stack, Text, Grid } from '@/layouts/Primitives';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { PageHeader } from '@/components/ui/PageHeader';
import type { ResearchTool } from '@/config/research-tools';
import { lazyWithRetry } from '@/lib/lazyWithRetry';

// Lazy load tool components to help with bundle size
const GitOpsReviewerTool = lazy(lazyWithRetry(() => import('./GitOpsReviewerTool').then(m => ({ default: m.GitOpsReviewerTool }))));
const DeploymentImpactAnalyzerTool = lazy(lazyWithRetry(() => import('./DeploymentImpactAnalyzerTool').then(m => ({ default: m.DeploymentImpactAnalyzerTool }))));

const TOOL_REGISTRY: Record<string, ComponentType> = {
  'gitops-pr-reviewer': GitOpsReviewerTool,
  'deployment-impact-analyzer': DeploymentImpactAnalyzerTool,
};

export interface ResearchToolContentProps {
  tool: ResearchTool;
  id: string | null;
  embedded?: boolean;
}

const ResearchToolContent = ({ tool, id, embedded = false }: ResearchToolContentProps) => (
  tool.status !== 'Coming Soon' && id && TOOL_REGISTRY[id] ? (
    <Suspense fallback={
      <Box padding={20} display="flex" align="center" justify="center">
        <Activity className="animate-spin text-accent" />
      </Box>
    }>
      {(() => {
        const ToolComponent = TOOL_REGISTRY[id];
        return <ToolComponent />;
      })()}
    </Suspense>
  ) : (
    <Stack gap={12}>
      <Stack gap={4}>
        <PageHeader
          label={`PROJECT // ${embedded ? tool.taxonomyBucket || 'RESEARCH' : tool.category}`}
          title={tool.title}
          as={embedded ? 'h2' : undefined}
          paddingBottom={0}
          border="none"
        />
        <Box border radius="md" surface="default" padding="compact">
          <Text variant="body" size="lg" color="dim">{tool.description}</Text>
        </Box>
      </Stack>

      <Grid cols={{ base: 1, md: 2 }} gap={12}>
        <Stack gap={4}>
          <Text variant="mono" size="micro" color="dim" uppercase tracking="widest">Status</Text>
          <Box border radius="md" padding="compact" display="flex" align="center" gap={3}>
            <Activity className="w-4 h-4 text-accent" />
            <StatusBadge label={tool.status} />
          </Box>
        </Stack>
        <Stack gap={4}>
          <Text variant="mono" size="micro" color="dim" uppercase tracking="widest">Source</Text>
          <Box border radius="md" padding="compact" display="flex" align="center" gap={3}>
            <Database className="w-4 h-4 text-accent" />
            <Text variant="mono" size="xs">WSDC REGISTRY // PUBLIC</Text>
          </Box>
        </Stack>
      </Grid>

      {tool.status === 'Coming Soon' && (
        <Box border radius="md" padding="card" {...(embedded ? {surface: 'muted' as const, borderStyle: 'dashed'} : {className: 'bg-surface/50 border-dashed'})}>
          <Stack gap={4} align="center" textAlign="center">
            <Search className="w-8 h-8 text-accent opacity-muted" />
            <Stack gap={2}>
              <Text variant="display" size="xl">Work in Progress</Text>
              <Text variant="body" size="sm" color="dim" maxWidth="md">
                This tool is currently being built. We are finishing the data analysis and layout.
              </Text>
            </Stack>
          </Stack>
        </Box>
      )}
    </Stack>
  )
);

export default ResearchToolContent;
