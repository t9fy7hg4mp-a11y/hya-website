/* ============================================================
 * SUPABASE DATABASE TYPES
 * Generated from migrations — keep in sync with supabase/migrations/
 * ============================================================ */

export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      volunteer_applications: {
        Row: VolunteerApplication;
        Insert: VolunteerApplicationInsert;
        Update: VolunteerApplicationUpdate;
      };
      partnership_enquiries: {
        Row: PartnershipEnquiry;
        Insert: PartnershipEnquiryInsert;
        Update: PartnershipEnquiryUpdate;
      };
      contact_enquiries: {
        Row: ContactEnquiry;
        Insert: ContactEnquiryInsert;
        Update: ContactEnquiryUpdate;
      };
      donation_enquiries: {
        Row: DonationEnquiry;
        Insert: DonationEnquiryInsert;
        Update: DonationEnquiryUpdate;
      };
      news_articles: {
        Row: NewsArticle;
        Insert: NewsArticleInsert;
        Update: NewsArticleUpdate;
      };
      impact_metrics: {
        Row: ImpactMetric;
        Insert: ImpactMetricInsert;
        Update: ImpactMetricUpdate;
      };
      programme_information: {
        Row: ProgrammeInformation;
        Insert: ProgrammeInformationInsert;
        Update: ProgrammeInformationUpdate;
      };
      team_members: {
        Row: TeamMember;
        Insert: TeamMemberInsert;
        Update: TeamMemberUpdate;
      };
      organisational_settings: {
        Row: OrganisationalSetting;
        Insert: OrganisationalSettingInsert;
        Update: OrganisationalSettingUpdate;
      };
    };
    Views: {};
    Functions: {};
    Enums: {
      volunteer_interest: VolunteerInterest;
      partnership_type: PartnershipType;
      donor_type: DonorType;
      enquiry_type: EnquiryType;
      article_category: ArticleCategory;
      programme_slug: ProgrammeSlug;
    };
  };
}

/* ============================================================
 * ENUMS
 * ============================================================ */

export type VolunteerInterest =
  | 'afterschool'
  | 'educational-support'
  | 'psychosocial'
  | 'grief-support'
  | 'mentorship'
  | 'life-skills'
  | 'youth-empowerment'
  | 'events'
  | 'administration'
  | 'fundraising'
  | 'other';

export type PartnershipType =
  | 'corporate-sponsorship'
  | 'programme-sponsorship'
  | 'educational-partnership'
  | 'community-partnership'
  | 'in-kind-donation'
  | 'volunteer-partnership'
  | 'grant-funding'
  | 'foundation-partnership'
  | 'other';

export type DonorType = 'individual' | 'monthly' | 'corporate' | 'in-kind';

export type EnquiryType =
  | 'general'
  | 'programmes'
  | 'partnerships'
  | 'volunteering'
  | 'donations'
  | 'media'
  | 'other';

export type ArticleCategory =
  | 'announcement'
  | 'programme-update'
  | 'impact-story'
  | 'event'
  | 'partnership'
  | 'volunteer-spotlight';

export type ProgrammeSlug =
  | 'educational-support'
  | 'afterschool'
  | 'psychosocial-support'
  | 'grief-support'
  | 'mentorship'
  | 'life-skills'
  | 'youth-empowerment';

/* ============================================================
 * TABLE TYPES
 * ============================================================ */

export interface VolunteerApplication {
  id: string;
  created_at: string;
  updated_at: string;
  full_name: string;
  email: string;
  telephone: string;
  area_of_residence: string;
  volunteer_interest: VolunteerInterest;
  skills: string | null;
  experience: string | null;
  availability: string;
  motivation: string;
  status: 'pending' | 'reviewing' | 'accepted' | 'declined';
  notes: string | null;
  privacy_consent: boolean;
  privacy_consent_at: string;
}

export interface VolunteerApplicationInsert {
  id?: string;
  created_at?: string;
  updated_at?: string;
  full_name: string;
  email: string;
  telephone: string;
  area_of_residence: string;
  volunteer_interest: VolunteerInterest;
  skills?: string | null;
  experience?: string | null;
  availability: string;
  motivation: string;
  status?: 'pending' | 'reviewing' | 'accepted' | 'declined';
  notes?: string | null;
  privacy_consent: boolean;
  privacy_consent_at: string;
}

export interface VolunteerApplicationUpdate {
  id?: string;
  created_at?: string;
  updated_at?: string;
  full_name?: string;
  email?: string;
  telephone?: string;
  area_of_residence?: string;
  volunteer_interest?: VolunteerInterest;
  skills?: string | null;
  experience?: string | null;
  availability?: string;
  motivation?: string;
  status?: 'pending' | 'reviewing' | 'accepted' | 'declined';
  notes?: string | null;
  privacy_consent?: boolean;
  privacy_consent_at?: string;
}

