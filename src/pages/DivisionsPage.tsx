import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { useRouter } from '../components/RouterContext';
import {
  AccordionRow,
  ArrowLink,
  EditorialImage,
  Eyebrow,
  HairlineDraw,
  KineticButton,
  MaskReveal,
  Reveal,
} from '../components/GlobalPrimitives';
import { DIVISION_MEDIA } from '../data/assets';
import { DIVISIONS } from '../data/divisions';
import { SERVICES } from '../data/services';

export function DivisionsPage({ slug }: { slug?: string }) {
  const { navigate } = useRouter();
  const [openFaq, setOpenFaq] = useState(0);

  if (!slug) {
    return (
      <div className="pt-16 lg:pt-20">
        <section className="bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <Eyebrow dark>CLIENT DIVISIONS</Eyebrow>
            <MaskReveal immediate delay={0.08} className="mt-4">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white max-w-3xl leading-[1.1] [text-wrap:balance]">
                Tailored Tax Architecture by Client Profile
              </h1>
            </MaskReveal>
            <p className="mt-5 text-base text-white/80 max-w-2xl leading-relaxed">
              Every American abroad faces distinct statutory triggers—from Accidental Americans restoring compliance to venture founders navigating Controlled Foreign Corporations and high-net-worth trust reporting.
            </p>
          </div>
        </section>

        <section className="bg-[#E2ECF6] py-14 sm:py-20">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-6 sm:space-y-8">
            {DIVISIONS.map((div, idx) => {
              const media =
                DIVISION_MEDIA[div.slug] ||
                DIVISION_MEDIA['individuals-and-families'];

              return (
                <Reveal key={div.slug} delay={idx * 0.06}>
                  <motion.div
                    onClick={() => navigate(`/divisions/${div.slug}`)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Explore ${div.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        navigate(`/divisions/${div.slug}`);
                      }
                    }}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative bg-white border border-[#102A45]/14 rounded-[4px] grid grid-cols-1 lg:grid-cols-12 items-stretch transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#1B5CA3] hover:shadow-[0_22px_48px_-20px_rgba(27,92,163,0.22)] cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#E2ECF6]"
                  >
                    {/* Animated Top Sapphire-to-Gold Accent Sweep on Hover */}
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1B5CA3] via-[#246DC0] to-[#D99E32] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left z-20"
                    />

                    {/* Left Side: Smooth Curtain-Reveal Division Photography */}
                    <div className="lg:col-span-5 relative overflow-hidden bg-[#133860] min-h-[240px] sm:min-h-[280px] lg:min-h-[340px]">
                      <motion.div
                        initial={{ scale: 1.09, opacity: 0.8 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.9,
                          delay: 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="w-full h-full"
                      >
                        <EditorialImage
                          src={media.src}
                          alt={media.alt}
                          aspectClass="h-full min-h-[240px] sm:min-h-[280px] lg:min-h-[340px]"
                          className="w-full h-full"
                          imgClassName={`${media.objectPos} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]`}
                        />
                      </motion.div>
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#0F2C4C]/85 via-[#0F2C4C]/25 to-transparent pointer-events-none"
                        aria-hidden="true"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-tr from-[#1B5CA3]/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-4 left-5 right-5 sm:bottom-5 sm:left-6 sm:right-6 flex items-center gap-2.5 text-xs font-mono pointer-events-none">
                        <span className="tabular-nums text-[#E5B24C] font-semibold">
                          {div.index}
                        </span>
                        <span aria-hidden="true" className="text-white/40">
                          ·
                        </span>
                        <span className="text-white/95 tracking-[0.14em] uppercase truncate">
                          {div.eyebrow}
                        </span>
                      </div>
                    </div>

                    {/* Right Side: Division Information, Scenarios, Services & CTA */}
                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono pb-4 border-b border-[#102A45]/10">
                          <span className="text-[#1B5CA3] font-semibold tabular-nums">
                            DIVISION {div.index}
                          </span>
                          <span className="text-[#102A45]/60">
                            {div.serviceSlugs.length} Advisory Services
                          </span>
                        </div>

                        <h2 className="mt-5 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45] group-hover:text-[#1B5CA3] transition-colors duration-300">
                          {div.title}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#102A45]/75 max-w-2xl">
                          {div.heroSummary}
                        </p>

                        <div className="mt-6 pt-5 border-t border-[#102A45]/10 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                          {div.situations.slice(0, 2).map((sit) => (
                            <div
                              key={sit.title}
                              className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                            >
                              <div className="text-xs font-semibold text-[#102A45] group-hover:text-[#1B5CA3] transition-colors">
                                {sit.title}
                              </div>
                              <p className="mt-1.5 text-xs leading-relaxed text-[#102A45]/65 line-clamp-2">
                                {sit.detail}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="mt-6 pt-5 border-t border-[#102A45]/10">
                          <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#102A45]/55 mb-2.5">
                            KEY SERVICES INCLUDED
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {div.serviceSlugs.slice(0, 4).map((sSlug) => {
                              const svc = SERVICES.find((s) => s.slug === sSlug);
                              return svc ? (
                                <span
                                  key={sSlug}
                                  className="text-xs text-[#102A45]/85 bg-[#E2ECF6]/80 border border-[#1B5CA3]/20 px-2.5 py-1 rounded-[2px]"
                                >
                                  {svc.title}
                                </span>
                              ) : null;
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 sm:mt-7 pt-4 border-t border-[#102A45]/10 flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#102A45] group-hover:text-[#1B5CA3] transition-colors">
                          <ChevronRight className="w-4 h-4 text-[#1B5CA3] transition-transform duration-200 group-hover:translate-x-1" />
                          <span>Explore {div.title}</span>
                        </span>
                        <span className="text-xs font-mono text-[#A67418] font-medium">
                          Dedicated CPA Desk
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  const division = DIVISIONS.find((d) => d.slug === slug) || DIVISIONS[0];
  const divisionMedia =
    DIVISION_MEDIA[division.slug] || DIVISION_MEDIA['individuals-and-families'];
  const linkedServices = division.serviceSlugs
    .map((s) => SERVICES.find((svc) => svc.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="pt-16 lg:pt-20">
      <section className="bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/65 mb-6">
              <a
                href="/divisions"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/divisions');
                }}
                className="hover:text-[#E5B24C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C] rounded-[2px]"
              >
                Divisions
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#E5B24C] font-medium">{division.title}</span>
            </nav>

            <Eyebrow dark>DIVISION {division.index} · {division.eyebrow}</Eyebrow>
            <MaskReveal immediate delay={0.08} className="mt-4">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white max-w-3xl leading-[1.1] [text-wrap:balance]">
                {division.title}
              </h1>
            </MaskReveal>
            <p className="mt-5 text-base leading-relaxed text-white/80 max-w-2xl">
              {division.heroSummary}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5 sm:gap-6">
              <KineticButton variant="gold" onClick={() => navigate('/contact')}>
                Book a Consultation
              </KineticButton>
              <ArrowLink to="/pricing" dark>
                View Engagement Pricing
              </ArrowLink>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 group"
          >
            <EditorialImage
              src={divisionMedia.src}
              alt={divisionMedia.alt}
              aspectClass="aspect-[4/3]"
              className="rounded-[4px] border border-white/20 shadow-xl"
              imgClassName={divisionMedia.objectPos}
            />
          </motion.div>
        </div>
      </section>

      <section className="bg-[#F2F6FB] py-16 sm:py-20 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="pb-6">
            <Eyebrow>COMMON SCENARIOS</Eyebrow>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
              Where We Step In for {division.title}
            </h2>
          </div>
          <HairlineDraw />

          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {division.situations.map((sit, idx) => (
              <Reveal key={sit.title} delay={(idx % 2) * 0.06}>
                <div className="h-full bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-8 hover:border-[#1B5CA3] transition-colors">
                  <div className="font-mono text-xs font-semibold text-[#1B5CA3] pb-3 border-b border-[#102A45]/10 tabular-nums">
                    SCENARIO 0{idx + 1}
                  </div>
                  <h3 className="mt-4 font-serif text-xl sm:text-2xl font-semibold text-[#102A45]">
                    {sit.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#102A45]/75">
                    {sit.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#E2ECF6] py-16 sm:py-20 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-8 pb-8">
            <div>
              <Eyebrow>APPLICABLE PRACTICE AREAS</Eyebrow>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
                Relevant Advisory &amp; Compliance Services
              </h2>
            </div>
            <ArrowLink to="/services">Full Services Directory</ArrowLink>
          </div>
          <HairlineDraw />

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {linkedServices.map((svc) => (
              <a
                key={svc.slug}
                href={`/services/${svc.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/services/${svc.slug}`);
                }}
                className="group bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-1 hover:border-[#1B5CA3] hover:shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
              >
                <div>
                  <span className="text-[11px] font-mono font-semibold text-[#1B5CA3] uppercase">
                    {svc.groupIndex} · {svc.groupTitle}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#102A45] group-hover:text-[#1B5CA3] transition-colors">
                    {svc.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#102A45]/70">
                    {svc.shortDesc}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#102A45]/10 inline-flex items-center gap-1.5 text-xs font-medium text-[#102A45] group-hover:text-[#1B5CA3]">
                  <ChevronRight className="w-3.5 h-3.5 text-[#1B5CA3] group-hover:translate-x-1 transition-transform" />
                  <span>View service details</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F2F6FB] py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4">
            <Eyebrow>DIVISION QUESTIONS</Eyebrow>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
              Key Considerations
            </h2>
            <p className="mt-3 text-sm text-[#102A45]/70">
              Frequently raised questions from clients in our {division.title} desk.
            </p>
          </div>
          <div className="lg:col-span-8 bg-white border border-[#102A45]/14 rounded-[4px] px-5 sm:px-8 py-2 shadow-xs">
            {division.faqs.map((faq, idx) => (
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
      </section>

      <section className="bg-gradient-to-r from-[#133860] to-[#1B5187] text-white py-16 sm:py-20 border-t border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12">
          <div>
            <Eyebrow dark>START YOUR REVIEW</Eyebrow>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-white">
              Speak With Our {division.title} Team
            </h2>
            <p className="mt-2 text-sm text-white/80">
              Receive a clear scoping call and fixed-fee engagement proposal within one business day.
            </p>
          </div>
          <KineticButton variant="gold" onClick={() => navigate('/contact')} className="shrink-0 self-start lg:self-auto">
            Book a Consultation
          </KineticButton>
        </div>
      </section>
    </div>
  );
}
