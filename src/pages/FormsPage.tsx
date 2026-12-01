import React, { useState } from 'react';
import { ChevronRight, FileText, Search } from 'lucide-react';
import { useRouter } from '../components/RouterContext';
import {
  AccordionRow,
  ArrowLink,
  Eyebrow,
  HairlineDraw,
  KineticButton,
  MaskReveal,
} from '../components/GlobalPrimitives';
import { FORM_GROUPS, TAX_FORMS } from '../data/forms';
import { SERVICES } from '../data/services';

export function FormsPage({ slug }: { slug?: string }) {
  const { navigate } = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  if (!slug) {
    const query = searchTerm.trim().toLowerCase();

    return (
      <div className="pt-16 lg:pt-20">
        <section className="bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
            <div>
              <Eyebrow dark>IRS &amp; FINCEN DIRECTORY</Eyebrow>
              <MaskReveal immediate delay={0.08} className="mt-4">
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white max-w-3xl leading-[1.1] [text-wrap:balance]">
                  International Tax Forms &amp; Statutory Filings
                </h1>
              </MaskReveal>
              <p className="mt-5 text-base text-white/80 max-w-2xl leading-relaxed">
                Plain-English guidance across 30 core federal, foreign account, CFC corporate, trust, and expatriation forms—including filing deadlines and statutory penalty benchmarks.
              </p>
            </div>

            <div className="w-full lg:w-80 shrink-0">
              <label className="sr-only" htmlFor="forms-search">
                Search forms by number or title
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#102A45]/50 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id="forms-search"
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter forms (e.g. 5471, FBAR, 3520)..."
                  className="w-full pl-10 pr-4 py-3 bg-white border border-white/25 rounded-[3px] text-sm text-[#102A45] placeholder:text-[#102A45]/45 focus:outline-none focus:ring-2 focus:ring-[#E5B24C] shadow-sm"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#E2ECF6] py-14 sm:py-20">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-14">
            {FORM_GROUPS.map((group) => {
              const items = group.formSlugs
                .map((s) => TAX_FORMS.find((f) => f.slug === s))
                .filter((x): x is NonNullable<typeof x> => Boolean(x))
                .filter(
                  (f) =>
                    !query ||
                    f.code.toLowerCase().includes(query) ||
                    f.plainEnglishTitle.toLowerCase().includes(query) ||
                    f.whatItIs.toLowerCase().includes(query)
                );

              if (items.length === 0) return null;

              return (
                <div key={group.id} className="pb-10 sm:pb-12 border-b border-[#102A45]/14 last:border-b-0">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-6">
                    <div>
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
                        {group.title}
                      </h2>
                      <p className="mt-1.5 text-sm text-[#102A45]/70">{group.description}</p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#1B5CA3] tabular-nums shrink-0">
                      {items.length} FORMS
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((form) => (
                      <a
                        key={form.slug}
                        href={`/forms/${form.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/forms/${form.slug}`);
                        }}
                        className="group relative bg-white border border-[#102A45]/14 rounded-[4px] p-6 flex flex-col justify-between hover:-translate-y-1 hover:border-[#1B5CA3] hover:shadow-md hover:shadow-[#1B5CA3]/[0.12] transition-all overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#1B5CA3] to-[#D99E32] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                        />
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-sm font-semibold text-[#1B5CA3]">
                              {form.code}
                            </span>
                            <FileText className="w-4 h-4 text-[#102A45]/35 group-hover:text-[#1B5CA3] transition-colors" aria-hidden="true" />
                          </div>
                          <h3 className="mt-3 font-serif text-xl font-semibold text-[#102A45] group-hover:text-[#1B5CA3] transition-colors">
                            {form.plainEnglishTitle}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#102A45]/70 line-clamp-3">
                            {form.whatItIs}
                          </p>
                        </div>

                        <div className="mt-5 pt-3 border-t border-[#102A45]/10 flex items-center justify-between text-xs">
                          <span className="text-[#102A45]/60 truncate max-w-[75%]">
                            {form.deadline}
                          </span>
                          <ChevronRight className="w-4 h-4 shrink-0 text-[#1B5CA3] group-hover:translate-x-1 transition-transform" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  const form = TAX_FORMS.find((f) => f.slug === slug) || TAX_FORMS[0];
  const relatedServices = form.relatedServiceSlugs
    .map((s) => SERVICES.find((svc) => svc.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const relatedForms = form.relatedFormSlugs
    .map((s) => TAX_FORMS.find((f) => f.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="pt-16 lg:pt-20">
      <section className="bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/65 mb-6">
            <a
              href="/forms"
              onClick={(e) => {
                e.preventDefault();
                navigate('/forms');
              }}
              className="hover:text-[#E5B24C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C] rounded-[2px]"
            >
              Forms
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-white/80">{form.group}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#E5B24C] font-medium">{form.code}</span>
          </nav>

          <Eyebrow dark>{form.group}</Eyebrow>
          <div className="mt-4 flex items-baseline gap-5">
            <span className="font-mono text-3xl sm:text-4xl font-semibold text-[#E5B24C]">{form.code}</span>
          </div>
          <MaskReveal immediate delay={0.08} className="mt-2">
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-white max-w-3xl leading-[1.15] [text-wrap:balance]">
              {form.plainEnglishTitle}
            </h1>
          </MaskReveal>
        </div>
      </section>

      <section className="bg-[#F2F6FB] py-14 sm:py-20 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-8">
              <div className="font-mono text-xs font-semibold text-[#1B5CA3] uppercase tracking-wider pb-3 border-b border-[#102A45]/10">
                01 · WHAT IT IS
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#102A45]/80">{form.whatItIs}</p>
            </div>

            <div className="bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-8">
              <div className="font-mono text-xs font-semibold text-[#1B5CA3] uppercase tracking-wider pb-3 border-b border-[#102A45]/10">
                02 · WHO MUST FILE
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#102A45]/80">{form.whoFiles}</p>
            </div>

            <div className="bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-8">
              <div className="font-mono text-xs font-semibold text-[#1B5CA3] uppercase tracking-wider pb-3 border-b border-[#102A45]/10">
                03 · STATUTORY DEADLINE
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#102A45]/80">{form.deadline}</p>
            </div>

            <div className="bg-[#FDF8EC] text-[#102A45] border border-[#D99E32]/60 rounded-[4px] p-6 sm:p-8">
              <div className="font-mono text-xs font-semibold text-[#A67418] uppercase tracking-wider pb-3 border-b border-[#D99E32]/30">
                04 · NON-FILING PENALTY EXPOSURE
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#102A45]/85">{form.penalty}</p>
            </div>
          </div>

          <div className="mt-14 sm:mt-16">
            <Eyebrow>PRACTICE COVERAGE</Eyebrow>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
              Advisory Services That Prepare {form.code}
            </h2>
            <HairlineDraw className="mt-4 mb-6" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedServices.map((svc) => (
                <a
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/services/${svc.slug}`);
                  }}
                  className="group bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-1 hover:border-[#1B5CA3] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#1B5CA3]">
                      {svc.groupIndex} · {svc.groupTitle}
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-[#102A45] group-hover:text-[#1B5CA3] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#102A45]/70">
                      {svc.shortDesc}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#102A45]/10 inline-flex items-center gap-1.5 text-xs font-medium text-[#102A45] group-hover:text-[#1B5CA3]">
                    <ChevronRight className="w-3.5 h-3.5 text-[#1B5CA3] group-hover:translate-x-1 transition-transform" />
                    <span>Explore Service</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-14 sm:mt-16">
            <Eyebrow>COORDINATED FILINGS</Eyebrow>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#102A45]">
              Forms Commonly Filed Alongside {form.code}
            </h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedForms.map((rf) => (
                <a
                  key={rf.slug}
                  href={`/forms/${rf.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/forms/${rf.slug}`);
                  }}
                  className="group bg-white border border-[#102A45]/14 rounded-[3px] p-5 hover:border-[#1B5CA3] transition-colors flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-xs font-semibold text-[#1B5CA3]">{rf.code}</div>
                    <div className="text-xs text-[#102A45]/75 truncate mt-0.5">
                      {rf.plainEnglishTitle}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 shrink-0 text-[#102A45]/35 group-hover:text-[#1B5CA3]" />
                </a>
              ))}
            </div>
          </div>

          {form.faqs.length > 0 && (
            <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-12 border-t border-[#102A45]/12">
              <div className="lg:col-span-4">
                <Eyebrow>FILING NOTES</Eyebrow>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-[#102A45]">
                  {form.code} Questions
                </h2>
              </div>
              <div className="lg:col-span-8 bg-white border border-[#102A45]/14 rounded-[4px] px-5 sm:px-8 py-2">
                {form.faqs.map((faq, idx) => (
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
          )}
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#133860] to-[#1B5187] text-white py-16 sm:py-20 border-t border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12">
          <div>
            <Eyebrow dark>EXPERT PREPARATION</Eyebrow>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-white">
              Need {form.code} Prepared or Remediated?
            </h2>
            <p className="mt-2 text-sm text-white/80">
              Our international CPAs handle every schedule, currency conversion, and treaty statement end-to-end.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <ArrowLink to="/forms" dark>
              All 30 Forms
            </ArrowLink>
            <KineticButton variant="gold" onClick={() => navigate('/contact')}>
              Book a Consultation
            </KineticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
