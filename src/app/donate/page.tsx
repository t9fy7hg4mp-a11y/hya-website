/* ============================================================
 * DONATE PAGE
 * Server component with metadata, imports client form
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { CTASection } from '@/components/sections/CTASection';
import { FormField, Input } from '@/components/ui/Input';
import { DonationForm } from './DonationForm';

export const metadata: Metadata = {
  title: 'Donate',
  description: 'Support Hannah Youth Ambassadors with a donation. Your contribution helps provide educational resources, programme equipment, facilitator support, and learner development opportunities.',
};

const howDonationsHelp = [
  { title: 'Educational Resources', description: 'Textbooks, workbooks, stationery, digital learning tools, library books' },
  { title: 'Learning Materials', description: 'Art supplies, science equipment, sports gear, musical instruments' },
  { title: 'Programme Equipment', description: 'Computers, projectors, printers, furniture, venue costs' },
  { title: 'Facilitator Support', description: 'Stipends, training, professional development, supervision' },
  { title: 'Mentorship Activities', description: 'Outings, career exposure visits, leadership camps, mentor training' },
  { title: 'Learner Development', description: 'Nutrition support, transport, uniform assistance, excursion costs' },
  { title: 'Programme Sustainability', description: 'Core operational costs, monitoring & evaluation, governance' },
];

const importantNotes = [
  'Payment processing is not yet active — we will contact you to arrange secure payment once you submit an enquiry.',
  'HYA does not yet have a registered NPO/PBO number. Tax deductibility cannot be claimed until registration is confirmed.',
  'Banking details will be provided directly upon enquiry — we do not publish financial information publicly.',
  'In-kind donations (goods, services, expertise) are equally welcome — please specify in your enquiry.',
];

const suggestedAmounts = [
  { amount: '250', description: 'Covers a learner\'s monthly learning materials' },
  { amount: '500', description: 'Supports a mentor-mentee pair for a month' },
  { amount: '1000', description: 'Funds a life skills workshop for 20 learners' },
  { amount: '2500', description: 'Covers a facilitator\'s monthly stipend' },
  { amount: '5000', description: 'Supports the afterschool programme for a week' },
  { amount: '10000', description: 'Funds a leadership camp for 30 young people' },
];

export default function DonatePage() {
  return (
    <MainLayout>
      {/* PAGE HERO */}
      <section className="relative min-h-[50vh] flex items-center bg-[var(--color-paper-2)]" aria-labelledby="page-title">
        <div className="container py-20">
          <h1 id="page-title" className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]">
            Support Our Work
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-[50ch] leading-relaxed">
            Every contribution helps empower young people, nurture hope, and transform communities in Gugulethu.
          </p>
        </div>
      </section>

      {/* HOW DONATIONS HELP */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-1)]" aria-labelledby="help-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="help-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              How Your Donation Helps
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Your support directly funds the programmes and resources that make a difference in young people's lives.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {howDonationsHelp.map((item) => (
              <article key={item.title} className="bg-[var(--color-paper-2)] rounded-[var(--radius-xl)] p-6 border border-[var(--color-rule)]">
                <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-2">{item.title}</h3>
                <p className="text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SUGGESTED AMOUNTS */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-3)]" aria-labelledby="amounts-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="amounts-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Suggested Donation Amounts
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              These are suggestions — any amount makes a difference. All amounts in South African Rand (ZAR).
            </p>
          </header>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto mb-8">
            {suggestedAmounts.map((item) => (
              <button
                key={item.amount}
                type="button"
                className="p-6 text-left rounded-[var(--radius-xl)] border-2 border-[var(--color-rule)] hover:border-[var(--color-accent)]/50 transition-colors"
              >
                <div className="text-[var(--text-display-s)] font-extrabold text-[var(--color-ink)] tabular-nums">
                  R{Number(item.amount).toLocaleString()}
                </div>
                <p className="text-[var(--text-sm)] text-[var(--color-ink-muted)] mt-2">{item.description}</p>
              </button>
            ))}
          </div>

          <div className="text-center">
            <label htmlFor="custom-amount" className="block text-[var(--text-sm)] font-medium text-[var(--color-ink)] mb-2">
              Or enter a custom amount
            </label>
            <div className="max-w-xs mx-auto">
              <FormField
                label="Custom Amount (ZAR)"
              >
                <Input
                  id="custom-amount"
                  type="number"
                  min="50"
                  step="50"
                  placeholder="Enter amount"
                  required={false}
                />
              </FormField>
            </div>
          </div>
        </div>
      </section>

      {/* IMPORTANT NOTES */}
      <section className="py-[var(--section-gap)] bg-[var(--color-warning)]/10 border-y border-[var(--color-warning)]/30" aria-labelledby="notes-heading">
        <div className="container">
          <h2 id="notes-heading" className="sr-only">Important Notes</h2>
          <ul className="max-w-3xl mx-auto space-y-3" role="list">
            {importantNotes.map((note) => (
              <li key={note} className="flex items-start gap-3 p-4 bg-[var(--color-paper-1)] rounded-[var(--radius-lg)] border border-[var(--color-warning)]/30">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-warning)]" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <p className="text-[var(--text-md)] text-[var(--color-ink-muted)]">{note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DONATION ENQUIRY FORM */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-2)]" aria-labelledby="enquiry-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="enquiry-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Donation Enquiry
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Complete the form below and we will contact you to arrange secure payment and provide banking details.
            </p>
          </header>

          <div className="max-w-3xl mx-auto">
            <DonationForm />
          </div>
        </div>
      </section>

      {/* IN-KIND DONATIONS */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-1)]" aria-labelledby="inkind-heading">
        <div className="container">
          <header className="max-w-2xl mb-12 text-center">
            <h2 id="inkind-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              In-Kind Donations Welcome
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Goods, services, and expertise can be just as valuable as financial contributions.
            </p>
          </header>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { title: 'Learning Materials', items: 'Books, stationery, art supplies, science kits, sports equipment' },
              { title: 'Professional Services', items: 'Legal, accounting, marketing, IT, HR, monitoring & evaluation' },
              { title: 'Venue & Transport', items: 'Event venues, meeting rooms, learner transport, excursion costs' },
            ].map((category) => (
              <article key={category.title} className="bg-[var(--color-paper-2)] rounded-[var(--radius-xl)] p-6 border border-[var(--color-rule)]">
                <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-3">{category.title}</h3>
                <p className="text-[var(--text-md)] text-[var(--color-ink-muted)]">{category.items}</p>
              </article>
            ))}
          </div>

          <div className="text-center mt-8">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-navy)] text-[var(--color-navy-ink)] font-medium rounded-[var(--radius-md)] hover:bg-[var(--color-navy-hover)] transition-colors"
            >
              Discuss In-Kind Donation
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="Ready to make a difference?"
        description="Your generosity — whether financial, in-kind, or through your time — directly enables young people in Gugulethu to access life-changing opportunities."
        primaryCTA={{ label: 'Submit Donation Enquiry', href: '#enquiry' }}
        secondaryCTA={{ label: 'Other Ways to Give', href: '/get-involved' }}
        variant="accent"
      />
    </MainLayout>
  );
}