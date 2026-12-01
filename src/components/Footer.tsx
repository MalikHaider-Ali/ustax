import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useRouter } from './RouterContext';
import { DIVISIONS } from '../data/divisions';
import { COUNTRIES } from '../data/countries';

export function Footer() {
  const { navigate } = useRouter();

  const go = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="bg-[#0F2C4C] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 lg:pt-20 pb-10 lg:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 lg:pb-16 border-b border-white/15">
          {/* Firm Identity */}
          <div className="sm:col-span-2 lg:col-span-4 lg:pr-8">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              className="font-serif text-2xl font-semibold tracking-tight text-white hover:text-[#E5B24C] transition-colors inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C] rounded-[2px]"
            >
              US Tax Expats
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/75 max-w-sm">
              Cross-border US Certified Public Accountants, IRS Enrolled Agents, and International Tax Counsel serving Americans across 68 jurisdictions.
            </p>
            <div className="mt-6 space-y-1.5 text-xs text-white/65 font-mono">
              <p>NEW YORK · 450 Lexington Ave, Suite 1800</p>
              <p>LONDON · 22 Bishopsgate, Level 34</p>
              <p>SINGAPORE · 12 Marina Boulevard, Tower 3</p>
            </div>
            <div className="mt-6">
              <a
                href="/contact"
                onClick={(e) => go(e, '/contact')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] bg-[#D99E32] text-[#0F2C4C] text-xs font-semibold rounded-[3px] hover:bg-[#E5B24C] transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C]"
              >
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                <span>Book a Consultation</span>
              </a>
            </div>
          </div>

          {/* Client Divisions */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E5B24C] mb-5">
              Client Divisions
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              {DIVISIONS.map((div) => (
                <li key={div.slug}>
                  <a
                    href={`/divisions/${div.slug}`}
                    onClick={(e) => go(e, `/divisions/${div.slug}`)}
                    className="hover:text-white transition-colors inline-block py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C]"
                  >
                    {div.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Countries */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E5B24C] mb-5">
              Jurisdictions
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              {COUNTRIES.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <a
                    href={`/countries/${c.slug}`}
                    onClick={(e) => go(e, `/countries/${c.slug}`)}
                    className="hover:text-white transition-colors inline-block py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C]"
                  >
                    {c.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/countries"
                  onClick={(e) => go(e, '/countries')}
                  className="text-[#E5B24C] hover:text-white transition-colors font-medium inline-block py-0.5"
                >
                  All 16 Countries ›
                </a>
              </li>
            </ul>
          </div>

          {/* Firm & Utility Pages */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E5B24C] mb-5">
              Firm &amp; Client Utility
            </h4>
            <ul className="grid grid-cols-1 gap-2.5 text-sm text-white/80">
              <li>
                <a href="/pricing" onClick={(e) => go(e, '/pricing')} className="hover:text-white transition-colors inline-block py-0.5">
                  Pricing &amp; Fee Schedule
                </a>
              </li>
              <li>
                <a href="/faqs" onClick={(e) => go(e, '/faqs')} className="hover:text-white transition-colors inline-block py-0.5">
                  FAQs
                </a>
              </li>
              <li>
                <a href="/resources" onClick={(e) => go(e, '/resources')} className="hover:text-white transition-colors inline-block py-0.5">
                  Resources &amp; Briefings
                </a>
              </li>
              <li>
                <a href="/deadlines" onClick={(e) => go(e, '/deadlines')} className="hover:text-white transition-colors inline-block py-0.5">
                  Expat Tax Deadlines Calendar
                </a>
              </li>
              <li>
                <a href="/portal" onClick={(e) => go(e, '/portal')} className="hover:text-white transition-colors inline-block py-0.5">
                  Client Portal
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => go(e, '/about')} className="hover:text-white transition-colors inline-block py-0.5">
                  About Us &amp; Credentials
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} US Tax Expats. Circular 230 Cross-Border Tax Practice. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="/privacy" onClick={(e) => go(e, '/privacy')} className="hover:text-white transition-colors py-1">
              Privacy Policy
            </a>
            <a href="/terms" onClick={(e) => go(e, '/terms')} className="hover:text-white transition-colors py-1">
              Terms of Engagement
            </a>
            <a href="/cookies" onClick={(e) => go(e, '/cookies')} className="hover:text-white transition-colors py-1">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
