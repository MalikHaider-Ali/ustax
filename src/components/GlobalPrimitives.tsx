import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ChevronRight, Plus, Building2 } from 'lucide-react';
import { useRouter } from './RouterContext';

export function Eyebrow({
  children,
  dark = false,
  className = '',
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase ${
        dark ? 'text-[#E5B24C]' : 'text-[#1B5CA3]'
      } ${className}`}
    >
      <span
        className={`w-2 h-2 shrink-0 inline-block ${
          dark ? 'bg-[#E5B24C]' : 'bg-[#D99E32]'
        }`}
        aria-hidden="true"
      />
      <span>{children}</span>
    </div>
  );
}

export function MaskReveal({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const shouldAnimate = immediate || isInView;

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '105%', opacity: 0 }}
        animate={shouldAnimate ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
        transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function HairlineDraw({
  dark = false,
  className = '',
}: {
  dark?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <div ref={ref} className={`w-full overflow-hidden ${className}`}>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'left center' }}
        className={`h-px w-full ${dark ? 'bg-white/20' : 'bg-[#102A45]/15'}`}
      />
    </div>
  );
}

export function ArrowLink({
  to,
  children,
  dark = false,
  className = '',
  onClick,
}: {
  to?: string;
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const { navigate } = useRouter();
  const handleClick = (e: React.MouseEvent) => {
    if (onClick) onClick();
    if (to) {
      e.preventDefault();
      navigate(to);
    }
  };

  return (
    <a
      href={to || '#'}
      onClick={handleClick}
      className={`group inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap shrink-0 rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99E32] focus-visible:ring-offset-2 ${
        dark
          ? 'text-[#E5B24C] focus-visible:ring-offset-[#133860]'
          : 'text-[#102A45] focus-visible:ring-offset-[#F2F6FB]'
      } ${className}`}
    >
      <ChevronRight
        className={`w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-1 ${
          dark ? 'text-[#E5B24C]' : 'text-[#1B5CA3]'
        }`}
        aria-hidden="true"
      />
      <span className="relative overflow-hidden inline-block leading-tight">
        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className={`absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 ${
            dark ? 'text-white' : 'text-[#1B5CA3]'
          }`}
        >
          {children}
        </span>
      </span>
    </a>
  );
}

export function KineticButton({
  children,
  onClick,
  variant = 'gold',
  className = '',
  type = 'button',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'gold' | 'outline-dark' | 'navy';
  className?: string;
  type?: 'button' | 'submit';
}) {
  const styles =
    variant === 'gold'
      ? 'bg-[#D99E32] text-[#0F2C4C] hover:bg-[#E5B24C] shadow-sm'
      : variant === 'navy'
      ? 'bg-[#1B5CA3] text-white hover:bg-[#246DC0] shadow-sm'
      : 'bg-white/10 border border-white/30 text-white hover:border-[#E5B24C] hover:text-[#E5B24C]';

  return (
    <button
      type={type}
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 min-h-[44px] text-xs font-semibold tracking-wide rounded-[3px] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99E32] focus-visible:ring-offset-2 focus-visible:ring-offset-[#133860] ${styles} ${className}`}
    >
      <ChevronRight
        className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
        aria-hidden="true"
      />
      <span className="relative overflow-hidden inline-block leading-tight">
        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
    </button>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  end,
  prefix = '',
  suffix = '',
  decimals = 0,
}: {
  end: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(end);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;
    const duration = 1200;
    const startTime = performance.now();

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(end * eased);
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        setDisplay(end);
      }
    };
    requestAnimationFrame(frame);
  }, [isInView, end]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString('en-US');

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  imgClassName = '',
}: {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  imgClassName?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`${aspectClass} ${className} bg-gradient-to-br from-[#133860] via-[#1A4878] to-[#0F2C4C] flex flex-col items-center justify-center p-6 border border-[#102A45]/15`}
      >
        <Building2 className="w-8 h-8 text-[#E5B24C] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wider uppercase text-white/80 text-center">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} overflow-hidden bg-[#133860] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setErrored(true)}
        className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imgClassName}`}
      />
    </div>
  );
}

export function AccordionRow({
  question,
  answer,
  isOpen,
  onToggle,
  dark = false,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  dark?: boolean;
}) {
  return (
    <div
      className={`border-b ${
        dark ? 'border-white/15' : 'border-[#102A45]/12'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-5 min-h-[44px] flex items-center justify-between gap-4 sm:gap-6 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
      >
        <span
          className={`text-sm sm:text-base font-medium leading-snug transition-colors ${
            dark
              ? 'text-white group-hover:text-[#E5B24C]'
              : 'text-[#102A45] group-hover:text-[#1B5CA3]'
          }`}
        >
          {question}
        </span>
        <span
          className={`w-9 h-9 sm:w-8 sm:h-8 shrink-0 border flex items-center justify-center transition-all duration-200 rounded-[2px] ${
            isOpen
              ? 'border-[#1B5CA3] bg-[#1B5CA3] text-white'
              : dark
              ? 'border-white/25 text-white/80 group-hover:border-[#E5B24C] group-hover:text-[#E5B24C]'
              : 'border-[#102A45]/20 text-[#102A45]/75 group-hover:border-[#1B5CA3] group-hover:text-[#1B5CA3]'
          }`}
        >
          <Plus
            className={`w-4 h-4 transition-transform duration-250 ease-out ${
              isOpen ? 'rotate-45' : 'rotate-0'
            }`}
            aria-hidden="true"
          />
        </span>
      </button>
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p
            className={`pb-6 pr-4 sm:pr-12 text-sm leading-relaxed ${
              dark ? 'text-white/80' : 'text-[#102A45]/75'
            }`}
          >
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export function CountryFlagMark({ iso }: { iso: string }) {
  const renderFlag = () => {
    switch (iso) {
      case 'CA':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="9" height="24" fill="#C8102E" />
            <rect x="9" width="18" height="24" fill="#FFFFFF" />
            <rect x="27" width="9" height="24" fill="#C8102E" />
            <path d="M18 5l1.5 3.5 2.5-.8-1.2 3.3 2.7 1.2-.8 1.5 1.8.8-2.5 2.2.4 1.5H19v2.8h-2v-2.8h-3.4l.4-1.5-2.5-2.2 1.8-.8-.8-1.5 2.7-1.2L14 7.7l2.5.8z" fill="#C8102E" />
          </svg>
        );
      case 'MX':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="12" height="24" fill="#006847" />
            <rect x="12" width="12" height="24" fill="#FFFFFF" />
            <rect x="24" width="12" height="24" fill="#CE1126" />
            <circle cx="18" cy="12" r="2.6" fill="#8C6239" />
          </svg>
        );
      case 'GB':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="36" height="24" fill="#012169" />
            <path d="M0 0l36 24M36 0L0 24" stroke="#FFFFFF" strokeWidth="4.2" />
            <path d="M0 0l36 24M36 0L0 24" stroke="#C8102E" strokeWidth="2.2" />
            <path d="M18 0v24M0 12h36" stroke="#FFFFFF" strokeWidth="6.5" />
            <path d="M18 0v24M0 12h36" stroke="#C8102E" strokeWidth="3.8" />
          </svg>
        );
      case 'DE':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="36" height="8" fill="#111111" />
            <rect y="8" width="36" height="8" fill="#DD0000" />
            <rect y="16" width="36" height="8" fill="#FFCE00" />
          </svg>
        );
      case 'FR':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="12" height="24" fill="#002395" />
            <rect x="12" width="12" height="24" fill="#FFFFFF" />
            <rect x="24" width="12" height="24" fill="#ED2939" />
          </svg>
        );
      case 'AU':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="36" height="24" fill="#00008B" />
            <rect width="16" height="11" fill="#012169" />
            <path d="M0 0l16 11M16 0L0 11" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M8 0v11M0 5.5h16" stroke="#FFFFFF" strokeWidth="3" />
            <path d="M8 0v11M0 5.5h16" stroke="#C8102E" strokeWidth="1.5" />
            <circle cx="8" cy="17" r="2" fill="#FFFFFF" />
            <circle cx="26" cy="7" r="1.2" fill="#FFFFFF" />
            <circle cx="29" cy="12" r="1.2" fill="#FFFFFF" />
            <circle cx="25" cy="16" r="1.2" fill="#FFFFFF" />
          </svg>
        );
      case 'IL':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="36" height="24" fill="#FFFFFF" />
            <rect y="3" width="36" height="3.2" fill="#0038B8" />
            <rect y="17.8" width="36" height="3.2" fill="#0038B8" />
            <polygon points="18,7.2 21.8,14 14.2,14" fill="none" stroke="#0038B8" strokeWidth="1.2" />
            <polygon points="18,16.8 21.8,10 14.2,10" fill="none" stroke="#0038B8" strokeWidth="1.2" />
          </svg>
        );
      case 'JP':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="36" height="24" fill="#FFFFFF" />
            <circle cx="18" cy="12" r="6" fill="#BC002D" />
          </svg>
        );
      case 'ES':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="36" height="6" fill="#AA151B" />
            <rect y="6" width="36" height="12" fill="#F1BF00" />
            <rect y="18" width="36" height="6" fill="#AA151B" />
            <rect x="8" y="9" width="4" height="6" rx="0.5" fill="#AA151B" />
          </svg>
        );
      case 'IT':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="12" height="24" fill="#009246" />
            <rect x="12" width="12" height="24" fill="#FFFFFF" />
            <rect x="24" width="12" height="24" fill="#CE2B37" />
          </svg>
        );
      case 'NL':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="36" height="8" fill="#AE1C28" />
            <rect y="8" width="36" height="8" fill="#FFFFFF" />
            <rect y="16" width="36" height="8" fill="#21468B" />
          </svg>
        );
      case 'CH':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="36" height="24" fill="#D52B1E" />
            <rect x="15.5" y="5.5" width="5" height="13" fill="#FFFFFF" />
            <rect x="11.5" y="9.5" width="13" height="5" fill="#FFFFFF" />
          </svg>
        );
      case 'IE':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="12" height="24" fill="#169B62" />
            <rect x="12" width="12" height="24" fill="#FFFFFF" />
            <rect x="24" width="12" height="24" fill="#FF883E" />
          </svg>
        );
      case 'PT':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="14" height="24" fill="#006600" />
            <rect x="14" width="22" height="24" fill="#FF0000" />
            <circle cx="14" cy="12" r="4.5" fill="#FFCC00" />
            <circle cx="14" cy="12" r="2.8" fill="#003399" />
          </svg>
        );
      case 'AE':
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect x="9" width="27" height="8" fill="#00732F" />
            <rect x="9" y="8" width="27" height="8" fill="#FFFFFF" />
            <rect x="9" y="16" width="27" height="8" fill="#111111" />
            <rect width="9" height="24" fill="#FF0000" />
          </svg>
        );
      case 'SG':
      default:
        return (
          <svg viewBox="0 0 36 24" className="w-9 h-6">
            <rect width="36" height="12" fill="#EF3340" />
            <rect y="12" width="36" height="12" fill="#FFFFFF" />
            <circle cx="9.5" cy="6" r="3.6" fill="#FFFFFF" />
            <circle cx="10.8" cy="6" r="3.2" fill="#EF3340" />
          </svg>
        );
    }
  };

  return (
    <div className="inline-flex border border-[#102A45]/18 overflow-hidden rounded-[2px] shrink-0">
      {renderFlag()}
    </div>
  );
}

