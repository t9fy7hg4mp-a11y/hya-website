/* ============================================================
 * VOLUNTEER FORM — Client Component
 * ============================================================ */

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select, Checkbox, FormField } from '@/components/ui/Input';
import { volunteerFormSchema, type VolunteerFormData } from '@/lib/validation/schemas';

const volunteerInterests = [
  { value: 'afterschool', label: 'Afterschool Programme' },
  { value: 'educational-support', label: 'Educational Support' },
  { value: 'psychosocial', label: 'Psychosocial Support' },
  { value: 'grief-support', label: 'Grief & Bereavement Support' },
  { value: 'mentorship', label: 'Mentorship' },
  { value: 'life-skills', label: 'Life Skills Development' },
  { value: 'youth-empowerment', label: 'Youth Empowerment' },
  { value: 'events', label: 'Events & Fundraising' },
  { value: 'administration', label: 'Administration' },
  { value: 'fundraising', label: 'Fundraising' },
  { value: 'other', label: 'Other' },
];

export function VolunteerForm() {
  const [formState, setFormState] = useState<VolunteerFormData>({
    fullName: '',
    email: '',
    telephone: '',
    areaOfResidence: '',
    volunteerInterest: 'afterschool',
    skills: '',
    experience: '',
    availability: '',
    motivation: '',
    privacyConsent: false,
  });
  const [errors, setErrors] = useState<Partial<VolunteerFormData>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const validateField = (name: keyof VolunteerFormData, value: unknown) => {
    const fieldSchema = volunteerFormSchema.shape[name];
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

  const handleChange = (name: keyof VolunteerFormData, value: unknown) => {
    setFormState((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = volunteerFormSchema.safeParse(formState);
    if (!result.success) {
      const newErrors: Partial<VolunteerFormData> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          newErrors[err.path[0] as keyof VolunteerFormData] = err.message;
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

      const response = await fetch('/api/volunteer', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus('success');
        setSubmitMessage('Thank you for your application! We will be in touch within 5 working days.');
        setFormState({
          fullName: '',
          email: '',
          telephone: '',
          areaOfResidence: '',
          volunteerInterest: 'afterschool',
          skills: '',
          experience: '',
          availability: '',
          motivation: '',
          privacyConsent: false,
        });
      } else {
        setSubmitStatus('error');
        setSubmitMessage(data.error || 'Something went wrong. Please try again.');
        if (data.demo) {
          setSubmitStatus('success');
          setSubmitMessage('Demo mode: Application received (Supabase not configured). In production, this would be saved to the database.');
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

      <div className="grid md:grid-cols-2 gap-6">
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
          label="Area of Residence"
          error={errors.areaOfResidence}
          required
        >
          <Input
            value={formState.areaOfResidence}
            onChange={(e) => handleChange('areaOfResidence', e.target.value)}
            placeholder="e.g., Gugulethu, Khayelitsha, Observatory"
            required
            aria-describedby={errors.areaOfResidence ? 'areaOfResidence-error' : undefined}
          />
        </FormField>
      </div>

      <FormField
        label="Volunteer Interest"
        error={errors.volunteerInterest}
        required
      >
        <Select
          value={formState.volunteerInterest}
          onChange={(e) => handleChange('volunteerInterest', e.target.value)}
          options={volunteerInterests}
          placeholder="Select your primary interest"
          required
          aria-describedby={errors.volunteerInterest ? 'volunteerInterest-error' : undefined}
        />
      </FormField>

      <FormField
        label="Skills (Optional)"
        hint="Relevant skills, qualifications, or experience"
      >
        <Textarea
          value={formState.skills}
          onChange={(e) => handleChange('skills', e.target.value)}
          placeholder="e.g., Teaching, counselling, project management, IT, languages..."
          minHeight={100}
        />
      </FormField>

      <FormField
        label="Previous Experience (Optional)"
        hint="Volunteering, work, or life experience relevant to the role"
      >
        <Textarea
          value={formState.experience}
          onChange={(e) => handleChange('experience', e.target.value)}
          placeholder="Previous volunteer roles, relevant work experience, community involvement..."
          minHeight={100}
        />
      </FormField>

      <FormField
        label="Availability"
        error={errors.availability}
        required
        hint="Days, times, and frequency you can commit (e.g., 'Weekday afternoons 2-5pm, 2 days per week')"
      >
        <Textarea
          value={formState.availability}
          onChange={(e) => handleChange('availability', e.target.value)}
          placeholder="When are you available to volunteer?"
          required
          minHeight={80}
          aria-describedby={errors.availability ? 'availability-error' : undefined}
        />
      </FormField>

      <FormField
        label="Motivation"
        error={errors.motivation}
        required
        hint="Why do you want to volunteer with HYA? What do you hope to contribute?"
      >
        <Textarea
          value={formState.motivation}
          onChange={(e) => handleChange('motivation', e.target.value)}
          placeholder="Tell us why you want to volunteer with Hannah Youth Ambassadors..."
          required
          minHeight={100}
          aria-describedby={errors.motivation ? 'motivation-error' : undefined}
        />
      </FormField>

      <FormField>
        <Checkbox
          name="privacyConsent"
          label="I agree to the Privacy Policy and consent to HYA processing my personal information for volunteer recruitment purposes."
          checked={formState.privacyConsent}
          onChange={(checked) => handleChange('privacyConsent', checked)}
          required
          error={errors.privacyConsent}
        />
      </FormField>

      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <Button type="submit" size="lg" variant="primary" disabled={submitStatus === 'submitting'} className="w-full sm:w-auto">
          {submitStatus === 'submitting' ? 'Submitting...' : 'Submit Application'}
        </Button>
        <Button type="button" size="lg" variant="secondary" onClick={() => setFormState({
          fullName: '',
          email: '',
          telephone: '',
          areaOfResidence: '',
          volunteerInterest: 'afterschool',
          skills: '',
          experience: '',
          availability: '',
          motivation: '',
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