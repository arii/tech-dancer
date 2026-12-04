import { ChevronRight, CheckCircle, RefreshCw } from 'lucide-react';
import type { UXReport } from '@/features/ux-auditor/useUXAuditor';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';
import { EmptyState } from '@/components/ui/EmptyState';
import { cardVariants, listRowVariants } from '@/lib/variants';
import { sanitizeUrlForDisplay } from '@/utils/url';

export interface AuditHistoryListProps {
  reports: UXReport[];
  activeReportId?: string;
  onSelectReport: (report: UXReport) => void;
}

const AuditHistoryList = ({ reports, activeReportId, onSelectReport }: AuditHistoryListProps) => (
      <Stack gap={4} span={{ lg: 1 }}>
        <Text variant="sans" size="xs" weight="font-bold" uppercase tracking="widest" color="muted" paddingX={1}>
          Audit History
        </Text>
        <Stack className={cardVariants({ overflow: "hidden" })} border={true}>
          {reports.length === 0 && (
            <EmptyState
              compact
              title="No history"
              icon={<Icon icon={RefreshCw} size="sm" color="muted" />}
            />
          )}
          {reports.map((report) => (
            <Stack
              key={report.id}
              as="button"
              direction="row"
              onClick={() => onSelectReport(report)}
              width="full" align="center" gap={3} padding={4} border="b"
              className={listRowVariants({ active: report.id === activeReportId })}
            >
              <Box
                width={9}
                height={9}
                radius="full"
                surface={report.status === 'completed' ? 'success' : 'warning'}
                className={report.status === 'processing' ? 'animate-pulse' : ''}
                display="flex"
                align="center"
                justify="center"
                shrink={0}
              >
                {report.status === 'completed' ? <Icon icon={CheckCircle} size="sm" /> : <Icon icon={RefreshCw} size="sm" />}
              </Box>
              <Box flex={1} minWidth={0}>
                <Text variant="sans" size="sm" weight="font-bold" display="block" truncate={true} title={sanitizeUrlForDisplay(report.url)}>
                  {report.url.replace('https://', '')}
                </Text>
                <Text variant="mono" size="xs" weight="font-medium" color="muted" uppercase>
                  {new Date(report.timestamp).toLocaleTimeString()}
                </Text>
              </Box>
              <Icon icon={ChevronRight} size="sm" color="muted" />
            </Stack>
          ))}
        </Stack>
      </Stack>
);

export default AuditHistoryList;
