import { useState } from 'react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { CALENDAR_BOOKING_URL } from '@/config/constants';
import { IntakeFormStatus } from './IntakeFormStatus';
import { IntakeFormFields } from './IntakeFormFields';

export interface IntakeFormProps {
  onOpenBookingModal?: () => void;
}

export const IntakeForm = ({ onOpenBookingModal }: IntakeFormProps = {}) => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    notes: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    const deploymentId = import.meta.env.VITE_MAILING_LIST_DEPLOYMENT_ID;

    if (!deploymentId) {
      console.warn("Deployment ID is not set. Simulating success.");
      setStatus('success');
      return;
    }

    try {
      const data = new FormData();
      // Map form fields to GAS parameter names: name, email, message
      data.append('name', formData.fullName);
      data.append('email', formData.email);
      data.append('message', formData.notes);

      await fetch(`https://script.google.com/macros/s/${deploymentId}/exec`, {
        method: 'POST',
        body: data,
        mode: 'no-cors'
      });
      setStatus('success');
      setFormData({ fullName: '', email: '', notes: '' });
    } catch (error) {
      console.error("Form submission failed:", error);
      setStatus('error');
    }
  };

  const calendarUrl = import.meta.env.VITE_CALENDAR_BOOKING_URL || CALENDAR_BOOKING_URL;

  return (
    <Box
      id="intake-form"
      border
      radius="2xl"
      padding={{ base: 6, sm: 8, md: 10 }}
      surface="default"
      maxWidth="2xl"
      marginX="auto"
      className="border-line/60 bg-surface/90 shadow-2xl relative"
    >
      <Stack gap={6}>
        <Stack gap={2} className="text-center">
          <Text as="h2" variant="headline" size="2xl" weight="font-bold" tracking="wordmark">Request a Consultation</Text>
          <Text variant="body" size="sm" color="dim" leading="relaxed" marginX="auto" maxWidth="lg">
            Whether you're looking to build a new site or need ongoing management for your existing systems, tell us about your practice, current setup, and goals.
          </Text>
          <Text variant="body" size="xs" color="dim" marginTop={1}>
            Need immediate scheduling?{' '}
            {onOpenBookingModal ? (
              <Box
                as="button"
                type="button"
                onClick={onOpenBookingModal}
                padding={0}
                className="text-accent hover:underline font-medium inline-block cursor-pointer bg-transparent border-0"
              >
                Book a 20-minute Discovery Call directly →
              </Box>
            ) : (
              <Box
                as="a"
                href={calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline font-medium"
              >
                Book a 20-minute Discovery Call directly →
              </Box>
            )}
          </Text>
        </Stack>

        <IntakeFormStatus status={status} calendarUrl={calendarUrl} onOpenBookingModal={onOpenBookingModal} />

        <IntakeFormFields formData={formData} status={status} onChange={handleChange} onSubmit={handleSubmit} />
      </Stack>
    </Box>
  );
};
