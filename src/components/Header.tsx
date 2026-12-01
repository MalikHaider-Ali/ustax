import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll } from 'motion/react';
import { useRouter } from './RouterContext';
import { SERVICE_GROUPS, SERVICES } from '../data/services';
import { FORM_GROUPS, TAX_FORMS } from '../data/forms';

type MegaKey = 'services' | 'forms' | null;

const FORM_SHORT_LABELS: Record<string, string> = {
  '1040': 'Form 1040 · Individual Return',
  'schedule-b': 'Sch B · Interest & Accounts',
  'schedule-c-se': 'Sch C / SE · Self-Employment',
  'schedule-e': 'Sch E · Foreign Rentals',
  '1040-x': 'Form 1040-X · Amended Return',
  '1040-nr': 'Form 1040-NR · Nonresident',
  '1040-es': 'Form 1040-ES · Estimated Tax',
  '4868': 'Form 4868 · Auto Extension',
  '2350': 'Form 2350 · Presence Extension',
  '2555': 'Form 2555 · FEIE Exclusion',
  '1116': 'Form 1116 · Foreign Tax Credit',
  '8833': 'Form 8833 · Treaty Disclosure',
  'schedule-8812': 'Sch 8812 · Child Tax Credit',
  '8960': 'Form 8960 · 3.8% NIIT Surtax',
  '8606': 'Form 8606 · IRA Basis',
  'fbar-fincen-114': 'FBAR / FinCEN 114 · Foreign Banks',
  '8938': 'Form 8938 · FATCA Assets',
  '8621': 'Form 8621 · PFIC Funds',
  '5471': 'Form 5471 · Foreign Corporations',
  '8865': 'Form 8865 · Foreign Partnerships',
  '8858': 'Form 8858 · Foreign Branches',
  '8992': 'Form 8992 · GILTI Calculation',
  '926': 'Form 926 · Property Transfers',
  '3520': 'Form 3520 · Foreign Trusts & Gifts',
  '3520-a': 'Form 3520-A · Trust Annual',
  '709': 'Form 709 · Federal Gift Tax',
  '706': 'Form 706 · Estate Tax Return',
  '14653': 'Form 14653 · Streamlined SFOP',
  '14654': 'Form 14654 · Streamlined SDOP',
  '8854': 'Form 8854 · Expatriation Statement',
};