export interface PartnershipEnquiry {
  id: string;
  created_at: string;
  updated_at: string;
  organisation_name: string;
  contact_person: string;
  job_title: string;
  email: string;
  telephone: string;
  partnership_type: PartnershipType;
  proposed_contribution: string;
  message: string | null;
  status: 'new' | 'contacted' | 'in-discussion' | 'agreed' | 'declined';
  notes: string | null;
  privacy_consent: boolean;
  privacy_consent_at: string;
}

export interface PartnershipEnquiryInsert {
  id?: string;
  created_at?: string;
  updated_at?: string;
  organisation_name: string;
  contact_person: string;
  job_title: string;
  email: string;
  telephone: string;
  partnership_type: PartnershipType;
  proposed_contribution: string;
  message?: string | null;
  status?: 'new' | 'contacted' | 'in-discussion' | 'agreed' | 'declined';
  notes?: string | null;
  privacy_consent: boolean;
  privacy_consent_at: string;
}

export interface PartnershipEnquiryUpdate {
  id?: string;
  created_at?: string;
  updated_at?: string;
  organisation_name?: string;
  contact_person?: string;
  job_title?: string;
  email?: string;
  telephone?: string;
  partnership_type?: PartnershipType;
  proposed_contribution?: string;
  message?: string | null;
  status?: 'new' | 'contacted' | 'in-discussion' | 'agreed' | 'declined';
  notes?: string | null;
  privacy_consent?: boolean;
  privacy_consent_at?: string;
}

export interface ContactEnquiry {
  id: string;
  created_at: string;
  updated_at: string;
  full_name: string;
  email: string;
  subject: string;
  enquiry_type: EnquiryType;
  message: string;
  status: 'new' | 'read' | 'replied' | 'closed';
  notes: string | null;
  privacy_consent: boolean;
  privacy_consent_at: string;
}

export interface ContactEnquiryInsert {
  id?: string;
  created_at?: string;
  updated_at?: string;
  full_name: string;
  email: string;
  subject: string;
  enquiry_type: EnquiryType;
  message: string;
  status?: 'new' | 'read' | 'replied' | 'closed';
  notes?: string | null;
  privacy_consent: boolean;
  privacy_consent_at: string;
}

export interface ContactEnquiryUpdate {
  id?: string;
  created_at?: string;
  updated_at?: string;
  full_name?: string;
  email?: string;
  subject?: string;
  enquiry_type?: EnquiryType;
  message?: string;
  status?: 'new' | 'read' | 'replied' | 'closed';
  notes?: string | null;
  privacy_consent?: boolean;
  privacy_consent_at?: string;
}

export interface DonationEnquiry {
  id: string;
  created_at: string;
  updated_at: string;
  full_name: string;
  email: string;
  telephone: string | null;
  donor_type: DonorType;
  amount: string | null;
  frequency: 'once' | 'monthly' | 'quarterly' | 'annually' | null;
  message: string | null;
  status: 'new' | 'contacted' | 'pledged' | 'completed' | 'declined';
  notes: string | null;
  privacy_consent: boolean;
  privacy_consent_at: string;
}

export interface DonationEnquiryInsert {
  id?: string;
  created_at?: string;
  updated_at?: string;
  full_name: string;
  email: string;
  telephone?: string | null;
  donor_type: DonorType;
  amount?: string | null;
  frequency?: 'once' | 'monthly' | 'quarterly' | 'annually' | null;
  message?: string | null;
  status?: 'new' | 'contacted' | 'pledged' | 'completed' | 'declined';
  notes?: string | null;
  privacy_consent: boolean;
  privacy_consent_at: string;
}

export interface DonationEnquiryUpdate {
  id?: string;
  created_at?: string;
  updated_at?: string;
  full_name?: string;
  email?: string;
  telephone?: string | null;
  donor_type?: DonorType;
  amount?: string | null;
  frequency?: 'once' | 'monthly' | 'quarterly' | 'annually' | null;
  message?: string | null;
  status?: 'new' | 'contacted' | 'pledged' | 'completed' | 'declined';
  notes?: string | null;
  privacy_consent?: boolean;
  privacy_consent_at?: string;
}

export interface NewsArticle {
  id: string;
  created_at: string;
  updated_at: string;
  published_at: string | null;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  cover_image_alt: string | null;
  category: ArticleCategory;
  author: string | null;
  featured: boolean;
  published: boolean;
  seo_title: string | null;
  seo_description: string | null;
}

