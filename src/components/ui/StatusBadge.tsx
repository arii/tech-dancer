import { Text } from '@/layouts/Primitives';

export const StatusBadge = ({ label, className }: { label?: string; className?: string }) => {
  if (!label) return null;
  return <Text size="xs" color="dim" className={className}>{label}</Text>;
};