export function Header() {
  const { path, navigate } = useRouter();
  const { scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [openMega, setOpenMega] = useState<MegaKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasMobileOpenRef = useRef(false);
  const shouldRestoreFocusRef = useRef(true);

  const isHome = path === '/';
  const isSolid = !isHome || scrolled || openMega !== null;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMega(null);
    shouldRestoreFocusRef.current = false;
    setMobileOpen(false);
  }, [path]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        shouldRestoreFocusRef.current = false;
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMega(null);
        shouldRestoreFocusRef.current = true;
        setMobileOpen(false);
      }
      if (e.key === 'Tab' && mobileOpen && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      wasMobileOpenRef.current = true;
      shouldRestoreFocusRef.current = true;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      const prevBodyOverflow = document.body.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      const timer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 40);

      return () => {
        window.clearTimeout(timer);
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
      };
    } else if (wasMobileOpenRef.current) {
      wasMobileOpenRef.current = false;
      if (shouldRestoreFocusRef.current) {
        menuButtonRef.current?.focus();
      }
    }
  }, [mobileOpen]);

  const openMenu = (key: MegaKey) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenMega(key);
  };

  const scheduleClose = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMega(null);
    }, 160);
  };

  const handleLink = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    setOpenMega(null);
    shouldRestoreFocusRef.current = false;
    setMobileOpen(false);
    navigate(to);
  };

  const mobileDrawerContent = (
    <AnimatePresence>
      {mobileOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 bg-[#0F2C4C]/45 backdrop-blur-xs z-[60]"
            aria-hidden="true"
          />
          <motion.div
            ref={drawerRef}
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden fixed top-0 right-0 bottom-0 h-[100dvh] w-80 max-w-[85vw] bg-[#F2F6FB] border-l border-[#102A45]/15 p-6 sm:p-8 z-[70] flex flex-col justify-between overflow-y-auto overscroll-contain shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#102A45]/12">
                <span className="font-serif text-lg font-semibold text-[#102A45]">US Tax Expats</span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#102A45]/75 hover:text-[#1B5CA3] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3] rounded-[3px]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav aria-label="Mobile Navigation Links" className="mt-5 flex flex-col gap-1 text-base text-[#102A45]/85">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Divisions', to: '/divisions' },
                  { label: 'Services', to: '/services' },
                  { label: 'Forms', to: '/forms' },
                  { label: 'Countries', to: '/countries' },
                  { label: 'About Us', to: '/about' },
                  { label: 'Resources', to: '/resources' },
                  { label: 'Pricing', to: '/pricing' },
                  { label: 'FAQs', to: '/faqs' },
                  { label: 'Deadlines Calendar', to: '/deadlines' },
                  { label: 'Client Portal', to: '/portal' },
                ].map((item) => {
                  const isActive =
                    item.to === '/' ? path === '/' : path.startsWith(item.to);
                  return (
                    <a
                      key={item.to}
                      href={item.to}
                      onClick={(e) => handleLink(e, item.to)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`min-h-[44px] flex items-center justify-between px-2.5 rounded-[3px] transition-colors border-b border-[#102A45]/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3] ${
                        isActive
                          ? 'text-[#1B5CA3] font-semibold bg-[#E2ECF6]'
                          : 'hover:text-[#1B5CA3] hover:bg-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight
                        className={`w-4 h-4 ${
                          isActive ? 'text-[#1B5CA3]' : 'text-[#102A45]/35'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </nav>
            </div>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, '/contact')}
              className="mt-6 w-full min-h-[44px] shrink-0 flex items-center justify-center py-3 bg-[#1B5CA3] text-white text-center text-sm font-semibold rounded-[3px] hover:bg-[#246DC0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99E32]"
            >
              › Book a Consultation
            </a>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={scheduleClose}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isSolid
            ? 'bg-white/96 backdrop-blur-md border-b border-[#102A45]/12 shadow-[0_6px_24px_-18px_rgba(16,42,69,0.25)]'
            : 'bg-[#F2F6FB]/90 backdrop-blur-md border-b border-[#102A45]/10'
        }`}
      >
      {/* Top scroll progress hairline */}
      <motion.div
        style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
        className="h-[2.5px] w-full bg-gradient-to-r from-[#1B5CA3] via-[#246DC0] to-[#D99E32] absolute top-0 left-0 right-0 z-50"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Zone */}
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#0F2C4C] whitespace-nowrap shrink-0 hover:text-[#1B5CA3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3] rounded-[2px]"
        >
          US Tax Expats
        </a>

        {/* Navigation Zone */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#102A45]/82"
        >
          <a
            href="/divisions"
            onClick={(e) => handleLink(e, '/divisions')}
            className={`relative whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#1B5CA3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3] rounded-[2px] ${
              path.startsWith('/divisions') ? 'text-[#1B5CA3] font-semibold' : ''
            }`}
          >
            <span>Divisions</span>
            {path.startsWith('/divisions') && (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#1B5CA3]"
              />
            )}
          </a>

          <div
            className="relative"
            onMouseEnter={() => openMenu('services')}
          >
            <button
              type="button"
              onClick={() => navigate('/services')}
              aria-expanded={openMega === 'services'}
              className={`relative inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#1B5CA3] cursor-pointer ${
                path.startsWith('/services') || openMega === 'services' ? 'text-[#1B5CA3] font-semibold' : ''
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMega === 'services' ? 'rotate-180 text-[#1B5CA3]' : ''
                }`}
                aria-hidden="true"
              />
              {path.startsWith('/services') && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#1B5CA3]"
                />
              )}
            </button>
          </div>

          <div
            className="relative"
            onMouseEnter={() => openMenu('forms')}
          >
            <button
              type="button"
              onClick={() => navigate('/forms')}
              aria-expanded={openMega === 'forms'}
              className={`relative inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#1B5CA3] cursor-pointer ${
                path.startsWith('/forms') || openMega === 'forms' ? 'text-[#1B5CA3] font-semibold' : ''
              }`}
            >
              <span>Forms</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMega === 'forms' ? 'rotate-180 text-[#1B5CA3]' : ''
                }`}
                aria-hidden="true"
              />
              {path.startsWith('/forms') && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#1B5CA3]"
                />
              )}
            </button>
          </div>

          <a
            href="/countries"
            onClick={(e) => handleLink(e, '/countries')}
            onMouseEnter={() => setOpenMega(null)}
            className={`relative whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#1B5CA3] ${
              path.startsWith('/countries') ? 'text-[#1B5CA3] font-semibold' : ''
            }`}
          >
            <span>Countries</span>
            {path.startsWith('/countries') && (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#1B5CA3]"
              />
            )}
          </a>

          <a
            href="/about"
            onClick={(e) => handleLink(e, '/about')}
            onMouseEnter={() => setOpenMega(null)}
            className={`relative whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#1B5CA3] ${
              path === '/about' ? 'text-[#1B5CA3] font-semibold' : ''
            }`}
          >
            <span>About Us</span>
            {path === '/about' && (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#1B5CA3]"
              />
            )}
          </a>

          <a
            href="/resources"
            onClick={(e) => handleLink(e, '/resources')}
            onMouseEnter={() => setOpenMega(null)}
            className={`relative whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#1B5CA3] ${
              path === '/resources' ? 'text-[#1B5CA3] font-semibold' : ''
            }`}
          >
            <span>Resources</span>
            {path === '/resources' && (
              <motion.span
                layoutId="nav-active-underline"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#1B5CA3]"
              />
            )}
          </a>
        </nav>

        {/* Action Zone */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleLink(e, '/contact')}
            className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B5CA3] text-white text-xs font-semibold tracking-wide rounded-[3px] hover:bg-[#246DC0] transition-colors whitespace-nowrap shrink-0 group shadow-xs"
          >
            <ChevronRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
            <span className="relative overflow-hidden inline-block leading-tight">
              <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                Book a Consultation
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
              >
                Book a Consultation
              </span>
            </span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2 text-[#102A45] bg-white border border-[#102A45]/20 rounded-[3px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Services & Forms Mega-Dropdown */}
      <AnimatePresence>
        {openMega && (
          <motion.div
            key={openMega}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => openMenu(openMega)}
            onMouseLeave={scheduleClose}
            className="hidden lg:block bg-[#F2F6FB] border-t border-[#102A45]/10 border-b border-[#102A45]/15 shadow-xl max-h-[calc(100vh-5rem)] overflow-y-auto"
          >
            <div className="max-w-[1440px] mx-auto px-12 py-8">
              {openMega === 'services' && (
                <div>
                  <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#102A45]/12">
                    <div>
                      <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#1B5CA3]">
                        PRACTICE GROUPS
                      </span>
                      <p className="text-sm text-[#102A45]/72 mt-1">
                        Cross-border federal, corporate, treaty, and offshore amnesty advisory.
                      </p>
                    </div>
                    <a
                      href="/services"
                      onClick={(e) => handleLink(e, '/services')}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B5CA3] hover:text-[#102A45] transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                      <span>View All Services Index</span>
                    </a>
                  </div>
                  <div className="grid grid-cols-4 gap-x-8 gap-y-6">
                    {SERVICE_GROUPS.map((group) => (
                      <div key={group.index}>
                        <div className="flex items-center gap-2 mb-2.5 pb-2 border-b border-[#102A45]/12">
                          <span className="font-mono text-xs font-semibold text-[#1B5CA3] tabular-nums">
                            {group.index}
                          </span>
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#102A45]">
                            {group.title}
                          </span>
                        </div>
                        <ul className="space-y-1.5">
                          {group.serviceSlugs.map((slug) => {
                            const svc = SERVICES.find((s) => s.slug === slug);
                            if (!svc) return null;
                            return (
                              <li key={slug}>
                                <a
                                  href={`/services/${slug}`}
                                  onClick={(e) => handleLink(e, `/services/${slug}`)}
                                  className="text-[13px] text-[#102A45]/78 hover:text-[#1B5CA3] hover:translate-x-1 transition-all block py-0.5"
                                >
                                  {svc.title}
                                </a>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {openMega === 'forms' && (
                <div>
                  <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#102A45]/12">
                    <div>
                      <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#1B5CA3]">
                        IRS &amp; FINCEN FORMS DIRECTORY
                      </span>
                      <p className="text-sm text-[#102A45]/72 mt-1">
                        Statutory deadlines, filing thresholds, penalty schedules, and related advisory services.
                      </p>
                    </div>
                    <a
                      href="/forms"
                      onClick={(e) => handleLink(e, '/forms')}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B5CA3] hover:text-[#102A45] transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                      <span>View All 30 Forms</span>
                    </a>
                  </div>
                  <div className="grid grid-cols-4 gap-x-8 gap-y-6">
                    {FORM_GROUPS.map((group, idx) => {
                      const isWide = group.formSlugs.length > 6;
                      return (
                        <div key={group.id} className={isWide ? 'col-span-2' : 'col-span-1'}>
                          <div className="flex items-center gap-2 mb-2.5 pb-2 border-b border-[#102A45]/12">
                            <span className="font-mono text-xs font-semibold text-[#1B5CA3] tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#102A45]">
                              {group.title}
                            </span>
                          </div>
                          <ul className={isWide ? 'grid grid-cols-2 gap-x-6 gap-y-1.5' : 'space-y-1.5'}>
                            {group.formSlugs.map((slug) => {
                              const form = TAX_FORMS.find((f) => f.slug === slug);
                              if (!form) return null;
                              const label = FORM_SHORT_LABELS[slug] || `${form.code}`;
                              return (
                                <li key={slug}>
                                  <a
                                    href={`/forms/${slug}`}
                                    onClick={(e) => handleLink(e, `/forms/${slug}`)}
                                    title={`${form.code} — ${form.plainEnglishTitle}`}
                                    className="text-[13px] text-[#102A45]/78 hover:text-[#1B5CA3] hover:translate-x-1 transition-all block py-0.5 whitespace-nowrap"
                                  >
                                    {label}
                                  </a>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      </header>
      {typeof document !== 'undefined'
        ? createPortal(mobileDrawerContent, document.body)
        : mobileDrawerContent}
    </>
  );
}