export interface NewsArticleInsert {
  id?: string;
  created_at?: string;
  updated_at?: string;
  published_at?: string | null;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image?: string | null;
  cover_image_alt?: string | null;
  category: ArticleCategory;
  author?: string | null;
  featured?: boolean;
  published?: boolean;
  seo_title?: string | null;
  seo_description?: string | null;
}

export interface NewsArticleUpdate {
  id?: string;
  created_at?: string;
  updated_at?: string;
  published_at?: string | null;
  slug?: string;
  title?: string;
  excerpt?: string;
  content?: string;
  cover_image?: string | null;
  cover_image_alt?: string | null;
  category?: ArticleCategory;
  author?: string | null;
  featured?: boolean;
  published?: boolean;
  seo_title?: string | null;
  seo_description?: string | null;
}

export interface ImpactMetric {
  id: string;
  created_at: string;
  updated_at: string;
  year: number;
  metric_key: string;
  metric_label: string;
  metric_value: string;
  metric_suffix: string | null;
  description: string | null;
  verified: boolean;
  verified_at: string | null;
  verified_by: string | null;
  display_order: number;
}

export interface ImpactMetricInsert {
  id?: string;
  created_at?: string;
  updated_at?: string;
  year: number;
  metric_key: string;
  metric_label: string;
  metric_value: string;
  metric_suffix?: string | null;
  description?: string | null;
  verified?: boolean;
  verified_at?: string | null;
  verified_by?: string | null;
  display_order?: number;
}

export interface ImpactMetricUpdate {
  id?: string;
  created_at?: string;
  updated_at?: string;
  year?: number;
  metric_key?: string;
  metric_label?: string;
  metric_value?: string;
  metric_suffix?: string | null;
  description?: string | null;
  verified?: boolean;
  verified_at?: string | null;
  verified_by?: string | null;
  display_order?: number;
}

export interface ProgrammeInformation {
  id: string;
  created_at: string;
  updated_at: string;
  slug: ProgrammeSlug;
  title: string;
  short_description: string;
  full_description: string;
  objectives: string[];
  activities: string[];
  outcomes: string[];
  location: string | null;
  partner_school: string | null;
  image: string | null;
  image_alt: string | null;
  active: boolean;
  display_order: number;
}

export interface ProgrammeInformationInsert {
  id?: string;
  created_at?: string;
  updated_at?: string;
  slug: ProgrammeSlug;
  title: string;
  short_description: string;
  full_description: string;
  objectives: string[];
  activities: string[];
  outcomes: string[];
  location?: string | null;
  partner_school?: string | null;
  image?: string | null;
  image_alt?: string | null;
  active?: boolean;
  display_order?: number;
}

export interface ProgrammeInformationUpdate {
  id?: string;
  created_at?: string;
  updated_at?: string;
  slug?: ProgrammeSlug;
  title?: string;
  short_description?: string;
  full_description?: string;
  objectives?: string[];
  activities?: string[];
  outcomes?: string[];
  location?: string | null;
  partner_school?: string | null;
  image?: string | null;
  image_alt?: string | null;
  active?: boolean;
  display_order?: number;
}

export interface TeamMember {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  role: string;
  bio: string | null;
  image: string | null;
  image_alt: string | null;
  email: string | null;
  linkedin: string | null;
  display_order: number;
  active: boolean;
}

export interface TeamMemberInsert {
  id?: string;
  created_at?: string;
  updated_at?: string;
  name: string;
  role: string;
  bio?: string | null;
  image?: string | null;
  image_alt?: string | null;
  email?: string | null;
  linkedin?: string | null;
  display_order?: number;
  active?: boolean;
}

export interface TeamMemberUpdate {
  id?: string;
  created_at?: string;
  updated_at?: string;
  name?: string;
  role?: string;
  bio?: string | null;
  image?: string | null;
  image_alt?: string | null;
  email?: string | null;
  linkedin?: string | null;
  display_order?: number;
  active?: boolean;
}

export interface OrganisationalSetting {
  id: string;
  created_at: string;
  updated_at: string;
  key: string;
  value: Json;
  description: string | null;
  public: boolean;
}

export interface OrganisationalSettingInsert {
  id?: string;
  created_at?: string;
  updated_at?: string;
  key: string;
  value: Json;
  description?: string | null;
  public?: boolean;
}

export interface OrganisationalSettingUpdate {
  id?: string;
  created_at?: string;
  updated_at?: string;
  key?: string;
  value?: Json;
  description?: string | null;
  public?: boolean;
}