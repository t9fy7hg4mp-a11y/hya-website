/* ============================================================
 * PARTNERSHIP FORM — Client Component
 * ============================================================ */

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select, Checkbox, FormField } from '@/components/ui/Input';
import { partnershipFormSchema, type PartnershipFormData } from '@/lib/validation/schemas';

const partnershipTypes = [
  { value: 'corporate-sponsorship', label: 'Corporate Sponsorship' },
  { value: 'programme-sponsorship', label: 'Programme Sponsorship' },
  { value: 'educational-partnership', label: 'Educational Partnership' },
  { value: 'community-partnership', label: 'Community Partnership' },
  { value: 'in-kind-donation', label: 'In-Kind Donation' },
  { value: 'volunteer-partnership', label: 'Volunteer Partnership' },
  { value: 'grant-funding', label: 'Grant Funding' },
  { value: 'foundation-partnership', label: 'Foundation Partnership' },
  { value: 'other', label: 'Other' },
];

export function PartnershipForm() {
  const [formState, setFormState] = useState<PartnershipFormData>({
    organisationName: '',
    contactPerson: '',
    jobTitle: '',
    email: '',
    telephone: '',
    partnershipType: 'corporate-sponsorship',
    proposedContribution: '',
    message: '',
    privacyConsent: false,
  });
  const [errors, setErrors] = useState<Partial<PartnershipFormData>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const validateField = (name: keyof PartnershipFormData, value: unknown) => {
    const fieldSchema = partnershipFormSchema.shape[name];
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

  const handleChange = (name: keyof PartnershipFormData, value: unknown) => {
    setFormState((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = partnershipFormSchema.safeParse(formState);
    if (!result.success) {
      const newErrors: Partial<PartnershipFormData> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          newErrors[err.path[0] as keyof PartnershipFormData] = err.message;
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

      const response = await fetch('/api/partnership', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus('success');
        setSubmitMessage('Thank you for your partnership enquiry! We will be in touch within 3 working days.');
        setFormState({
          organisationName: '',
          contactPerson: '',
          jobTitle: '',
          email: '',
          telephone: '',
          partnershipType: 'corporate-sponsorship',
          proposedContribution: '',
          message: '',
          privacyConsent: false,
        });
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
          label="Organisation Name"
          error={errors.organisationName}
          required
        >
          <Input
            value={formState.organisationName}
            onChange={(e) => handleChange('organisationName', e.target.value)}
            placeholder="Your organisation's name"
            required
            aria-describedby={errors.organisationName ? 'organisationName-error' : undefined}
          />
        </FormField>

        <FormField
          label="Contact Person"
          error={errors.contactPerson}
          required
        >
          <Input
            value={formState.contactPerson}
            onChange={(e) => handleChange('contactPerson', e.target.value)}
            placeholder="Full name of contact person"
            required
            aria-describedby={errors.contactPerson ? 'contactPerson-error' : undefined}
          />
        </FormField>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <FormField
          label="Job Title"
          error={errors.jobTitle}
          required
        >
          <Input
            value={formState.jobTitle}
            onChange={(e) => handleChange('jobTitle', e.target.value)}
            placeholder="Your position/title"
            required
            aria-describedby={errors.jobTitle ? 'jobTitle-error' : undefined}
          />
        </FormField>

        <FormField
          label="Business Email"
          error={errors.email}
          required
        >
          <Input
            type="email"
            value={formState.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@organisation.org"
            required
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
        </FormField>
      </div>

      <FormField
        label="Telephone"
        error={errors.telephone}
        required
      >
        <Input
          type="tel"
          value={formState.telephone}
          onChange={(e) => handleChange('telephone', e.target.value)}
          placeholder="+27 XX XXX XXXX"
          required
          aria-describedby={errors.telephone ? 'telephone-error' : undefined}
        />
      </FormField>

      <FormField
        label="Partnership Type"
        error={errors.partnershipType}
        required
      >
        <Select
          value={formState.partnershipType}
          onChange={(e) => handleChange('partnershipType', e.target.value)}
          options={partnershipTypes}
          placeholder="Select partnership type"
          required
          aria-describedby={errors.partnershipType ? 'partnershipType-error' : undefined}
        />
      </FormField>

      <FormField
        label="Proposed Contribution"
        error={errors.proposedContribution}
        required
        hint="Describe what your organisation can contribute (funding, expertise, volunteers, goods, services, etc.)"
      >
        <Textarea
          value={formState.proposedContribution}
          onChange={(e) => handleChange('proposedContribution', e.target.value)}
          placeholder="Describe your proposed contribution..."
          required
          minHeight={100}
          aria-describedby={errors.proposedContribution ? 'proposedContribution-error' : undefined}
        />
      </FormField>

      <FormField
        label="Additional Message (Optional)"
      >
        <Textarea
          value={formState.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Any additional information about your organisation or partnership vision..."
          minHeight={100}
        />
      </FormField>

      <FormField>
        <Checkbox
          name="privacyConsent"
          label="I agree to the Privacy Policy and consent to HYA processing my information for partnership discussions."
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
        <Button type="button" size="lg" variant="secondary" onClick={() => setFormState({
          organisationName: '',
          contactPerson: '',
          jobTitle: '',
          email: '',
          telephone: '',
          partnershipType: 'corporate-sponsorship',
          proposedContribution: '',
          message: '',
          privacyConsent: false,
        })} className="w-full sm:w-auto">
          Clear Form
        </Button>
      </div>

      <p className="text-[var(--text-xs)] text-[var(--color-neutral-3)] text-center">
        By submitting this form, you agree to our <a href="/privacy-policy" className="underline hover:text-[var(--color-accent)]">Privacy Policy</a>. We do not share your information with third parties without your consent.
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