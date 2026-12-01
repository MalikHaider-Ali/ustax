import React, { useState } from 'react';
import { AlertTriangle, Check, ChevronRight } from 'lucide-react';
import { useRouter } from '../components/RouterContext';
import {
  AccordionRow,
  ArrowLink,
  CountryFlagMark,
  Eyebrow,
  HairlineDraw,
  KineticButton,
  MaskReveal,
} from '../components/GlobalPrimitives';
import { SERVICE_GROUPS, SERVICES } from '../data/services';
import { TAX_FORMS } from '../data/forms';
import { COUNTRIES } from '../data/countries';

export function ServicesPage({ slug }: { slug?: string }) {
  const { navigate } = useRouter();
  const [openFaq, setOpenFaq] = useState(0);

  if (!slug) {
    return (
      <div className="pt-16 lg:pt-20">
        <section className="bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <Eyebrow dark>PRACTICE DIRECTORY</Eyebrow>
            <MaskReveal immediate delay={0.08} className="mt-4">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white max-w-3xl leading-[1.1] [text-wrap:balance]">
                Comprehensive US Expat Tax &amp; Advisory Services
              </h1>
            </MaskReveal>
            <p className="mt-5 text-base text-white/80 max-w-2xl leading-relaxed">
              Seven integrated practice groups spanning annual federal returns, Streamlined offshore amnesty, CFC corporate filings, foreign trusts, and IRS controversy defense.
            </p>
          </div>
        </section>

        <section className="bg-[#E2ECF6] py-14 sm:py-20">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
            {SERVICE_GROUPS.map((group) => {
              const items = group.serviceSlugs
                .map((s) => SERVICES.find((svc) => svc.slug === s))
                .filter((x): x is NonNullable<typeof x> => Boolean(x));

              return (
                <div key={group.index} className="pb-10 sm:pb-12 border-b border-[#102A45]/14 last:border-b-0">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                    <div className="lg:col-span-4">
                      <div className="font-mono text-sm font-semibold text-[#1B5CA3] tabular-nums">
                        GROUP {group.index} · {group.eyebrow}
                      </div>
                      <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
                        {group.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#102A45]/75">
                        {group.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      {items.map((svc) => (
                        <a
                          key={svc.slug}
                          href={`/services/${svc.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/services/${svc.slug}`);
                          }}
                          className="group relative bg-white border border-[#102A45]/14 rounded-[4px] p-6 flex flex-col justify-between hover:-translate-y-1 hover:border-[#1B5CA3] hover:shadow-md hover:shadow-[#1B5CA3]/[0.12] transition-all overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#1B5CA3] to-[#D99E32] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                          />
                          <div>
                            <h3 className="font-serif text-xl font-semibold text-[#102A45] group-hover:text-[#1B5CA3] transition-colors">
                              {svc.title}
                            </h3>
                            <p className="mt-2 text-xs leading-relaxed text-[#102A45]/70">
                              {svc.shortDesc}
                            </p>
                          </div>
                          <div className="mt-5 pt-3 border-t border-[#102A45]/10 flex items-center justify-between text-xs">
                            <span className="font-mono text-[#102A45]/60">
                              {svc.relatedFormSlugs.length} Related Forms
                            </span>
                            <span className="inline-flex items-center gap-1 font-medium text-[#102A45] group-hover:text-[#1B5CA3]">
                              <ChevronRight className="w-3.5 h-3.5 text-[#1B5CA3] group-hover:translate-x-1 transition-transform" />
                              <span>Brief</span>
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const relatedForms = service.relatedFormSlugs
    .map((fSlug) => TAX_FORMS.find((f) => f.slug === fSlug))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const relatedCountries = service.relatedCountrySlugs
    .map((cSlug) => COUNTRIES.find((c) => c.slug === cSlug))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="pt-16 lg:pt-20">
      <section className="bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/65 mb-6">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                navigate('/services');
              }}
              className="hover:text-[#E5B24C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C] rounded-[2px]"
            >
              Services
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-white/80">{service.groupTitle}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#E5B24C] font-medium">{service.title}</span>
          </nav>

          <Eyebrow dark>
            PRACTICE GROUP {service.groupIndex} · {service.groupTitle}
          </Eyebrow>
          <MaskReveal immediate delay={0.08} className="mt-4">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white max-w-3xl leading-[1.1] [text-wrap:balance]">
              {service.title}
            </h1>
          </MaskReveal>
          <p className="mt-5 text-base leading-relaxed text-white/80 max-w-3xl">
            {service.heroSummary}
          </p>
        </div>
      </section>

      <section className="bg-[#F2F6FB] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-12 sm:space-y-14">
            <div>
              <Eyebrow>APPLICABILITY</Eyebrow>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
                Who Requires {service.title}
              </h2>
              <HairlineDraw className="mt-4 mb-6" />
              <div className="grid grid-cols-1 gap-3">
                {service.whoNeedsThis.map((item) => (
                  <div
                    key={item}
                    className="bg-white border border-[#102A45]/14 rounded-[4px] p-5 flex items-start gap-4"
                  >
                    <Check className="w-4 h-4 text-[#1B5CA3] shrink-0 mt-1" />
                    <span className="text-sm text-[#102A45]/85 leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Eyebrow>EXECUTION TIMELINE</Eyebrow>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
                Our Four-Stage Advisory Protocol
              </h2>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {service.timeline.map((step) => (
                  <div key={step.step} className="bg-white border border-[#102A45]/14 rounded-[4px] p-6">
                    <div className="font-mono text-xs font-semibold text-[#1B5CA3] pb-3 border-b border-[#102A45]/10 tabular-nums">
                      STAGE {step.step}
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-[#102A45]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#102A45]/70">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#FDF8EC] text-[#102A45] border border-[#D99E32]/60 rounded-[4px] p-6 sm:p-8 shadow-xs">
              <div className="flex items-start gap-4">
                <AlertTriangle className="w-6 h-6 text-[#A67418] shrink-0 mt-1" />
                <div>
                  <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#A67418]">
                    STATUTORY RISK &amp; PENALTY EXPOSURE
                  </div>
                  <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-[#102A45]">
                    {service.penaltyCallout.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#102A45]/80">
                    {service.penaltyCallout.riskSummary}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#D99E32]/30 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#102A45]/65 uppercase tracking-wider">Exposure Benchmark</span>
                    <span className="font-mono text-[#A67418] font-semibold">
                      {service.penaltyCallout.statutoryRange}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Eyebrow>STATUTORY FORMS</Eyebrow>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
                Related IRS &amp; FinCEN Forms
              </h2>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedForms.map((form) => (
                  <a
                    key={form.slug}
                    href={`/forms/${form.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/forms/${form.slug}`);
                    }}
                    className="group bg-white border border-[#102A45]/14 rounded-[4px] p-5 hover:border-[#1B5CA3] transition-colors flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                  >
                    <div>
                      <div className="font-mono text-xs font-semibold text-[#1B5CA3]">
                        {form.code}
                      </div>
                      <div className="text-sm font-medium text-[#102A45] mt-0.5 group-hover:text-[#1B5CA3] transition-colors">
                        {form.plainEnglishTitle}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 shrink-0 text-[#102A45]/40 group-hover:text-[#1B5CA3] group-hover:translate-x-1 transition-all" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <Eyebrow>JURISDICTIONAL GUIDES</Eyebrow>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
                Key Countries Impacted
              </h2>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedCountries.map((country) => (
                  <a
                    key={country.slug}
                    href={`/countries/${country.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/countries/${country.slug}`);
                    }}
                    className="group bg-white border border-[#102A45]/14 rounded-[4px] p-4 flex items-center justify-between hover:border-[#1B5CA3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                  >
                    <div className="flex items-center gap-3">
                      <CountryFlagMark iso={country.iso} />
                      <span className="font-serif text-base font-semibold text-[#102A45] group-hover:text-[#1B5CA3]">
                        {country.name}
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#102A45]/35 group-hover:text-[#1B5CA3]" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <Eyebrow>TECHNICAL FAQ</Eyebrow>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 bg-white border border-[#102A45]/14 rounded-[4px] px-5 sm:px-8 py-2">
                {service.faqs.map((faq, idx) => (
                  <AccordionRow
                    key={faq.question}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openFaq === idx}
                    onToggle={() => setOpenFaq((prev) => (prev === idx ? -1 : idx))}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Side CTA Card — Trust Navy Contrast Box */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="bg-[#133860] text-white border border-white/15 border-t-[3px] border-t-[#D99E32] rounded-[4px] p-6 sm:p-8 shadow-xl">
              <Eyebrow dark>ENGAGE AN ADVISOR</Eyebrow>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                Need {service.title}?
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-white/75">
                Discuss your specific timeline, cross-border treaty eligibility, and filing scope with an international CPA or Enrolled Agent.
              </p>

              <div className="mt-6 pt-6 border-t border-white/15 space-y-3 text-xs text-white/85">
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Preparation Standard</span>
                  <span className="font-mono font-semibold text-[#E5B24C]">Dual-CPA Review</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Fee Structure</span>
                  <span className="font-mono">Transparent Flat Fee</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Turnaround</span>
                  <span className="font-mono">10–15 Business Days</span>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <KineticButton
                  variant="gold"
                  className="w-full"
                  onClick={() => navigate('/contact')}
                >
                  Book a Consultation
                </KineticButton>
                <KineticButton
                  variant="outline-dark"
                  className="w-full"
                  onClick={() => navigate('/contact?tab=quote')}
                >
                  Request a Fixed-Fee Quote
                </KineticButton>
              </div>

              <div className="mt-6 pt-5 border-t border-white/15">
                <ArrowLink to="/pricing" dark>
                  Compare Engagement Tiers
                </ArrowLink>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
