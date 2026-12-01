import React, { useEffect, useState } from 'react';
import { Calendar, ChevronRight } from 'lucide-react';
import { useRouter } from '../components/RouterContext';
import { Eyebrow } from '../components/GlobalPrimitives';
import { DEADLINE_EVENTS } from '../data/content';

const MONTHS = [
  'All Months',
  'January',
  'March',
  'April',
  'May',
  'June',
  'July',
  'September',
  'October',
  'December',
];

const COUNTRY_FILTERS = [
  { slug: 'all', label: 'All Jurisdictions' },
  { slug: 'us-federal', label: 'US Federal (IRS / FinCEN)' },
  { slug: 'united-kingdom', label: 'United Kingdom' },
  { slug: 'canada', label: 'Canada & Mexico' },
  { slug: 'germany', label: 'Germany' },
  { slug: 'australia', label: 'Australia & Italy' },
  { slug: 'spain', label: 'Spain' },
  { slug: 'portugal', label: 'Portugal & Spain' },
  { slug: 'japan', label: 'Japan' },
  { slug: 'netherlands', label: 'Netherlands' },
  { slug: 'singapore', label: 'Singapore' },
];

export function DeadlinesPage() {
  const { search, navigate } = useRouter();
  const [selectedMonth, setSelectedMonth] = useState('All Months');
  const [selectedCountry, setSelectedCountry] = useState('all');

  useEffect(() => {
    const params = new URLSearchParams(search);
    const c = params.get('country');
    if (c && COUNTRY_FILTERS.some((f) => f.slug === c)) {
      setSelectedCountry(c);
    }
  }, [search]);

  const filtered = DEADLINE_EVENTS.filter((ev) => {
    const monthOk = selectedMonth === 'All Months' || ev.monthLabel === selectedMonth;
    const countryOk =
      selectedCountry === 'all' ||
      ev.countrySlug === selectedCountry ||
      (selectedCountry !== 'us-federal' && ev.countrySlug === 'us-federal');
    return monthOk && countryOk;
  });

  return (
    <div className="pt-16 lg:pt-20">
      <section className="bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
          <div>
            <Eyebrow dark>STATUTORY CALENDAR</Eyebrow>
            <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1]">
              Expat Tax Deadlines Calendar
            </h1>
            <p className="mt-4 text-base text-white/80 max-w-2xl">
              Synchronized timeline of US IRS, FinCEN FBAR, Form 3520-A, and host-country filing cutoffs so extensions and Foreign Tax Credit payments never collide.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 shrink-0">
            <label htmlFor="country-filter" className="text-xs font-medium text-white/80">
              Jurisdiction:
            </label>
            <select
              id="country-filter"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="px-4 py-2.5 min-h-[42px] bg-white border border-white/25 rounded-[3px] text-xs font-medium text-[#102A45] focus:outline-none focus:ring-2 focus:ring-[#E5B24C] shadow-sm"
            >
              {COUNTRY_FILTERS.map((f) => (
                <option key={f.slug} value={f.slug}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="bg-[#E2ECF6] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Month Timeline Bar */}
          <div className="flex items-center gap-2 pb-8 sm:pb-10 border-b border-[#102A45]/14 overflow-x-auto">
            {MONTHS.map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={selectedMonth === m}
                onClick={() => setSelectedMonth(m)}
                className={`px-4 py-2.5 min-h-[40px] text-xs font-medium rounded-[3px] border whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3] ${
                  selectedMonth === m
                    ? 'bg-[#1B5CA3] text-white border-[#1B5CA3] font-semibold'
                    : 'bg-white text-[#102A45]/80 border-[#102A45]/14 hover:border-[#1B5CA3] hover:text-[#1B5CA3]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Timeline List */}
          <div className="mt-8 sm:mt-10 space-y-4">
            {filtered.map((ev) => (
              <div
                key={ev.id}
                className="bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start lg:items-center hover:border-[#1B5CA3] hover:shadow-sm transition-all"
              >
                <div className="lg:col-span-2 pb-4 lg:pb-0 border-b lg:border-b-0 lg:border-r border-[#102A45]/10 lg:pr-6">
                  <div className="font-mono text-2xl font-semibold text-[#102A45] tabular-nums">
                    {ev.day}
                  </div>
                  <div className="text-xs font-mono font-semibold text-[#1B5CA3] mt-1">
                    {ev.countryLabel}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#102A45]/60">
                    <span className="font-mono font-semibold text-[#102A45]">
                      {ev.formReference}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Applies to: {ev.appliesTo}</span>
                  </div>
                  <h2 className="mt-2 font-serif text-xl font-semibold text-[#102A45]">
                    {ev.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#102A45]/72">
                    {ev.detail}
                  </p>
                </div>

                <div className="lg:col-span-3 flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] border border-[#102A45]/20 bg-[#F2F6FB] text-xs font-medium text-[#102A45] rounded-[3px] hover:border-[#1B5CA3] hover:bg-[#1B5CA3] hover:text-white transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#1B5CA3] group-hover:text-[#E5B24C]" aria-hidden="true" />
                    <span>Request Extension / Filing</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
