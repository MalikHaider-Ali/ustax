import React from 'react';
import { Eyebrow } from '../components/GlobalPrimitives';

type LegalType = 'privacy' | 'terms' | 'cookies';

const LEGAL_DOCS: Record<
  LegalType,
  {
    eyebrow: string;
    title: string;
    updated: string;
    sections: { heading: string; body: string }[];
  }
> = {
  privacy: {
    eyebrow: 'PRIVACY POLICY',
    title: 'Client Privacy & Cross-Border Data Governance',
    updated: 'Effective November 1, 2026',
    sections: [
      {
        heading: '1. Confidentiality & IRC §7216 Compliance',
        body: 'US Tax Expats strictly complies with Internal Revenue Code Section 7216, AICPA confidentiality rules, and EU/UK GDPR standards. Tax return information, financial account disclosures, and passport details submitted to our practice are used exclusively for tax preparation, treaty analysis, and authorized IRS/FinCEN representation.',
      },
      {
        heading: '2. Information We Collect',
        body: 'When you request a consultation or engage our firm, we collect contact identifiers, residency history, income statements, foreign bank maximum balances, corporate capitalization records, and statutory identification numbers solely within encrypted intake environments.',
      },
      {
        heading: '3. Zero Third-Party Sale or Marketing Disclosure',
        body: 'We never sell, rent, or monetize client tax data. Disclosures occur strictly upon your signed Form 8879 e-file authorization, Form 2848 Power of Attorney, or explicit written consent when coordinating with your designated local foreign accountant.',
      },
      {
        heading: '4. Security Architecture & Retention',
        body: 'All client workpapers are stored in AES-256 encrypted SOC 2 Type II infrastructure. Statutory workpapers are retained for seven years following filing in accordance with Circular 230 and state accountancy board mandates.',
      },
    ],
  },
  terms: {
    eyebrow: 'TERMS OF ENGAGEMENT',
    title: 'Standard Terms of Tax & Advisory Engagement',
    updated: 'Effective November 1, 2026',
    sections: [
      {
        heading: '1. Scope of Professional Services',
        body: 'Each engagement is governed by a signed Engagement Letter specifying the exact tax years, federal/state returns, FinCEN 114 FBAR filings, and international information schedules (e.g., Form 5471, 8621, 3520) covered under our fixed-fee quote.',
      },
      {
        heading: '2. Client Information Accuracy',
        body: 'Our CPAs and Enrolled Agents rely on the completeness and accuracy of bank maximum-balance logs, payslips, and local tax assessments provided by you. We do not audit underlying records unless separately engaged to perform forensic accounting.',
      },
      {
        heading: '3. Filing Authorizations & Statutory Deadlines',
        body: 'No tax return or FBAR is transmitted electronically until you review the final draft and execute IRS Form 8879 or FinCEN Form 114a. Timely submission requires complete intake documentation at least 21 calendar days prior to statutory cutoffs.',
      },
      {
        heading: '4. Circular 230 & Jurisdictional Boundaries',
        body: 'Our advice is strictly limited to United States Federal, US State, and bilateral US tax treaty matters. Host-country domestic tax filings remain the responsibility of licensed local practitioners in your country of residence.',
      },
    ],
  },
  cookies: {
    eyebrow: 'COOKIE POLICY',
    title: 'Essential Cookies & Portal Session Standards',
    updated: 'Effective November 1, 2026',
    sections: [
      {
        heading: '1. Strictly Necessary Cookies',
        body: 'Our public advisory website and encrypted Client Portal deploy strictly necessary session tokens to maintain navigation state, form integrity, and authenticated vault sessions.',
      },
      {
        heading: '2. No Invasive Advertising Trackers',
        body: 'US Tax Expats does not embed third-party behavioral ad-retargeting pixels or sell browsing telemetry across data broker networks.',
      },
      {
        heading: '3. Managing Browser Preferences',
        body: 'You may restrict or clear browser cookies at any time via your browser privacy preferences. Disabling essential session storage may affect Client Portal authentication.',
      },
    ],
  },
};

export function LegalPage({ type }: { type: LegalType }) {
  const doc = LEGAL_DOCS[type];

  return (
    <div className="pt-16 lg:pt-20">
      <section className="bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Eyebrow dark>{doc.eyebrow}</Eyebrow>
          <h1 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-white max-w-3xl">
            {doc.title}
          </h1>
          <p className="mt-3 font-mono text-xs text-white/65">{doc.updated}</p>
        </div>
      </section>

      <section className="bg-[#E2ECF6] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-10 lg:p-12 space-y-8 shadow-xs">
            {doc.sections.map((sec) => (
              <div key={sec.heading} className="pb-6 border-b border-[#102A45]/10 last:border-b-0 last:pb-0">
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#102A45]">
                  {sec.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#102A45]/75">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
