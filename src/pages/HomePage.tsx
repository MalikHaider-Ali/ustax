import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  CheckCircle2,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import { useRouter } from '../components/RouterContext';
import {
  AccordionRow,
  AnimatedCounter,
  ArchitecturalPlate,
  ArrowLink,
  CountryFlagMark,
  EditorialImage,
  Eyebrow,
  HairlineDraw,
  KineticButton,
  MaskReveal,
  Reveal,
} from '../components/GlobalPrimitives';
import { DIVISION_MEDIA, IMAGES } from '../data/assets';
import {
  HeroBackdropReel,
  HeroShowcaseReel,
  useHeroReelState,
} from '../components/HeroMotionReel';
import { DIVISIONS } from '../data/divisions';
import { SERVICE_GROUPS, SERVICES } from '../data/services';
import { COUNTRIES } from '../data/countries';
import { TAX_FORMS } from '../data/forms';
import { ARTICLES, HOME_FAQS, TESTIMONIALS } from '../data/content';

const KEY_FORM_SLUGS = [
  '1040',
  '2555',
  '1116',
  'fbar-fincen-114',
  '8938',
  '8621',
  '5471',
  '8865',
  '3520',
  '14653',
  '8854',
  '8833',
];

export function HomePage() {
  const { navigate } = useRouter();
  const { scrollY } = useScroll();
  const heroParallax = useTransform(scrollY, [0, 800], [0, 80]);
  const {
    activeIndex: heroReelIndex,
    setActiveIndex: setHeroReelIndex,
    isPlaying: heroReelPlaying,
    togglePlay: toggleHeroReelPlay,
  } = useHeroReelState();

  // Sticky Split Practice Groups state
  const [activeGroupIndex, setActiveGroupIndex] = useState<string>('01');
  const [openFaqId, setOpenFaqId] = useState<string>(HOME_FAQS[0].id);

  // Testimonials carousel
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  useEffect(() => {
    if (carouselPaused) return;
    const timer = window.setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  // Contact inquiry form
  const [contactTab, setContactTab] = useState<'individual' | 'business'>('individual');
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    country: '',
    entityName: '',
    message: '',
  });
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.fullName.trim() || !formState.email.includes('@') || !formState.country.trim()) {
      setFormError('Please provide your full name, a valid email address, and country of residence.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  const activeGroup =
    SERVICE_GROUPS.find((g) => g.index === activeGroupIndex) || SERVICE_GROUPS[0];

  return (
    <div>
      {/* 1. FEDERAL TRUST BLUE HERO WITH LOOPING CINEMA MOTION REEL & SCROLL PARALLAX */}
      <section className="relative bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white min-h-[760px] lg:min-h-[820px] pt-24 lg:pt-28 pb-10 sm:pb-12 flex flex-col justify-between overflow-hidden">
        <motion.div
          style={{ y: heroParallax }}
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <HeroBackdropReel activeIndex={heroReelIndex} isPlaying={heroReelPlaying} />
        </motion.div>

        {/* Subtle Swiss Architectural Vertical Grid Lines */}
        <div
          className="hidden lg:grid absolute inset-0 max-w-[1440px] mx-auto px-12 pointer-events-none grid-cols-4 gap-6 opacity-[0.07]"
          aria-hidden="true"
        >
          <div className="border-l border-white h-full" />
          <div className="border-l border-white h-full" />
          <div className="border-l border-white h-full" />
          <div className="border-l border-r border-white h-full" />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 lg:pt-14 pb-8 sm:pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <Eyebrow dark>US INTERNATIONAL TAX &amp; FIDUCIARY PRACTICE</Eyebrow>
              </motion.div>

              <h1 className="mt-5 sm:mt-6 font-serif font-semibold text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] lg:leading-[1.04] tracking-[-0.025em] text-white [text-wrap:balance]">
                <MaskReveal immediate delay={0.08}>
                  <span>US Tax Specialists</span>
                </MaskReveal>
                <MaskReveal immediate delay={0.18}>
                  <span>
                    for Americans <span className="italic font-medium text-[#E5B24C]">Abroad</span>
                  </span>
                </MaskReveal>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 sm:mt-6 text-base sm:text-lg leading-relaxed text-white/80 max-w-xl"
              >
                US Tax Expats advises US citizens, Green Card holders, founders, and cross-border families on annual federal compliance, Streamlined offshore amnesty, Foreign Corporations (Form 5471), and treaty wealth structuring.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-5"
              >
                <KineticButton variant="gold" onClick={() => navigate('/contact')}>
                  Book a Consultation
                </KineticButton>
                <KineticButton variant="outline-dark" onClick={() => navigate('/services')}>
                  Explore Services
                </KineticButton>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <HeroShowcaseReel
                activeIndex={heroReelIndex}
                onSelectIndex={setHeroReelIndex}
                isPlaying={heroReelPlaying}
                onTogglePlay={toggleHeroReelPlay}
              />
            </motion.div>
          </div>
        </div>

        {/* Full-Width Trust Row */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-6 sm:pt-8">
          <HairlineDraw dark />
          <div className="grid grid-cols-2 lg:grid-cols-4 pt-6 sm:pt-8 gap-6 lg:gap-8">
            <div>
              <div className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                <AnimatedCounter end={14200} suffix="+" />
              </div>
              <p className="mt-1 text-[11px] sm:text-xs uppercase tracking-[0.12em] text-white/70">
                Expat &amp; CFC Returns Filed
              </p>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                <AnimatedCounter end={68} />
              </div>
              <p className="mt-1 text-[11px] sm:text-xs uppercase tracking-[0.12em] text-white/70">
                Jurisdictions Served Worldwide
              </p>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#E5B24C]">
                <AnimatedCounter end={100} suffix="%" />
              </div>
              <p className="mt-1 text-[11px] sm:text-xs uppercase tracking-[0.12em] text-white/70">
                CPA &amp; Enrolled Agent Dual-Review
              </p>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                4.9 / 5.0
              </div>
              <p className="mt-1 text-[11px] sm:text-xs uppercase tracking-[0.12em] text-white/70">
                Verified Client Retention Rating
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* KINETIC JURISDICTION MARQUEE STRIP */}
      <div className="bg-[#194471] border-y border-white/15 py-4 overflow-hidden marquee-wrapper">
        <div className="animate-marquee flex items-center">
          {[...COUNTRIES, ...COUNTRIES].map((country, idx) => (
            <a
              key={`${country.slug}-${idx}`}
              href={`/countries/${country.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/countries/${country.slug}`);
              }}
              className="inline-flex items-center gap-3 px-7 text-xs font-mono text-white/80 hover:text-[#E5B24C] transition-colors whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 bg-[#E5B24C] inline-block" aria-hidden="true" />
              <span className="font-semibold tracking-wider uppercase">{country.name}</span>
              <span className="text-white/50">{country.currency}</span>
            </a>
          ))}
        </div>
      </div>

      {/* 2. 6 DIVISION CARDS (COOL PEARL-BLUE SURFACE + CRISP WHITE SPLIT CARDS) */}
      <section className="bg-[#F2F6FB] py-16 sm:py-20 lg:py-24 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-8 pb-8 sm:pb-10">
            <div>
              <Eyebrow>WHO WE SERVE</Eyebrow>
              <MaskReveal className="mt-3">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102A45] tracking-tight">
                  Six Specialized Client Divisions
                </h2>
              </MaskReveal>
            </div>
            <ArrowLink to="/divisions">View All Divisions</ArrowLink>
          </div>
          <HairlineDraw />

          <div className="mt-10 sm:mt-12 space-y-6 sm:space-y-7">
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
                    className="group relative bg-white border border-[#102A45]/14 rounded-[4px] grid grid-cols-1 lg:grid-cols-12 items-stretch transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#1B5CA3] hover:shadow-[0_22px_48px_-20px_rgba(27,92,163,0.22)] cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F6FB]"
                  >
                    {/* Animated Top Sapphire-to-Gold Accent Sweep on Hover */}
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1B5CA3] via-[#246DC0] to-[#D99E32] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left z-20"
                    />

                    {/* Left Side: Smooth Curtain-Reveal Division Photography */}
                    <div className="lg:col-span-5 relative overflow-hidden bg-[#133860] min-h-[220px] sm:min-h-[260px] lg:min-h-[300px]">
                      <motion.div
                        initial={{ scale: 1.09, opacity: 0.8 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full"
                      >
                        <EditorialImage
                          src={media.src}
                          alt={div.title}
                          aspectClass="h-full min-h-[220px] sm:min-h-[260px] lg:min-h-[300px]"
                          className="w-full h-full"
                          imgClassName={`${media.objectPos} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]`}
                        />
                      </motion.div>
                      {/* Lower photo scrim preserved for caption legibility */}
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

                    {/* Right Side: Division Copy, Situations & CTA */}
                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#102A45]/60 pb-4 border-b border-[#102A45]/10">
                          <span className="tabular-nums text-[#1B5CA3] font-semibold">
                            DIVISION {div.index}
                          </span>
                          <span className="text-[#102A45]/60">
                            {div.serviceSlugs.length} Advisory Services
                          </span>
                        </div>

                        <h3 className="mt-5 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45] group-hover:text-[#1B5CA3] transition-colors duration-300">
                          {div.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#102A45]/75 max-w-2xl">
                          {div.shortDesc}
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
                      </div>

                      <div className="mt-6 sm:mt-7 pt-4 border-t border-[#102A45]/10 flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#102A45] group-hover:text-[#1B5CA3] transition-colors">
                          <ChevronRight className="w-4 h-4 text-[#1B5CA3] transition-transform duration-200 group-hover:translate-x-1" />
                          <span>Explore division</span>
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
        </div>
      </section>

      {/* 3. STICKY SPLIT SHOWCASE + 7 NUMBERED SERVICE GROUPS ACCORDIONS (AUTHORITATIVE NAVY BLUE BAND) */}
      <section className="bg-gradient-to-br from-[#133860] to-[#1A4878] text-white py-16 sm:py-20 lg:py-24 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-8 pb-8 sm:pb-10">
            <div>
              <Eyebrow dark>WHAT WE OFFER</Eyebrow>
              <MaskReveal className="mt-3">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                  Seven Integrated Expat Tax Practice Groups
                </h2>
              </MaskReveal>
            </div>
            <ArrowLink to="/services" dark>
              Explore All 23 Services
            </ArrowLink>
          </div>
          <HairlineDraw dark />

          <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Sticky Left Preview Panel */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="border border-white/15 bg-[#0F2C4C]/85 rounded-[4px] p-5 sm:p-6 shadow-xl">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/15 text-xs font-mono">
                  <span className="text-[#E5B24C] font-semibold tabular-nums">
                    PRACTICE {activeGroup.index} / 07
                  </span>
                  <span className="text-white/65 uppercase tracking-wider truncate max-w-[55%]">
                    {activeGroup.eyebrow}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeGroup.index}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {activeGroup.imageKey === 'business' ? (
                      <EditorialImage
                        src={IMAGES.business}
                        alt={activeGroup.title}
                        className="rounded-[3px] border border-white/15"
                      />
                    ) : (
                      <ArchitecturalPlate
                        variant={activeGroup.imageKey}
                        index={activeGroup.index}
                        label={activeGroup.title}
                      />
                    )}
                    <h3 className="mt-5 font-serif text-xl sm:text-2xl font-semibold text-white">
                      {activeGroup.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/75">
                      {activeGroup.summary}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Interactive 7 Numbered Accordions */}
            <div className="lg:col-span-7 space-y-4">
              {SERVICE_GROUPS.map((group) => {
                const isOpen = activeGroupIndex === group.index;
                const groupServices = group.serviceSlugs
                  .map((s) => SERVICES.find((svc) => svc.slug === s))
                  .filter((x): x is NonNullable<typeof x> => Boolean(x));

                return (
                  <div
                    key={group.index}
                    onMouseEnter={() => setActiveGroupIndex(group.index)}
                    className={`border transition-all duration-250 rounded-[4px] ${
                      isOpen
                        ? 'border-[#E5B24C] bg-[#0F2C4C] shadow-lg'
                        : 'border-white/15 bg-[#194471]/60 hover:bg-[#194471] hover:border-[#E5B24C]/55'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveGroupIndex(group.index)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 sm:gap-6 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C]"
                    >
                      <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                        <span className="font-mono text-lg sm:text-xl font-semibold text-[#E5B24C] tabular-nums w-7 sm:w-8 shrink-0">
                          {group.index}
                        </span>
                        <div className="min-w-0">
                          <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/65 truncate">
                            {group.eyebrow} · {groupServices.length} Services
                          </div>
                          <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-white group-hover:text-[#E5B24C] transition-colors">
                            {group.title}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`w-10 h-10 shrink-0 border flex items-center justify-center transition-all duration-200 rounded-[2px] ${
                          isOpen
                            ? 'bg-[#D99E32] border-[#D99E32] text-[#0F2C4C]'
                            : 'border-white/25 text-white group-hover:border-[#E5B24C] group-hover:text-[#E5B24C]'
                        }`}
                      >
                        <Plus
                          className={`w-4 h-4 transition-transform duration-250 ${
                            isOpen ? 'rotate-45' : 'rotate-0'
                          }`}
                        />
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {groupServices.map((svc) => (
                            <a
                              key={svc.slug}
                              href={`/services/${svc.slug}`}
                              onClick={(e) => {
                                e.preventDefault();
                                navigate(`/services/${svc.slug}`);
                              }}
                              className="group/item p-4 bg-[#133860]/90 border border-white/15 rounded-[3px] hover:border-[#E5B24C] hover:bg-[#194471] transition-all flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C]"
                            >
                              <div>
                                <h4 className="font-serif text-base font-medium text-white group-hover/item:text-[#E5B24C] transition-colors">
                                  {svc.title}
                                </h4>
                                <p className="mt-1 text-xs leading-relaxed text-white/70 line-clamp-2">
                                  {svc.shortDesc}
                                </p>
                              </div>
                              <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#E5B24C]">
                                <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover/item:translate-x-1" />
                                <span>View service brief</span>
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 16-COUNTRY GRID (SOFT SKY-BLUE BAND SO WHITE CARDS POP) */}
      <section className="bg-[#E2ECF6] py-16 sm:py-20 lg:py-24 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-8 pb-8 sm:pb-10">
            <div>
              <Eyebrow>GLOBAL JURISDICTIONS</Eyebrow>
              <MaskReveal className="mt-3">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102A45] tracking-tight">
                  Country-Specific US Tax Intelligence
                </h2>
              </MaskReveal>
            </div>
            <ArrowLink to="/countries">Compare All 16 Jurisdictions</ArrowLink>
          </div>
          <HairlineDraw />

          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COUNTRIES.map((country, idx) => (
              <Reveal key={country.slug} delay={(idx % 4) * 0.04}>
                <a
                  href={`/countries/${country.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/countries/${country.slug}`);
                  }}
                  className="group relative bg-white border border-[#102A45]/14 rounded-[4px] p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#1B5CA3] hover:shadow-md hover:shadow-[#1B5CA3]/[0.12] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#1B5CA3] to-[#D99E32] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <CountryFlagMark iso={country.iso} />
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-[#102A45] group-hover:text-[#1B5CA3] transition-colors">
                          {country.name}
                        </h3>
                        <span className="text-[11px] font-mono text-[#102A45]/55">
                          {country.currency} · {country.region}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#102A45]/40 group-hover:text-[#1B5CA3] group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#102A45]/10 text-xs text-[#102A45]/70 truncate">
                    {country.treatyStatus}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. KEY FORMS CHIP STRIP (COOL PEARL-BLUE SURFACE) */}
      <section className="bg-[#F2F6FB] py-14 sm:py-16 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-8 mb-8">
            <div>
              <Eyebrow>STATUTORY FORMS INDEX</Eyebrow>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
                Direct Guides to Essential IRS &amp; FinCEN Filings
              </h2>
            </div>
            <ArrowLink to="/forms">Browse All 30 Forms</ArrowLink>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {KEY_FORM_SLUGS.map((slug) => {
              const form = TAX_FORMS.find((f) => f.slug === slug);
              if (!form) return null;
              return (
                <a
                  key={slug}
                  href={`/forms/${slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/forms/${slug}`);
                  }}
                  className="group bg-white border border-[#102A45]/14 rounded-[3px] px-4 py-3.5 min-h-[56px] hover:-translate-y-0.5 hover:border-[#1B5CA3] hover:shadow-sm transition-all flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-xs font-semibold text-[#1B5CA3]">
                      {form.code}
                    </div>
                    <div className="text-xs text-[#102A45]/75 truncate mt-0.5">
                      {form.plainEnglishTitle}
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#102A45]/35 group-hover:text-[#1B5CA3] group-hover:translate-x-0.5 transition-all" />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. 4-STEP ENGAGEMENT WORKFLOW (SOFT SKY-BLUE WITH WHITE HORIZONTAL SPLIT PHOTO CARDS) */}
      <section className="bg-[#E2ECF6] text-[#102A45] py-16 sm:py-20 lg:py-24 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-8 pb-8 sm:pb-10">
            <div className="max-w-2xl">
              <Eyebrow>ENGAGEMENT WORKFLOW</Eyebrow>
              <MaskReveal className="mt-3">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102A45] tracking-tight">
                  Four Measured Steps From Intake to E-Filing
                </h2>
              </MaskReveal>
            </div>
            <ArrowLink to="/contact">Start Your Engagement</ArrowLink>
          </div>
          <HairlineDraw />

          <div className="mt-10 sm:mt-12 space-y-6 sm:space-y-7">
            {[
              {
                num: '01',
                eyebrow: 'DIAGNOSTIC & FIXED-FEE SCOPING',
                cadence: 'Within 24 Hours',
                title: 'Diagnostic & Fixed-Fee Scope',
                desc: 'We review prior returns, host-country residency, corporate stakes, and banking thresholds to confirm a transparent flat-fee scope before any engagement begins.',
                image: IMAGES.workflowScoping,
                imageAlt: 'Organized international tax scoping desk with folders and brass architectural instruments',
                objectPos: 'object-center',
                to: '/contact',
                ctaLabel: 'Request diagnostic scope',
                badge: 'Flat-Fee Guaranteed',
                deliverables: [
                  {
                    label: 'Residency & Treaty Audit',
                    text: 'Map US state ties, Bona Fide / Physical Presence timelines, and treaty article claims.',
                  },
                  {
                    label: 'Itemized Engagement Letter',
                    text: 'Upfront fixed fee covering Form 1040, FBAR, and every required foreign schedule.',
                  },
                ],
              },
              {
                num: '02',
                eyebrow: 'ENCRYPTED VAULT ONBOARDING',
                cadence: 'Days 1–5',
                title: 'Encrypted Portal Intake',
                desc: 'Upload W-2s, foreign payslips, bank max-balance logs, and local tax statements inside our SOC 2 Type II encrypted client vault—never over unsecured email.',
                image: IMAGES.workflowPortal,
                imageAlt: 'Encrypted wealth workstation inside sunlit architectural advisory office',
                objectPos: 'object-center',
                to: '/portal',
                ctaLabel: 'Preview client portal',
                badge: 'AES-256 Encrypted Vault',
                deliverables: [
                  {
                    label: 'Tailored Tax Organizer',
                    text: 'Dynamic intake checklist built specifically for your host country and foreign accounts.',
                  },
                  {
                    label: 'Dedicated Advisor Channel',
                    text: 'Direct secure messaging with your assigned US CPA or Enrolled Agent team.',
                  },
                ],
              },
              {
                num: '03',
                eyebrow: 'PREPARATION & TREATY MODELING',
                cadence: 'Days 5–12',
                title: 'Dual-CPA Preparation',
                desc: 'Your assigned international CPA models FEIE vs. Foreign Tax Credits, harmonizes host-country dates, and completes secondary senior partner sign-off.',
                image: IMAGES.compliance,
                imageAlt: 'International CPA performing dual-partner treaty review',
                objectPos: 'object-center',
                to: '/services',
                ctaLabel: 'Explore service standards',
                badge: 'Dual-Partner Sign-Off',
                deliverables: [
                  {
                    label: 'FEIE & FTC Optimization',
                    text: 'Side-by-side Form 2555 vs. Form 1116 tax projection with carryover credit tracking.',
                  },
                  {
                    label: 'Entity & Pension Reconciliation',
                    text: 'Clean Form 5471, PFIC 8621, and treaty pension election review by senior partners.',
                  },
                ],
              },
              {
                num: '04',
                eyebrow: 'REVIEW, E-FILE & CONTINUITY',
                cadence: 'Days 12–15',
                title: 'Walkthrough & E-Filing',
                desc: 'Review your complete return line-by-line via video walkthrough before encrypted Form 8879 sign-off, IRS/FinCEN transmission, and year-round advisory support.',
                image: IMAGES.about,
                imageAlt: 'US Tax Expats senior advisory partners during private client walkthrough',
                objectPos: 'object-center',
                to: '/contact',
                ctaLabel: 'Book a consultation',
                badge: 'Year-Round Support',
                deliverables: [
                  {
                    label: 'Live Partner Walkthrough',
                    text: 'Plain-English line-by-line review answering every question before IRS transmission.',
                  },
                  {
                    label: 'IRS & FinCEN Confirmations',
                    text: 'Stamped acceptance receipts, quarterly estimate alerts, and mid-year tax check-ins.',
                  },
                ],
              },
            ].map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.06}>
                <motion.div
                  onClick={() => navigate(step.to)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Step ${step.num}: ${step.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(step.to);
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

                  {/* Left Side: Smooth Curtain-Reveal Photography */}
                  <div className="lg:col-span-5 relative overflow-hidden bg-[#133860] min-h-[220px] sm:min-h-[260px] lg:min-h-[300px]">
                    <motion.div
                      initial={{ scale: 1.09, opacity: 0.8 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full"
                    >
                      <EditorialImage
                        src={step.image}
                        alt={step.imageAlt}
                        aspectClass="h-full min-h-[220px] sm:min-h-[260px] lg:min-h-[300px]"
                        className="w-full h-full"
                        imgClassName={`${step.objectPos} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]`}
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
                        STEP {step.num}
                      </span>
                      <span aria-hidden="true" className="text-white/40">
                        ·
                      </span>
                      <span className="text-white/95 tracking-[0.14em] uppercase truncate">
                        {step.eyebrow}
                      </span>
                    </div>
                  </div>

                  {/* Right Side: Step Details, Deliverables & CTA */}
                  <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#102A45]/60 pb-4 border-b border-[#102A45]/10">
                        <span className="tabular-nums text-[#1B5CA3] font-semibold">
                          STAGE {step.num} / 04
                        </span>
                        <span>{step.cadence}</span>
                      </div>

                      <h3 className="mt-5 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45] group-hover:text-[#1B5CA3] transition-colors duration-300">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#102A45]/75 max-w-2xl">
                        {step.desc}
                      </p>

                      <div className="mt-6 pt-5 border-t border-[#102A45]/10 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                        {step.deliverables.map((item) => (
                          <div
                            key={item.label}
                            className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                          >
                            <div className="text-xs font-semibold text-[#102A45] group-hover:text-[#1B5CA3] transition-colors">
                              {item.label}
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#102A45]/65">
                              {item.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 sm:mt-7 pt-4 border-t border-[#102A45]/10 flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#102A45] group-hover:text-[#1B5CA3] transition-colors">
                        <ChevronRight className="w-4 h-4 text-[#1B5CA3] transition-transform duration-200 group-hover:translate-x-1" />
                        <span>{step.ctaLabel}</span>
                      </span>
                      <span className="text-xs font-mono text-[#A67418] font-medium">
                        {step.badge}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ANIMATED TESTIMONIALS CAROUSEL (COOL PEARL-BLUE SECTION) */}
      <section className="bg-[#F2F6FB] py-16 sm:py-20 lg:py-24 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-8 pb-8 sm:pb-10">
            <div>
              <Eyebrow>CLIENT OUTCOMES</Eyebrow>
              <MaskReveal className="mt-3">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102A45] tracking-tight">
                  Verified Cross-Border Results
                </h2>
              </MaskReveal>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#102A45]/60 mr-2 tabular-nums">
                0{activeTestimonial + 1} / 0{TESTIMONIALS.length}
              </span>
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setActiveTestimonial(
                    (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
                className="w-11 h-11 border border-[#102A45]/18 bg-white rounded-[3px] flex items-center justify-center hover:border-[#1B5CA3] hover:text-[#1B5CA3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length)
                }
                className="w-11 h-11 border border-[#102A45]/18 bg-white rounded-[3px] flex items-center justify-center hover:border-[#1B5CA3] hover:text-[#1B5CA3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <HairlineDraw />

          <div
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
            className="mt-10 sm:mt-12 bg-white border border-[#102A45]/14 border-t-[3px] border-t-[#1B5CA3] rounded-[4px] p-6 sm:p-8 lg:p-12 overflow-hidden shadow-xs"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={TESTIMONIALS[activeTestimonial].id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className="lg:col-span-8 lg:pr-6 pb-6 lg:pb-0 border-b lg:border-b-0 lg:border-r border-[#102A45]/10">
                  <div className="text-xs font-semibold text-[#1B5CA3] uppercase tracking-wider mb-3 sm:mb-4">
                    {TESTIMONIALS[activeTestimonial].division}
                  </div>
                  <blockquote className="font-serif text-xl sm:text-2xl leading-relaxed text-[#102A45]">
                    &ldquo;{TESTIMONIALS[activeTestimonial].quote}&rdquo;
                  </blockquote>
                </div>

                <div className="lg:col-span-4 space-y-5">
                  <div>
                    <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A67418]">
                      VERIFIED OUTCOME
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-[#102A45]">
                      {TESTIMONIALS[activeTestimonial].outcome}
                    </p>
                  </div>
                  <div className="pt-5 border-t border-[#102A45]/10">
                    <div className="font-serif text-lg font-semibold text-[#102A45]">
                      {TESTIMONIALS[activeTestimonial].name}
                    </div>
                    <div className="text-xs text-[#102A45]/70 mt-0.5">
                      {TESTIMONIALS[activeTestimonial].role}
                    </div>
                    <div className="text-xs font-mono text-[#102A45]/55 mt-1">
                      {TESTIMONIALS[activeTestimonial].location}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION (SOFT SKY-BLUE BAND) */}
      <section className="bg-[#E2ECF6] py-16 sm:py-20 lg:py-24 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>COMMON QUESTIONS</Eyebrow>
            <MaskReveal className="mt-3">
              <h2 className="font-serif text-3xl font-semibold text-[#102A45] leading-tight">
                Clarity on Worldwide Filing Rules
              </h2>
            </MaskReveal>
            <p className="mt-4 text-sm leading-relaxed text-[#102A45]/75">
              Straightforward answers from our Enrolled Agents and CPAs. Explore the complete searchable knowledge base for entity, treaty, and pension specifics.
            </p>
            <div className="mt-6 sm:mt-8">
              <ArrowLink to="/faqs">Search All Expat FAQs</ArrowLink>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white border border-[#102A45]/14 rounded-[4px] px-5 sm:px-8 py-2 shadow-xs">
            {HOME_FAQS.map((item) => (
              <AccordionRow
                key={item.id}
                question={item.question}
                answer={item.answer}
                isOpen={openFaqId === item.id}
                onToggle={() =>
                  setOpenFaqId((prev) => (prev === item.id ? '' : item.id))
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* 9. 4 LATEST ARTICLES + DEADLINES CALENDAR CALLOUT */}
      <section className="bg-[#F2F6FB] py-16 sm:py-20 lg:py-24 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-8 pb-8 sm:pb-10">
            <div>
              <Eyebrow>TECHNICAL BRIEFINGS</Eyebrow>
              <MaskReveal className="mt-3">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102A45] tracking-tight">
                  Latest Expat Tax Intelligence
                </h2>
              </MaskReveal>
            </div>
            <ArrowLink to="/resources">All Articles &amp; Guides</ArrowLink>
          </div>
          <HairlineDraw />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {ARTICLES.slice(0, 4).map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.05}>
                <article
                  onClick={() => navigate(`/resources?article=${article.slug}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/resources?article=${article.slug}`);
                    }
                  }}
                  className="group h-full bg-white border border-[#102A45]/14 rounded-[4px] p-6 flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#1B5CA3] hover:shadow-md hover:shadow-[#1B5CA3]/[0.1] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#102A45]/55">
                      <span className="font-semibold text-[#1B5CA3]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-[#102A45] leading-snug group-hover:text-[#1B5CA3] transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-[#102A45]/70">
                      {article.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#102A45]/10 flex items-center justify-between text-xs text-[#102A45]/60">
                    <span>{article.publishedDate}</span>
                    <ChevronRight className="w-4 h-4 text-[#1B5CA3] group-hover:translate-x-1 transition-transform" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Deadlines Calendar Callout — Federal Taxation Blue Contrast Band */}
          <Reveal delay={0.1}>
            <div className="mt-10 sm:mt-12 bg-gradient-to-r from-[#133860] to-[#1B5187] text-white rounded-[4px] p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8 border border-[#102A45]/20 shadow-lg">
              <div className="flex items-start gap-4 sm:gap-6">
                <div className="w-12 h-12 shrink-0 border border-[#E5B24C]/40 bg-[#0F2C4C] flex items-center justify-center rounded-[3px]">
                  <Calendar className="w-5 h-5 text-[#E5B24C]" />
                </div>
                <div>
                  <Eyebrow dark>2026–2027 STATUTORY DATES</Eyebrow>
                  <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-white">
                    Expat Tax Deadlines &amp; Local Country Calendar
                  </h3>
                  <p className="mt-1.5 text-sm text-white/80 max-w-2xl">
                    Track IRS federal cutoffs (April 15, June 15, October 15, FBAR) alongside UK HMRC, German, Australian, Spanish Modelo 720, and Canadian filing dates.
                  </p>
                </div>
              </div>
              <KineticButton variant="gold" onClick={() => navigate('/deadlines')} className="shrink-0 self-start lg:self-auto">
                Open Deadlines Calendar
              </KineticButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. CONTACT SECTION WITH ANIMATED INDIVIDUAL / BUSINESS TABS (SOFT SKY-BLUE + CRISP WHITE CARD) */}
      <section className="bg-[#E2ECF6] text-[#102A45] py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <Eyebrow>PRIVATE CLIENT INTAKE</Eyebrow>
            <MaskReveal className="mt-4">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102A45] leading-tight [text-wrap:balance]">
                Speak Directly With a Cross-Border Tax Advisor
              </h2>
            </MaskReveal>
            <p className="mt-5 text-sm leading-relaxed text-[#102A45]/75">
              Every engagement begins with a confidential review of your residency timeline, foreign accounts, corporate holdings, and treaty position—with transparent flat-fee scoping before any work begins.
            </p>

            <div className="mt-8 sm:mt-10 pt-8 border-t border-[#102A45]/12 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#1B5CA3] shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium text-[#102A45]">Circular 230 Privilege &amp; Security</div>
                  <div className="text-xs text-[#102A45]/70 mt-0.5">
                    Protected by US CPA &amp; IRS Enrolled Agent statutory practice standards.
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <ArrowLink to="/contact">
                  Or schedule a live 30-minute video slot
                </ArrowLink>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#102A45]/10">
              <div className="inline-flex bg-[#F2F6FB] p-1 rounded-[3px] border border-[#102A45]/12 relative self-start">
                {(['individual', 'business'] as const).map((tabKey) => {
                  const active = contactTab === tabKey;
                  return (
                    <button
                      key={tabKey}
                      type="button"
                      onClick={() => {
                        setContactTab(tabKey);
                        setFormSubmitted(false);
                      }}
                      className={`relative px-4 sm:px-5 py-2.5 min-h-[40px] text-xs font-semibold rounded-[2px] transition-colors cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3] ${
                        active ? 'text-white' : 'text-[#102A45]/75 hover:text-[#102A45]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="home-contact-tab-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 bg-[#1B5CA3] rounded-[2px] -z-10"
                        />
                      )}
                      {tabKey === 'individual' ? 'Individual & Family' : 'Business & Entities'}
                    </button>
                  );
                })}
              </div>
              <span className="text-xs font-mono text-[#1B5CA3] font-semibold">RESPONSE WITHIN 1 BUSINESS DAY</span>
            </div>

            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-10 sm:py-12 text-center space-y-4"
              >
                <CheckCircle2 className="w-10 h-10 text-[#1B5CA3] mx-auto" />
                <h3 className="font-serif text-2xl text-[#102A45]">
                  Inquiry Received — {contactTab === 'individual' ? 'Private Client Desk' : 'Corporate Advisory Desk'}
                </h3>
                <p className="text-sm text-[#102A45]/75 max-w-md mx-auto">
                  Thank you, {formState.fullName}. A senior CPA covering {formState.country} will review your request and send scheduling options to {formState.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormState({ fullName: '', email: '', country: '', entityName: '', message: '' });
                  }}
                  className="mt-4 px-5 py-2.5 min-h-[44px] border border-[#102A45]/20 text-xs font-medium text-[#102A45] rounded-[3px] hover:border-[#1B5CA3] hover:text-[#1B5CA3] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="home-full-name" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="home-full-name"
                      type="text"
                      value={formState.fullName}
                      onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] placeholder:text-[#102A45]/40 focus:outline-none focus:border-[#1B5CA3] transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-email" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="home-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] placeholder:text-[#102A45]/40 focus:outline-none focus:border-[#1B5CA3] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="home-country" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                      Country of Residence *
                    </label>
                    <input
                      id="home-country"
                      type="text"
                      value={formState.country}
                      onChange={(e) => setFormState({ ...formState, country: e.target.value })}
                      placeholder="e.g. United Kingdom, Germany, UAE"
                      className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] placeholder:text-[#102A45]/40 focus:outline-none focus:border-[#1B5CA3] transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-entity" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                      {contactTab === 'individual' ? 'Filing Priority' : 'Entity Type & Jurisdiction'}
                    </label>
                    <input
                      id="home-entity"
                      type="text"
                      value={formState.entityName}
                      onChange={(e) => setFormState({ ...formState, entityName: e.target.value })}
                      placeholder={
                        contactTab === 'individual'
                          ? 'Annual 1040, Streamlined Amnesty, 8854...'
                          : 'e.g. UK Ltd (5471), German GmbH, GILTI'
                      }
                      className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] placeholder:text-[#102A45]/40 focus:outline-none focus:border-[#1B5CA3] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="home-message" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                    Brief Summary of Situation
                  </label>
                  <textarea
                    id="home-message"
                    rows={3}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Share tax years needed, foreign pensions/investments, or business structure..."
                    className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] placeholder:text-[#102A45]/40 focus:outline-none focus:border-[#1B5CA3] transition-colors"
                  />
                </div>

                {formError && (
                  <p className="text-xs text-[#B91C1C] font-medium" role="alert">
                    {formError}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-[#102A45]/60">
                    Strict confidentiality · No obligation scoping
                  </span>
                  <KineticButton type="submit" variant="gold">
                    {contactTab === 'individual'
                      ? 'Request Individual Assessment'
                      : 'Request Corporate Scoping'}
                  </KineticButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
