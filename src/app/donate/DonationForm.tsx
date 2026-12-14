/* ============================================================
 * DONATION FORM — Client Component
 * ============================================================ */

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select, Checkbox, FormField } from '@/components/ui/Input';
import { donationFormSchema, type DonationFormData } from '@/lib/validation/schemas';

const donorTypes = [
  { value: 'individual', label: 'Individual Supporter' },
  { value: 'monthly', label: 'Monthly Supporter' },
  { value: 'corporate', label: 'Corporate Donor' },
  { value: 'in-kind', label: 'In-Kind Donor' },
];

const frequencies = [
  { value: 'once', label: 'Once-off' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'annually', label: 'Annually' },
];

const suggestedAmounts = [
  { amount: '250', description: 'Covers a learner\'s monthly learning materials' },
  { amount: '500', description: 'Supports a mentor-mentee pair for a month' },
  { amount: '1000', description: 'Funds a life skills workshop for 20 learners' },
  { amount: '2500', description: 'Covers a facilitator\'s monthly stipend' },
  { amount: '5000', description: 'Supports the afterschool programme for a week' },
  { amount: '10000', description: 'Funds a leadership camp for 30 young people' },
];

export function DonationForm() {
  const [formState, setFormState] = useState<DonationFormData>({
    fullName: '',
    email: '',
    telephone: '',
    donorType: 'individual',
    amount: '',
    frequency: 'once',
    message: '',
    privacyConsent: false,
  });
  const [errors, setErrors] = useState<Partial<DonationFormData>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');
  const [selectedAmount, setSelectedAmount] = useState<string>('');

  const validateField = (name: keyof DonationFormData, value: unknown) => {
    const fieldSchema = donationFormSchema.shape[name];
    if (fieldSchema) {
      const result = fieldSchema.safeParse(value);
      if (!result.success) {
        setErrors((prev) => ({ ...prev, [name]: result.error.errors[0].message }));
      } else {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[name];
          return next;
        });
      }
    }
  };

  const handleChange = (name: keyof DonationFormData, value: unknown) => {
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (name === 'amount') {
      setSelectedAmount(String(value));
    }
    validateField(name, value);
  };

  const handleAmountSelect = (amount: string) => {
    setSelectedAmount(amount);
    handleChange('amount', amount);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = donationFormSchema.safeParse(formState);
    if (!result.success) {
      const newErrors: Partial<DonationFormData> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          newErrors[err.path[0] as keyof DonationFormData] = err.message;
        }
      });
      setErrors(newErrors);
      return;
    }

    setSubmitStatus('submitting');
    setSubmitMessage('');

    try {
      const formData = new FormData();
      Object.entries(formState).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          formData.append(key, String(value));
        }
      });

      const response = await fetch('/api/donation', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus('success');
        setSubmitMessage('Thank you for your donation enquiry! We will be in touch within 3 working days to arrange secure payment.');
        setFormState({
          fullName: '',
          email: '',
          telephone: '',
          donorType: 'individual',
          amount: '',
          frequency: 'once',
          message: '',
          privacyConsent: false,
        });
        setSelectedAmount('');
      } else {
        setSubmitStatus('error');
        setSubmitMessage(data.error || 'Something went wrong. Please try again.');
        if (data.demo) {
          setSubmitStatus('success');
          setSubmitMessage('Demo mode: Enquiry received (Supabase not configured). In production, this would be saved to the database.');
        }
      }
    } catch {
      setSubmitStatus('error');
      setSubmitMessage('Network error. Please check your connection and try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid md:grid-cols-2 gap-6">
        <FormField
          label="Full Name"
          error={errors.fullName}
          required
        >
          <Input
            value={formState.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Your full name"
            required
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
          />
        </FormField>

        <FormField
          label="Email Address"
          error={errors.email}
          required
        >
          <Input
            type="email"
            value={formState.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@example.com"
            required
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
        </FormField>
      </div>

      <FormField
        label="Telephone (Optional)"
      >
        <Input
          type="tel"
          value={formState.telephone}
          onChange={(e) => handleChange('telephone', e.target.value)}
          placeholder="+27 XX XXX XXXX"
        />
      </FormField>

      <FormField
        label="Donor Type"
        error={errors.donorType}
        required
      >
        <Select
          value={formState.donorType}
          onChange={(e) => handleChange('donorType', e.target.value)}
          options={donorTypes}
          placeholder="Select donor type"
          required
          aria-describedby={errors.donorType ? 'donorType-error' : undefined}
        />
      </FormField>

      <FormField
        label="Frequency"
        error={errors.frequency}
      >
        <Select
          value={formState.frequency}
          onChange={(e) => handleChange('frequency', e.target.value)}
          options={frequencies}
          placeholder="Select frequency"
          aria-describedby={errors.frequency ? 'frequency-error' : undefined}
        />
      </FormField>

      <FormField
        label="Additional Message (Optional)"
      >
        <Textarea
          value={formState.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Any special instructions, dedication, or message..."
          minHeight={100}
        />
      </FormField>

      <FormField>
        <Checkbox
          name="privacyConsent"
          label="I agree to the Privacy Policy and consent to HYA processing my information for donation purposes."
          checked={formState.privacyConsent}
          onChange={(checked) => handleChange('privacyConsent', checked)}
          required
          error={errors.privacyConsent}
        />
      </FormField>

      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <Button type="submit" size="lg" variant="primary" disabled={submitStatus === 'submitting'} className="w-full sm:w-auto">
          {submitStatus === 'submitting' ? 'Submitting...' : 'Submit Enquiry'}
        </Button>
        <Button type="button" size="lg" variant="secondary" onClick={() => {
          setFormState({
            fullName: '',
            email: '',
            telephone: '',
            donorType: 'individual',
            amount: '',
            frequency: 'once',
            message: '',
            privacyConsent: false,
          });
          setSelectedAmount('');
        }} className="w-full sm:w-auto">
          Clear Form
        </Button>
      </div>

      <p className="text-[var(--text-xs)] text-[var(--color-neutral-3)] text-center">
        By submitting this form, you agree to our <a href="/privacy-policy" className="underline hover:text-[var(--color-accent)]">Privacy Policy</a>. We will contact you to arrange secure payment.
      </p>

      {submitStatus === 'success' && (
        <div className="mt-6 p-4 bg-[var(--color-success)]/10 border border-[var(--color-success)]/30 rounded-[var(--radius-xl)]" role="alert">
          <div className="flex items-start gap-3">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-success)]" aria-hidden="true">
              <path d="M20 6L9 17l-5-5" />
            </svg>
            <p className="text-[var(--text-md)] text-[var(--color-ink)]">{submitMessage}</p>
          </div>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="mt-6 p-4 bg-[var(--color-error)]/10 border border-[var(--color-error)]/30 rounded-[var(--radius-xl)]" role="alert">
          <div className="flex items-start gap-3">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-error)]" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
            <p className="text-[var(--text-md)] text-[var(--color-ink)]">{submitMessage}</p>
          </div>
        </div>
      )}
    </form>
  );
}