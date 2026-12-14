/* ============================================================
 * SUPABASE SERVER CLIENT — Server components (service role)
 * Only use in Server Components, Route Handlers, Server Actions
 * ============================================================ */

import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { Database } from './types';

export function createServerClientInstance() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceRoleKey) {
    console.warn('[Supabase Server] Missing environment variables.');
    return null;
  }

  const cookieStore = cookies();

  return createServerClient<Database>(supabaseUrl, supabaseServiceRoleKey, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value;
      },
      set(name: string, value: string, options: CookieOptions) {
        try {
          cookieStore.set({ name, value, ...options });
        } catch {
          // Server component - ignore
        }
      },
      remove(name: string, options: CookieOptions) {
        try {
          cookieStore.set({ name, value: '', ...options });
        } catch {
          // Server component - ignore
        }
      },
    },
  });
}

/* ============================================================
 * SERVER ACTIONS — Form submissions
 * ============================================================ */

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

const VOLUNTEER_INTEREST_LABELS: Record<string, string> = {
  'afterschool': 'Afterschool Programme',
  'educational-support': 'Educational Support',
  'psychosocial': 'Psychosocial Support',
  'grief-support': 'Grief & Bereavement Support',
  'mentorship': 'Mentorship',
  'life-skills': 'Life Skills Development',
  'youth-empowerment': 'Youth Empowerment',
  'events': 'Events & Fundraising',
  'administration': 'Administration',
  'fundraising': 'Fundraising',
  'other': 'Other',
};

const PARTNERSHIP_TYPE_LABELS: Record<string, string> = {
  'corporate-sponsorship': 'Corporate Sponsorship',
  'programme-sponsorship': 'Programme Sponsorship',
  'educational-partnership': 'Educational Partnership',
  'community-partnership': 'Community Partnership',
  'in-kind-donation': 'In-Kind Donation',
  'volunteer-partnership': 'Volunteer Partnership',
  'grant-funding': 'Grant Funding',
  'foundation-partnership': 'Foundation Partnership',
  'other': 'Other',
};

const ENQUIRY_TYPE_LABELS: Record<string, string> = {
  'general': 'General Enquiry',
  'programmes': 'Programmes',
  'partnerships': 'Partnerships',
  'volunteering': 'Volunteering',
  'donations': 'Donations',
  'media': 'Media',
  'other': 'Other',
};

const DONOR_TYPE_LABELS: Record<string, string> = {
  'individual': 'Individual Supporter',
  'monthly': 'Monthly Supporter',
  'corporate': 'Corporate Donor',
  'in-kind': 'In-Kind Donor',
};

export async function submitVolunteerApplication(formData: FormData) {
  const supabase = createServerClientInstance();

  if (!supabase) {
    return { success: false, error: 'Supabase not configured. Please set environment variables.', demo: true };
  }

  const data = {
    full_name: formData.get('fullName') as string,
    email: formData.get('email') as string,
    telephone: formData.get('telephone') as string,
    area_of_residence: formData.get('areaOfResidence') as string,
    volunteer_interest: formData.get('volunteerInterest') as any,
    skills: (formData.get('skills') as string) || null,
    experience: (formData.get('experience') as string) || null,
    availability: formData.get('availability') as string,
    motivation: formData.get('motivation') as string,
    privacy_consent: formData.get('privacyConsent') === 'true',
    privacy_consent_at: new Date().toISOString(),
    status: 'pending' as const,
  };

  const { error } = await supabase.from('volunteer_applications').insert(data);

  if (error) {
    console.error('[Volunteer] Insert error:', error);
    return { success: false, error: 'Failed to submit application. Please try again.' };
  }

  // TODO: Trigger n8n webhook for notification
  // await fetch(process.env.N8N_VOLUNTEER_WEBHOOK_URL, { method: 'POST', body: JSON.stringify(data) });

  revalidatePath('/get-involved');
  return { success: true };
}

export async function submitPartnershipEnquiry(formData: FormData) {
  const supabase = createServerClientInstance();

  if (!supabase) {
    return { success: false, error: 'Supabase not configured. Please set environment variables.', demo: true };
  }

  const data = {
    organisation_name: formData.get('organisationName') as string,
    contact_person: formData.get('contactPerson') as string,
    job_title: formData.get('jobTitle') as string,
    email: formData.get('email') as string,
    telephone: formData.get('telephone') as string,
    partnership_type: formData.get('partnershipType') as any,
    proposed_contribution: formData.get('proposedContribution') as string,
    message: (formData.get('message') as string) || null,
    privacy_consent: formData.get('privacyConsent') === 'true',
    privacy_consent_at: new Date().toISOString(),
    status: 'new' as const,
  };

  const { error } = await supabase.from('partnership_enquiries').insert(data);

  if (error) {
    console.error('[Partnership] Insert error:', error);
    return { success: false, error: 'Failed to submit enquiry. Please try again.' };
  }

  // TODO: Trigger n8n webhook
  revalidatePath('/partnerships');
  return { success: true };
}

export async function submitContactEnquiry(formData: FormData) {
  const supabase = createServerClientInstance();

  if (!supabase) {
    return { success: false, error: 'Supabase not configured. Please set environment variables.', demo: true };
  }

  const data = {
    full_name: formData.get('fullName') as string,
    email: formData.get('email') as string,
    subject: formData.get('subject') as string,
    enquiry_type: formData.get('enquiryType') as any,
    message: formData.get('message') as string,
    privacy_consent: formData.get('privacyConsent') === 'true',
    privacy_consent_at: new Date().toISOString(),
    status: 'new' as const,
  };

  const { error } = await supabase.from('contact_enquiries').insert(data);

  if (error) {
    console.error('[Contact] Insert error:', error);
    return { success: false, error: 'Failed to submit enquiry. Please try again.' };
  }

  revalidatePath('/contact');
  return { success: true };
}

export async function submitDonationEnquiry(formData: FormData) {
  const supabase = createServerClientInstance();

  if (!supabase) {
    return { success: false, error: 'Supabase not configured. Please set environment variables.', demo: true };
  }

  const data = {
    full_name: formData.get('fullName') as string,
    email: formData.get('email') as string,
    telephone: (formData.get('telephone') as string) || null,
    donor_type: formData.get('donorType') as any,
    amount: (formData.get('amount') as string) || null,
    frequency: (formData.get('frequency') as 'once' | 'monthly' | 'quarterly' | 'annually') || null,
    message: (formData.get('message') as string) || null,
    privacy_consent: formData.get('privacyConsent') === 'true',
    privacy_consent_at: new Date().toISOString(),
    status: 'new' as const,
  };

  const { error } = await supabase.from('donation_enquiries').insert(data);

  if (error) {
    console.error('[Donation] Insert error:', error);
    return { success: false, error: 'Failed to submit enquiry. Please try again.' };
  }

  revalidatePath('/donate');
  return { success: true };
}