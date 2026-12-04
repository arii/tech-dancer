import type { ChangeEvent, FocusEvent } from 'react';
import { Trash2 } from 'lucide-react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';
import { cardVariants } from '@/lib/variants';

export interface AuditInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  helpText?: string;
  isPassword?: boolean;
  onClear?: () => void;
  id?: string;
  name?: string;
}

const AuditInput = ({ label, value, onChange, type = "text", placeholder, helpText, isPassword, onClear, id, name }: AuditInputProps) => (
  <Stack gap={1}>
    <Stack
      direction="row"
      align="center"
      gap={3}
      padding={2}
      className={cardVariants()}
    >
      <Text variant="mono" size="xs" color="muted" paddingLeft={2} uppercase weight="font-bold">{label}</Text>
      <Box
        as="input"
        id={id}
        name={name}
        type={isPassword ? "password" : type}
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        onFocus={(e: FocusEvent<HTMLInputElement>) => e.target.select()}
        className="bg-bg border-none focus:ring-2 focus:ring-accent outline-none font-mono text-text-main truncate text-sm"
        flex={1}
        minWidth={0}
        paddingX={4}
        paddingY={2}
        radius="md"
        placeholder={placeholder}
        autoComplete={isPassword ? "new-password" : "off"}
      />
      {onClear && value && (
        <Box
          as="button"
          onClick={onClear}
          display="flex"
          align="center"
          justify="center"
          padding={2}
          radius="md"
          className="hover:bg-surface-alt text-dim hover:text-error transition-colors"
        >
          <Icon icon={Trash2} size="sm" />
        </Box>
      )}
    </Stack>
    {helpText && (
      <Text variant="sans" size="xs" color={isPassword ? "warning" : "muted"} paddingX={2} weight={isPassword ? "font-medium" : "normal"}>
        {helpText}
      </Text>
    )}
  </Stack>
);

export default AuditInput;
