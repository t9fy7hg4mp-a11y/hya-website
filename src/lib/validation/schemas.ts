import { z } from 'zod';

/* ============================================================
 * VALIDATION SCHEMAS — All forms use Zod for validation
 * ============================================================ */

const privacyConsentSchema = z
  .boolean()
  .refine((val) => val === true, {
    message: 'You must agree to the privacy policy',
  });

// Contact form
export const contactFormSchema = z.object({
  fullName: z.string().min(2, 'Full name is required').max(100),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject is required').max(200),
  enquiryType: z.enum([
    'general',
    'programmes',
    'partnerships',
    'volunteering',
    'donations',
    'media',
    'other',
  ]),
  message: z.string().min(20, 'Message must be at least 20 characters').max(2000),
  privacyConsent: privacyConsentSchema,
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

// Volunteer application form
export const volunteerFormSchema = z.object({
  fullName: z.string().min(2, 'Full name is required').max(100),
  email: z.string().email('Please enter a valid email address'),
  telephone: z.string().min(10, 'Please enter a valid telephone number').max(20),
  areaOfResidence: z.string().min(2, 'Area of residence is required').max(100),
  volunteerInterest: z.enum([
    'afterschool',
    'educational-support',
    'psychosocial',
    'grief-support',
    'mentorship',
    'life-skills',
    'youth-empowerment',
    'events',
    'administration',
    'fundraising',
    'other',
  ]),
  skills: z.string().max(1000).optional(),
  experience: z.string().max(1000).optional(),
  availability: z.string().min(10, 'Please describe your availability').max(500),
  motivation: z.string().min(20, 'Please tell us why you want to volunteer').max(1000),
  privacyConsent: privacyConsentSchema,
});

export type VolunteerFormData = z.infer<typeof volunteerFormSchema>;

// Partnership enquiry form
export const partnershipFormSchema = z.object({
  organisationName: z.string().min(2, 'Organisation name is required').max(200),
  contactPerson: z.string().min(2, 'Contact person is required').max(100),
  jobTitle: z.string().min(2, 'Job title is required').max(100),
  email: z.string().email('Please enter a valid business email address'),
  telephone: z.string().min(10, 'Please enter a valid telephone number').max(20),
  partnershipType: z.enum([
    'corporate-sponsorship',
    'programme-sponsorship',
    'educational-partnership',
    'community-partnership',
    'in-kind-donation',
    'volunteer-partnership',
    'grant-funding',
    'foundation-partnership',
    'other',
  ]),
  proposedContribution: z.string().min(20, 'Please describe your proposed contribution').max(1000),
  message: z.string().max(1000).optional(),
  privacyConsent: privacyConsentSchema,
});

export type PartnershipFormData = z.infer<typeof partnershipFormSchema>;

// Donation enquiry form
export const donationFormSchema = z.object({
  fullName: z.string().min(2, 'Full name is required').max(100),
  email: z.string().email('Please enter a valid email address'),
  telephone: z.string().max(20).optional(),
  donorType: z.enum(['individual', 'monthly', 'corporate', 'in-kind']),
  amount: z.string().optional(),
  frequency: z.enum(['once', 'monthly', 'quarterly', 'annually']).optional(),
  message: z.string().max(1000).optional(),
  privacyConsent: privacyConsentSchema,
});

export type DonationFormData = z.infer<typeof donationFormSchema>;

// Newsletter signup
export const newsletterSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  privacyConsent: privacyConsentSchema,
});

export type NewsletterData = z.infer<typeof newsletterSchema>;