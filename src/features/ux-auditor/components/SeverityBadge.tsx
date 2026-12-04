import { Box } from '@/layouts/Primitives';

export interface SeverityBadgeProps {
  severity: number;
}

const SeverityBadge = ({ severity }: SeverityBadgeProps) => {
  if (severity >= 4.0) {
    return (
      <Box display="flex" align="center" gap={1} paddingX={2} paddingY={0.5} radius="full" className="bg-error/10 text-error font-mono text-xs font-bold border border-error/30">
        <span>🔴</span>
        <span>SEV {severity.toFixed(1)}</span>
      </Box>
    );
  }
  if (severity >= 3.0) {
    return (
      <Box display="flex" align="center" gap={1} paddingX={2} paddingY={0.5} radius="full" className="bg-warning/10 text-warning font-mono text-xs font-bold border border-warning/30">
        <span>🟡</span>
        <span>SEV {severity.toFixed(1)}</span>
      </Box>
    );
  }
  return (
    <Box display="flex" align="center" gap={1} paddingX={2} paddingY={0.5} radius="full" className="bg-accent/10 text-accent font-mono text-xs font-bold border border-accent/30">
      <span>🔵</span>
      <span>SEV {severity.toFixed(1)}</span>
    </Box>
  );
};

export default SeverityBadge;
