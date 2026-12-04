import { CheckCircle, Copy, Github, RefreshCw } from 'lucide-react';
import type { UXReport } from '@/features/ux-auditor/useUXAuditor';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';
import { actionButtonVariants, cardVariants } from '@/lib/variants';
import { sanitizeUrlForDisplay } from '@/utils/url';

export interface ActiveReportHeaderProps {
  report: UXReport;
  isCopiedMarkdown: boolean;
  isExportingToGithub: boolean;
  onCopyMarkdown: () => void;
  onExportToGithub: () => void;
}

const ActiveReportHeader = ({ report, isCopiedMarkdown, isExportingToGithub, onCopyMarkdown, onExportToGithub }: ActiveReportHeaderProps) => (
        <Stack
          padding={6}
          className={cardVariants()}
          justify="between" align={{ base: "start", md: "center" }} 
          gap={6} direction={{ base: "col", md: "row" }}
          width="full"
        >
          <Stack gap={1} minWidth={0} flex={1}>
            <Text variant="sans" size="xs" weight="font-bold" color="accent" uppercase tracking="widest" display="block">
              Current Session
            </Text>
            <Text
              variant="sans"
              size="xl"
              weight="font-black"
              display="block"
              truncate={true}
              title={sanitizeUrlForDisplay(report.url)}
            >
              {report.url}
            </Text>
          </Stack>
          <Stack direction={{ base: 'col', sm: 'row' }} gap={3} shrink={0} width={{ base: 'full', sm: 'auto' }} align={{ base: 'stretch', sm: 'center' }}>
            <Box
              as="button"
              onClick={onCopyMarkdown}
              display="flex"
              align="center"
              justify="center"
              gap={2}
              className={actionButtonVariants({ variant: "default" })}
              surface="muted" 
              color="muted"
              paddingX={4}
              paddingY={2}
              radius="xl"
              width={{ base: 'full', sm: 'auto' }}
            >
              {isCopiedMarkdown ? <Icon icon={CheckCircle} size="sm" /> : <Icon icon={Copy} size="sm" />}
              {isCopiedMarkdown ? 'Copied' : 'Copy MD Matrix'}
            </Box>
            <Box
              as="button"
              onClick={onExportToGithub}
              disabled={report.status === 'processing' || isExportingToGithub}
              display="flex"
              align="center"
              justify="center"
              gap={2}
              className={actionButtonVariants({ variant: "primary" })}
              paddingX={6}
              paddingY={2}
              radius="xl"
              width={{ base: 'full', sm: 'auto' }}
            >
              {isExportingToGithub ? <Icon icon={RefreshCw} size="sm" className="animate-spin" /> : <Icon icon={Github} size="sm" />}
              <span className="whitespace-nowrap">{isExportingToGithub ? 'Exporting...' : 'Export Issue'}</span>
            </Box>
          </Stack>
        </Stack>
);

export default ActiveReportHeader;
