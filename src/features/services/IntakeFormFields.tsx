import type { ChangeEvent, FormEvent } from 'react';
import { Shield } from 'lucide-react';
import { Box, Stack, Button, Grid } from '@/layouts/Primitives';

const Spinner = () => (
  <Box
    as="svg"
    className="animate-spin h-5 w-5 text-current inline-block"
    marginRight={2}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
    />
    </Box>
);

const inputProps = {
  width: "full",
  radius: "lg",
  border: true,
  paddingX: 4,
  paddingY: 3,
  className: "bg-surface-alt border-line/60 text-text-main placeholder-dim/50 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all text-sm font-sans"
} as const;

interface IntakeFormFieldsProps {
  formData: { fullName: string; email: string; notes: string };
  status: 'idle' | 'submitting' | 'success' | 'error';
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export function IntakeFormFields({ formData, status, onChange, onSubmit }: IntakeFormFieldsProps) {
  return (
    <Box as="form" onSubmit={onSubmit} width="full">
      <Stack gap={4}>
        <Grid cols={{ base: 1, sm: 2 }} gap={4}>
          <Stack gap={1.5}>
            <label htmlFor="fullName" className="text-xs font-medium font-sans text-text-main/90">Full Name *</label>
            <Box
              as="input"
              type="text"
              id="fullName"
              name="fullName"
              required
              value={formData.fullName}
              onChange={onChange}
              placeholder="Jane Doe"
              {...inputProps}
            />
          </Stack>
          <Stack gap={1.5}>
            <label htmlFor="email" className="text-xs font-medium font-sans text-text-main/90">Email Address *</label>
            <Box
              as="input"
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={onChange}
              placeholder="you@example.com"
              {...inputProps}
            />
          </Stack>
        </Grid>

        <Stack gap={1.5}>
          <label htmlFor="notes" className="text-xs font-medium font-sans text-text-main/90">Project Scope & Notes *</label>
          <Box
            as="textarea"
            id="notes"
            name="notes"
            required
            rows={4}
            value={formData.notes}
            onChange={onChange}
            placeholder=""
            {...inputProps}
            className={`${inputProps.className} resize-none`}
          />
        </Stack>

        <Stack gap={2.5} marginTop={1}>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            width="full"
            disabled={status === 'submitting'}
            aria-busy={status === 'submitting'}
            className="shadow-md font-semibold disabled:opacity-60 disabled:cursor-not-allowed transition-all"
          >
            <Stack direction="row" align="center" justify="center">
              {status === 'submitting' ? (
                <>
                  <Spinner />
                  <span>Sending...</span>
                </>
              ) : (
                'Send Message →'
              )}
            </Stack>
          </Button>
          <Stack direction="row" align="center" justify="center" gap={1.5} className="text-text-dim text-xs text-center">
            <Shield size={13} className="text-accent" />
            <span>Strict confidentiality guaranteed · Zero spam policy</span>
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
}
