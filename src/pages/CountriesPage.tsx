import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, ChevronRight, Landmark, Scale } from 'lucide-react';
import { useRouter } from '../components/RouterContext';
import {
  CountryFlagMark,
  Eyebrow,
  HairlineDraw,
  KineticButton,
  MaskReveal,
  Reveal,
} from '../components/GlobalPrimitives';
import { COUNTRIES } from '../data/countries';
import { SERVICES } from '../data/services';
import { IMAGES } from '../data/assets';

export function CountriesPage({ slug }: { slug?: string }) {
  const { navigate } = useRouter();
  const [regionFilter, setRegionFilter] = useState<string>('All');

  if (!slug) {
    const regions = ['All', 'Europe', 'North America', 'Asia-Pacific', 'Middle East'];
    const filtered =
      regionFilter === 'All'
        ? COUNTRIES
        : COUNTRIES.filter((c) => c.region === regionFilter);

    return (
      <div className="pt-16 lg:pt-20">
        <section className="relative bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15 overflow-hidden">
          <div className="absolute inset-0 opacity-20 pointer-events-none" aria-hidden="true">
            <img
              src={IMAGES.horizon}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F2C4C] via-[#133860]/90 to-[#1B5187]/75" />
          </div>

          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
            <div>
              <Eyebrow dark>COUNTRY TAX GUIDES</Eyebrow>
              <MaskReveal immediate delay={0.08} className="mt-4">
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white max-w-3xl leading-[1.1] [text-wrap:balance]">
                  US Expat Tax Guides Across 16 Key Jurisdictions
                </h1>
              </MaskReveal>
              <p className="mt-5 text-base text-white/80 max-w-2xl leading-relaxed">
                Explore bilateral tax treaties, Totalization status, local pension IRS classifications, PFIC investment traps, and side-by-side statutory filing calendars.
              </p>
            </div>

            <div className="inline-flex bg-[#0F2C4C]/85 p-1.5 border border-white/20 rounded-[3px] shrink-0 relative overflow-x-auto max-w-full shadow-sm">
              {regions.map((reg) => {
                const active = regionFilter === reg;
                return (
                  <button
                    key={reg}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRegionFilter(reg)}
                    className={`relative px-4 py-2 min-h-[40px] text-xs font-medium rounded-[2px] whitespace-nowrap transition-colors cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C] ${
                      active ? 'text-[#0F2C4C] font-semibold' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="country-region-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#E5B24C] rounded-[2px] -z-10"
                      />
                    )}
                    {reg}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#E2ECF6] py-14 sm:py-20">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filtered.map((country, idx) => (
              <Reveal key={country.slug} delay={(idx % 2) * 0.05}>
                <a
                  href={`/countries/${country.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/countries/${country.slug}`);
                  }}
                  className="group relative h-full bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-8 flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#1B5CA3] hover:shadow-md hover:shadow-[#1B5CA3]/[0.12] transition-all duration-300 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#1B5CA3] to-[#D99E32] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  />
                  <div>
                    <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#102A45]/10">
                      <div className="flex items-center gap-4 min-w-0">
                        <CountryFlagMark iso={country.iso} />
                        <div className="min-w-0">
                          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#102A45] group-hover:text-[#1B5CA3] transition-colors truncate">
                            US Taxes in {country.name}
                          </h2>
                          <div className="text-xs font-mono text-[#102A45]/55 mt-0.5">
                            {country.region} · {country.currency}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 shrink-0 text-[#102A45]/35 group-hover:text-[#1B5CA3] group-hover:translate-x-1 transition-all" />
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-[#102A45]/75">
                      {country.heroSummary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#102A45]/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-[#102A45]/50 uppercase tracking-wider text-[10px] block">
                        Treaty
                      </span>
                      <span className="font-medium text-[#102A45]/85">{country.treatyStatus}</span>
                    </div>
                    <div>
                      <span className="text-[#102A45]/50 uppercase tracking-wider text-[10px] block">
                        Totalization
                      </span>
                      <span className="font-medium text-[#102A45]/85">{country.totalizationStatus}</span>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const country = COUNTRIES.find((c) => c.slug === slug) || COUNTRIES[0];
  const relatedServices = country.relatedServiceSlugs
    .map((s) => SERVICES.find((svc) => svc.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="pt-16 lg:pt-20">
      {/* Flag Hero */}
      <section className="relative bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/65 mb-6">
              <a
                href="/countries"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/countries');
                }}
                className="hover:text-[#E5B24C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C] rounded-[2px]"
              >
                Countries
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#E5B24C] font-medium">{country.name}</span>
            </nav>

            <div className="flex items-center gap-4 mb-5">
              <CountryFlagMark iso={country.iso} />
              <span className="text-xs font-mono text-white/75 uppercase tracking-widest">
                {country.region} · LOCAL CURRENCY {country.currency}
              </span>
            </div>

            <MaskReveal immediate delay={0.08}>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1] [text-wrap:balance]">
                US Taxes in {country.name}
              </h1>
            </MaskReveal>
            <p className="mt-5 text-base leading-relaxed text-white/80 max-w-2xl">
              {country.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <KineticButton variant="gold" onClick={() => navigate('/contact')}>
                Book a Consultation
              </KineticButton>
              <KineticButton
                variant="outline-dark"
                onClick={() => navigate(`/deadlines?country=${country.slug}`)}
              >
                View {country.name} Deadlines
              </KineticButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-[#102A45]/14 border-t-[3px] border-t-[#D99E32] rounded-[4px] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xl text-[#102A45]">
              <div className="flex items-center justify-between pb-4 border-b border-[#102A45]/10 text-xs font-mono">
                <span className="text-[#1B5CA3] font-semibold tabular-nums">DESK · {country.iso}</span>
                <span className="text-[#102A45]/55 uppercase tracking-wider">{country.currency}</span>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#102A45]/55">
                    Bilateral Tax Treaty
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#102A45]">
                    {country.treatyStatus}
                  </div>
                </div>
                <div className="pt-3 border-t border-[#102A45]/10">
                  <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#102A45]/55">
                    Totalization Coverage
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#102A45]">
                    {country.totalizationStatus}
                  </div>
                </div>
                <div className="pt-3 border-t border-[#102A45]/10">
                  <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#102A45]/55">
                    Primary Pension Exposure
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#1B5CA3]">
                    {country.pensionsExplainer.title}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#102A45]/10 flex items-center justify-between text-xs font-mono text-[#102A45]/60">
                <span>IRS &amp; LOCAL COORDINATION</span>
                <span className="text-[#A67418] font-semibold">{country.relatedServiceSlugs.length} SERVICES</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treaty Position Card + Local Pensions Explainer */}
      <section className="bg-[#F2F6FB] py-14 sm:py-20 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          <div className="lg:col-span-6 bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#102A45]/10">
                <Eyebrow>TREATY &amp; TOTALIZATION POSITION</Eyebrow>
                <Scale className="w-5 h-5 text-[#1B5CA3]" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-semibold text-[#102A45]">
                {country.treatyPosition.headline}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#102A45]/75">
                {country.treatyPosition.details}
              </p>
              <div className="mt-6 p-5 bg-[#E2ECF6]/75 border border-[#1B5CA3]/20 rounded-[3px]">
                <div className="text-[11px] font-semibold tracking-wider uppercase text-[#1B5CA3] mb-1">
                  CRITICAL TREATY INTERACTION
                </div>
                <p className="text-xs leading-relaxed text-[#102A45]/85">
                  {country.treatyPosition.savingClauseNote}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#102A45]/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[#102A45]/55 block">Income Tax Treaty</span>
                <span className="font-medium text-[#102A45]">{country.treatyStatus}</span>
              </div>
              <div>
                <span className="text-[#102A45]/55 block">Social Security Totalization</span>
                <span className="font-medium text-[#102A45]">{country.totalizationStatus}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#102A45]/10">
                <Eyebrow>LOCAL PENSIONS &amp; SAVINGS</Eyebrow>
                <Landmark className="w-5 h-5 text-[#1B5CA3]" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-semibold text-[#102A45]">
                {country.pensionsExplainer.title}
              </h2>
              <div className="mt-3 font-mono text-xs text-[#1B5CA3]">
                {country.pensionsExplainer.accountTypes}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#102A45]/75">
                {country.pensionsExplainer.irsTreatment}
              </p>
            </div>

            <div className="mt-6 p-5 bg-[#133860] text-white border border-[#102A45]/15 rounded-[3px]">
              <div className="text-[11px] font-semibold tracking-wider uppercase text-[#E5B24C] mb-1">
                RECOMMENDED ACTION
              </div>
              <p className="text-xs leading-relaxed text-white/85">
                {country.pensionsExplainer.actionItem}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* US vs Local Deadlines Comparison Table + Common PFIC Traps Callout */}
      <section className="bg-[#E2ECF6] py-14 sm:py-20 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <Eyebrow>FILING CALENDAR COMPARISON</Eyebrow>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
              US IRS vs. {country.name} Local Deadlines
            </h2>

            <div className="mt-6 bg-white border border-[#102A45]/14 rounded-[4px] overflow-x-auto shadow-xs">
              <table className="w-full min-w-[540px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#133860] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-5 font-semibold">Requirement</th>
                    <th className="py-3.5 px-5 font-semibold text-[#E5B24C]">US Federal (IRS)</th>
                    <th className="py-3.5 px-5 font-semibold">{country.name} Local</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#102A45]/10 text-sm tabular-nums">
                  {country.deadlinesComparison.map((row) => (
                    <tr key={row.metric} className="hover:bg-[#F2F6FB] transition-colors">
                      <td className="py-4 px-5 font-medium text-[#102A45]">{row.metric}</td>
                      <td className="py-4 px-5 text-[#102A45]/80">{row.usRule}</td>
                      <td className="py-4 px-5 text-[#102A45]/80">{row.localRule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FDF8EC] text-[#102A45] border border-[#D99E32]/65 rounded-[4px] p-6 sm:p-9 lg:mt-10 shadow-xs">
            <div className="flex items-center gap-3 text-[#A67418]">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <span className="text-[11px] font-semibold tracking-[0.16em] uppercase">
                COMMON PFIC &amp; INVESTMENT TRAPS
              </span>
            </div>
            <h3 className="mt-4 font-serif text-2xl font-semibold text-[#102A45]">
              {country.pficTraps.title}
            </h3>
            <div className="mt-4 pt-4 border-t border-[#D99E32]/30">
              <div className="text-xs text-[#102A45]/60 uppercase tracking-wider mb-1">
                Typical Local Products Flagged
              </div>
              <p className="text-xs leading-relaxed text-[#A67418] font-semibold">
                {country.pficTraps.examples}
              </p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#102A45]/80">
              {country.pficTraps.warning}
            </p>
            <div className="mt-6 pt-4 border-t border-[#D99E32]/30">
              <a
                href="/services/pfic-compliance"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/services/pfic-compliance');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B5CA3] hover:text-[#102A45] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3] rounded-[2px]"
              >
                <ChevronRight className="w-3.5 h-3.5" />
                <span>Explore Form 8621 PFIC Remediation</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services + CTA */}
      <section className="bg-[#F2F6FB] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div>
              <Eyebrow>PRACTICE SERVICES FOR {country.name.toUpperCase()}</Eyebrow>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
                Related US Expat Tax Services
              </h2>
            </div>
            <KineticButton variant="gold" onClick={() => navigate('/contact')} className="shrink-0 self-start sm:self-auto">
              Book a Consultation
            </KineticButton>
          </div>
          <HairlineDraw />

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedServices.map((svc) => (
              <a
                key={svc.slug}
                href={`/services/${svc.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/services/${svc.slug}`);
                }}
                className="group bg-white border border-[#102A45]/14 rounded-[4px] p-6 flex flex-col justify-between hover:-translate-y-1 hover:border-[#1B5CA3] hover:shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-[#1B5CA3]">
                    {svc.groupIndex} · {svc.groupTitle}
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-semibold text-[#102A45] group-hover:text-[#1B5CA3]">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#102A45]/70 leading-relaxed">
                    {svc.shortDesc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#102A45]/10 inline-flex items-center gap-1 text-xs font-medium text-[#102A45] group-hover:text-[#1B5CA3]">
                  <ChevronRight className="w-3.5 h-3.5 text-[#1B5CA3]" />
                  <span>View service</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
