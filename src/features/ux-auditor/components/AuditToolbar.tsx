import type { ChangeEvent, FocusEvent, FormEvent } from 'react';
import { Camera, RefreshCw } from 'lucide-react';
import { Box, Stack } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';
import { PageHeader } from '@/components/ui/PageHeader';
import { cardVariants } from '@/lib/variants';
import { sanitizeUrlForDisplay } from '@/utils/url';
import AuditInput from './AuditInput';

export interface AuditToolbarProps {
  url: string;
  onUrlChange: (url: string) => void;
  isAnalyzing: boolean;
  onRunAudit: (url: string) => void;
  customApiKey: string;
  onCustomApiKeyChange: (key: string) => void;
  snapshotService: string;
  onSnapshotServiceChange: (service: string) => void;
}

/** Page header plus the URL / API key / snapshot-service form that starts an audit. */
const AuditToolbar = ({
  url,
  onUrlChange,
  isAnalyzing,
  onRunAudit,
  customApiKey,
  onCustomApiKeyChange,
  snapshotService,
  onSnapshotServiceChange,
}: AuditToolbarProps) => (
    <Stack
        direction={{ base: 'col', xl: 'row' }}
        align={{ base: 'stretch', xl: 'center' }}
      justify="between"
      gap={6}
      border="b" paddingBottom={6}
    >
      <Box>
        <PageHeader
          label="Visual UX Auditor"
          title="Multimodal AI Analysis"
          description="Automated visual regression and UX improvement suggestions across viewports."
        />
      </Box>

      <Stack gap={4} as="form" autoComplete="off" onSubmit={(e: FormEvent<HTMLFormElement>) => { e.preventDefault(); if (!isAnalyzing) onRunAudit(url); }}>
        <Stack
          direction="row"
          align="center"
          gap={3}
          padding={2}
          className={cardVariants()}
        >
          <Box
            as="input"
            id="audit-url"
            name="audit-url"
            type="url"
            autoComplete="off"
            value={url}
            title={sanitizeUrlForDisplay(url)}
            onChange={(e: ChangeEvent<HTMLInputElement>) => onUrlChange(e.target.value)}
            onFocus={(e: FocusEvent<HTMLInputElement>) => e.target.select()}
            className="bg-bg border-none focus:ring-2 focus:ring-accent outline-none font-mono text-text-main text-sm"
              flex={1}
              minWidth={0}
            paddingX={4}
            paddingY={2}
            radius="md"
            placeholder="https://..."
            aria-label="URL to audit"
          />
          <Box
            as="button"
            onClick={() => { if (!isAnalyzing) onRunAudit(url); }}
            disabled={isAnalyzing}
            display="flex"
            align="center"
            gap={2}
            className="bg-accent hover:opacity-solid text-bg font-bold transition-all disabled:opacity-muted"
            paddingX={6}
            paddingY={2}
            radius="md"
          >
            {isAnalyzing ? <Icon icon={RefreshCw} size="sm" className="animate-spin" /> : <Icon icon={Camera} size="sm" />}
            {isAnalyzing ? 'Auditing...' : 'Start Audit'}
          </Box>
        </Stack>
        <AuditInput
          id="audit-api-key"
          name="audit-api-key"
          label="API KEY"
          value={customApiKey}
          onChange={onCustomApiKeyChange}
          isPassword
          placeholder="OpenAI or Gemini API Key (optional override)"
          onClear={() => onCustomApiKeyChange("")}
          helpText="API keys are kept strictly in active memory for this session and are never persisted to local or session storage."
        />

        <AuditInput
          id="audit-snapshot-service"
          name="audit-snapshot-service"
          label="SNAPSHOT SERVICE"
          value={snapshotService}
          onChange={onSnapshotServiceChange}
          type="url"
          placeholder="Custom service URL with {url}, {width}, {height} (optional)"
          helpText='Use {"{url}"}, {"{width}"}, and {"{height}"} as placeholders. Example: https://api.service.com?url={"{url}"}&size={"{width}"}x{"{height}"}'
        />
      </Stack>
    </Stack>
);

export default AuditToolbar;