export function ArchitecturalPlate({
  variant,
  index,
  label,
}: {
  variant:
    | 'plate_compliance'
    | 'plate_amnesty'
    | 'plate_treaty'
    | 'plate_assets'
    | 'plate_wealth'
    | 'plate_advisory';
  index: string;
  label: string;
}) {
  return (
    <div className="aspect-[4/3] w-full bg-[#133860] border border-white/15 rounded-[3px] p-7 flex flex-col justify-between relative overflow-hidden">
      <div className="flex items-center justify-between text-[11px] font-mono text-white/70">
        <span>IRC · ADVISORY BRIEF</span>
        <span className="tabular-nums text-[#E5B24C] font-semibold">{index}</span>
      </div>
      <div className="my-auto py-4">
        {variant === 'plate_compliance' && (
          <svg viewBox="0 0 280 120" className="w-full h-32" aria-hidden="true">
            <rect x="24" y="16" width="70" height="84" fill="rgba(229,178,76,0.16)" stroke="#E5B24C" strokeWidth="1.2" />
            <rect x="105" y="16" width="70" height="84" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.32)" strokeWidth="1" />
            <rect x="186" y="16" width="70" height="84" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.32)" strokeWidth="1" />
            <line x1="36" y1="36" x2="82" y2="36" stroke="#E5B24C" strokeWidth="1.2" />
            <line x1="36" y1="48" x2="74" y2="48" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <line x1="117" y1="36" x2="163" y2="36" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
            <line x1="117" y1="48" x2="152" y2="48" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <line x1="198" y1="36" x2="244" y2="36" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
            <line x1="198" y1="48" x2="232" y2="48" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <text x="59" y="86" textAnchor="middle" fill="#E5B24C" fontSize="9" fontFamily="monospace">1040</text>
            <text x="140" y="86" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="9" fontFamily="monospace">FINCEN 114</text>
            <text x="221" y="86" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="9" fontFamily="monospace">FORM 8938</text>
          </svg>
        )}
        {variant === 'plate_amnesty' && (
          <svg viewBox="0 0 280 120" className="w-full h-32" aria-hidden="true">
            <line x1="20" y1="95" x2="260" y2="95" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <rect x="30" y="55" width="44" height="40" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <rect x="88" y="38" width="44" height="57" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <rect x="146" y="22" width="44" height="73" fill="rgba(229,178,76,0.18)" stroke="#E5B24C" strokeWidth="1.2" />
            <rect x="204" y="14" width="44" height="81" fill="rgba(126,196,255,0.12)" stroke="#7EC4FF" strokeWidth="1" />
            <text x="52" y="110" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="9" fontFamily="monospace">YR 1</text>
            <text x="110" y="110" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="9" fontFamily="monospace">YR 2</text>
            <text x="168" y="110" textAnchor="middle" fill="#E5B24C" fontSize="9" fontFamily="monospace">14653</text>
            <text x="226" y="110" textAnchor="middle" fill="#7EC4FF" fontSize="9" fontFamily="monospace">CLEAR</text>
          </svg>
        )}
        {variant === 'plate_treaty' && (
          <svg viewBox="0 0 280 120" className="w-full h-32" aria-hidden="true">
            <circle cx="105" cy="60" r="42" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <circle cx="175" cy="60" r="42" fill="none" stroke="#E5B24C" strokeWidth="1.2" />
            <path d="M140 28 A42 42 0 0 1 140 92 A42 42 0 0 1 140 28" fill="rgba(229,178,76,0.18)" />
            <text x="82" y="63" textAnchor="middle" fill="rgba(255,255,255,0.85)" fontSize="10" fontFamily="monospace">US IRS</text>
            <text x="198" y="63" textAnchor="middle" fill="#E5B24C" fontSize="10" fontFamily="monospace">HOST</text>
            <text x="140" y="113" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="9" fontFamily="monospace">IRC §901 / §911 / ART. 24</text>
          </svg>
        )}
        {variant === 'plate_assets' && (
          <svg viewBox="0 0 280 120" className="w-full h-32" aria-hidden="true">
            <rect x="24" y="18" width="232" height="82" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1="24" y1="44" x2="256" y2="44" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1="24" y1="72" x2="256" y2="72" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <circle cx="44" cy="31" r="4" fill="#E5B24C" />
            <text x="60" y="34" fill="rgba(255,255,255,0.9)" fontSize="10" fontFamily="monospace">FORM 8621 · PFIC LEDGER</text>
            <text x="60" y="61" fill="rgba(255,255,255,0.72)" fontSize="10" fontFamily="monospace">TREATY PENSION SHIELD</text>
            <text x="60" y="89" fill="#E5B24C" fontSize="10" fontFamily="monospace">SCHED. E · 30/40-YR ADS</text>
          </svg>
        )}
        {variant === 'plate_wealth' && (
          <svg viewBox="0 0 280 120" className="w-full h-32" aria-hidden="true">
            <rect x="96" y="12" width="88" height="24" fill="rgba(229,178,76,0.18)" stroke="#E5B24C" strokeWidth="1.2" />
            <text x="140" y="27" textAnchor="middle" fill="#E5B24C" fontSize="9" fontFamily="monospace">3520 / 3520-A</text>
            <line x1="140" y1="36" x2="140" y2="54" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <line x1="65" y1="54" x2="215" y2="54" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <line x1="65" y1="54" x2="65" y2="68" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <line x1="215" y1="54" x2="215" y2="68" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <rect x="24" y="68" width="82" height="26" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <rect x="174" y="68" width="82" height="26" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
            <text x="65" y="84" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="9" fontFamily="monospace">FORM 709 GIFT</text>
            <text x="215" y="84" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="9" fontFamily="monospace">FORM 706-NA</text>
          </svg>
        )}
        {variant === 'plate_advisory' && (
          <svg viewBox="0 0 280 120" className="w-full h-32" aria-hidden="true">
            <polyline
              points="24,88 84,74 144,50 204,34 256,18"
              fill="none"
              stroke="#E5B24C"
              strokeWidth="1.5"
            />
            <circle cx="84" cy="74" r="3.5" fill="#133860" stroke="#E5B24C" strokeWidth="1.5" />
            <circle cx="144" cy="50" r="3.5" fill="#133860" stroke="#E5B24C" strokeWidth="1.5" />
            <circle cx="204" cy="34" r="3.5" fill="#133860" stroke="#E5B24C" strokeWidth="1.5" />
            <circle cx="256" cy="18" r="4" fill="#E5B24C" />
            <line x1="24" y1="98" x2="256" y2="98" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <text x="24" y="112" fill="rgba(255,255,255,0.65)" fontSize="9" fontFamily="monospace">PRE-MOVE · DUAL-STATUS · 8854</text>
          </svg>
        )}
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-white/15 text-xs text-white/75">
        <span>{label}</span>
        <span className="font-mono text-[#E5B24C]">CPA REVIEWED</span>
      </div>
    </div>
  );
}
