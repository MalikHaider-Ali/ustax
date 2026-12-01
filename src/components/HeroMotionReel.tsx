import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { IMAGES } from '../data/assets';

export interface ReelScene {
  id: string;
  num: string;
  src: string;
  title: string;
  subtitle: string;
  corridor: string;
  panFrom: { scale: number; x: number; y: number };
  panTo: { scale: number; x: number; y: number };
}

const REEL_SCENES: ReelScene[] = [
  {
    id: 'advisory',
    num: '01',
    src: IMAGES.hero,
    title: 'Cross-Border Tax Counsel',
    subtitle: 'Federal 1040, FEIE & Foreign Tax Credit optimization across 68 countries',
    corridor: 'New York · London · Zurich',
    panFrom: { scale: 1.0, x: 0, y: 0 },
    panTo: { scale: 1.1, x: -16, y: -8 },
  },
  {
    id: 'horizon',
    num: '02',
    src: IMAGES.horizon,
    title: 'Treaty & Residency Architecture',
    subtitle: 'Tie-breaker positions, pre-relocation modeling & Form 8854 expatriation',
    corridor: 'London · Dubai · Singapore',
    panFrom: { scale: 1.08, x: -12, y: 6 },
    panTo: { scale: 1.0, x: 10, y: -6 },
  },
  {
    id: 'business',
    num: '03',
    src: IMAGES.business,
    title: 'Foreign Corporations & GILTI',
    subtitle: 'Form 5471, Form 8865, Section 962 elections & cross-border entity structuring',
    corridor: 'Frankfurt · Amsterdam · Dublin',
    panFrom: { scale: 1.02, x: 10, y: 0 },
    panTo: { scale: 1.12, x: -10, y: -10 },
  },
  {
    id: 'compliance',
    num: '04',
    src: IMAGES.compliance,
    title: 'Offshore Amnesty & Wealth Trusts',
    subtitle: 'Streamlined Procedures, PFIC Form 8621 & foreign trust compliance (3520)',
    corridor: 'Toronto · Sydney · Tokyo',
    panFrom: { scale: 1.06, x: 0, y: -8 },
    panTo: { scale: 1.0, x: 14, y: 6 },
  },
];

function GlobalMeridianCanvas({ isPlaying }: { isPlaying: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = 0;
    let height = 0;

    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: (i * 137.5) % 100,
      y: (i * 73.1) % 100,
      r: (i % 3) * 0.65 + 0.8,
      vx: ((i % 5) - 2) * 0.012 + 0.008,
      vy: ((i % 3) - 1) * 0.008 - 0.006,
      alpha: 0.16 + (i % 4) * 0.08,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const start = performance.now();

    const draw = (now: number) => {
      const t = (now - start) * 0.001;
      ctx.clearRect(0, 0, width, height);

      const arcs = [
        { x1: width * 0.08, y1: height * 0.78, cx: width * 0.38, cy: height * 0.18, x2: width * 0.72, y2: height * 0.45, speed: 0.22, offset: 0 },
        { x1: width * 0.28, y1: height * 0.85, cx: width * 0.58, cy: height * 0.12, x2: width * 0.94, y2: height * 0.52, speed: 0.18, offset: 0.45 },
        { x1: width * 0.15, y1: height * 0.35, cx: width * 0.52, cy: height * 0.65, x2: width * 0.88, y2: height * 0.22, speed: 0.15, offset: 0.78 },
      ];

      arcs.forEach((arc, idx) => {
        ctx.beginPath();
        ctx.moveTo(arc.x1, arc.y1);
        ctx.quadraticCurveTo(arc.cx, arc.cy, arc.x2, arc.y2);
        ctx.strokeStyle =
          idx % 2 === 0
            ? 'rgba(229, 178, 76, 0.22)'
            : 'rgba(126, 196, 255, 0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();

        const p = prefersReduced ? 0.5 : (t * arc.speed + arc.offset) % 1;
        const inv = 1 - p;
        const px = inv * inv * arc.x1 + 2 * inv * p * arc.cx + p * p * arc.x2;
        const py = inv * inv * arc.y1 + 2 * inv * p * arc.cy + p * p * arc.y2;

        const grad = ctx.createRadialGradient(px, py, 0, px, py, 16);
        grad.addColorStop(0, idx % 2 === 0 ? 'rgba(229, 178, 76, 0.85)' : 'rgba(126, 196, 255, 0.8)');
        grad.addColorStop(0.35, 'rgba(229, 178, 76, 0.26)');
        grad.addColorStop(1, 'rgba(229, 178, 76, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, 16, 0, Math.PI * 2);
        ctx.fill();
      });

      particles.forEach((pt, idx) => {
        if (!prefersReduced && isPlaying) {
          pt.x = (pt.x + pt.vx + 100) % 100;
          pt.y = (pt.y + pt.vy + 100) % 100;
        }
        const xPos = (pt.x / 100) * width;
        const yPos = (pt.y / 100) * height;
        ctx.fillStyle =
          idx % 2 === 0
            ? `rgba(229, 178, 76, ${pt.alpha})`
            : `rgba(126, 196, 255, ${pt.alpha})`;
        ctx.beginPath();
        ctx.arc(xPos, yPos, pt.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (isPlaying && !prefersReduced) {
        animId = requestAnimationFrame(draw);
      }
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

export function HeroBackdropReel({
  activeIndex,
  isPlaying,
}: {
  activeIndex: number;
  isPlaying: boolean;
}) {
  const scene = REEL_SCENES[activeIndex] || REEL_SCENES[0];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <AnimatePresence mode="sync">
        <motion.div
          key={scene.id}
          initial={{
            opacity: 0,
            scale: scene.panFrom.scale,
            x: scene.panFrom.x,
            y: scene.panFrom.y,
          }}
          animate={{
            opacity: 0.36,
            scale: isPlaying ? scene.panTo.scale : scene.panFrom.scale,
            x: isPlaying ? scene.panTo.x : scene.panFrom.x,
            y: isPlaying ? scene.panTo.y : scene.panFrom.y,
          }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.6, ease: 'easeInOut' },
            scale: { duration: 6.5, ease: 'linear' },
            x: { duration: 6.5, ease: 'linear' },
            y: { duration: 6.5, ease: 'linear' },
          }}
          className="absolute inset-0"
        >
          <img
            src={scene.src}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Atmospheric meridian & corridor motion canvas */}
      <GlobalMeridianCanvas isPlaying={isPlaying} />

      {/* Rich Federal Taxation Trust Blue scrims */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F2C4C] via-[#133860]/88 to-[#1B5187]/65" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F2C4C] via-transparent to-[#133860]/75" />
    </div>
  );
}

export function HeroShowcaseReel({
  activeIndex,
  onSelectIndex,
  isPlaying,
  onTogglePlay,
}: {
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
}) {
  const scene = REEL_SCENES[activeIndex] || REEL_SCENES[0];

  return (
    <div className="h-full flex flex-col justify-between bg-[#133860] border border-white/20 rounded-[4px] overflow-hidden shadow-2xl">
      {/* Top Reel Frame Header */}
      <div className="px-4 sm:px-6 py-3 border-b border-white/15 bg-[#0F2C4C]/80 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-[11px] font-mono text-white/80 min-w-0">
          <span className="text-[#E5B24C] font-semibold tabular-nums shrink-0">{scene.num} / 04</span>
          <span aria-hidden="true" className="text-white/30">
            ·
          </span>
          <span className="uppercase tracking-[0.14em] text-white/75 truncate">
            {scene.corridor}
          </span>
        </div>

        <button
          type="button"
          onClick={onTogglePlay}
          aria-pressed={!isPlaying}
          aria-label={isPlaying ? 'Pause hero motion reel' : 'Play hero motion reel'}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] border border-white/20 bg-white/[0.06] rounded-[2px] text-[11px] font-mono text-white/85 hover:border-[#E5B24C] hover:text-[#E5B24C] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C]"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3 h-3" aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-3 h-3" aria-hidden="true" />
              <span>Play</span>
            </>
          )}
        </button>
      </div>

      {/* Main Moving Cinema Frame */}
      <div className="relative flex-1 min-h-[220px] sm:min-h-[260px] overflow-hidden bg-[#0F2C4C]">
        <AnimatePresence mode="sync">
          <motion.div
            key={scene.id}
            initial={{
              opacity: 0,
              scale: scene.panFrom.scale,
              x: scene.panFrom.x,
              y: scene.panFrom.y,
            }}
            animate={{
              opacity: 1,
              scale: isPlaying ? scene.panTo.scale : scene.panFrom.scale,
              x: isPlaying ? scene.panTo.x : scene.panFrom.x,
              y: isPlaying ? scene.panTo.y : scene.panFrom.y,
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.2, ease: 'easeInOut' },
              scale: { duration: 6.2, ease: 'linear' },
              x: { duration: 6.2, ease: 'linear' },
              y: { duration: 6.2, ease: 'linear' },
            }}
            className="absolute inset-0"
          >
            <img
              src={scene.src}
              alt={scene.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle geometric gold horizon sweep inside showcase */}
        <GlobalMeridianCanvas isPlaying={isPlaying} />

        {/* Lower caption scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2C4C] via-[#0F2C4C]/35 to-transparent pointer-events-none" />

        {/* Scene Title Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={scene.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="font-serif text-lg sm:text-xl font-semibold text-white leading-snug">
                {scene.title}
              </div>
              <p className="mt-1.5 text-xs text-white/85 leading-relaxed">
                {scene.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Interactive Frame Scrubber Strip */}
      <div className="grid grid-cols-4 border-t border-white/15 bg-[#0F2C4C]/90">
        {REEL_SCENES.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectIndex(idx)}
              aria-current={isActive ? 'true' : undefined}
              className={`relative px-2.5 sm:px-4 py-3 min-h-[44px] text-left transition-colors cursor-pointer border-r last:border-r-0 border-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E5B24C] ${
                isActive ? 'bg-[#1B5187] text-white' : 'text-white/65 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.div
                  key={`progress-${activeIndex}-${isPlaying ? 'play' : 'pause'}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isPlaying ? 1 : 0.35 }}
                  transition={{ duration: isPlaying ? 5.8 : 0.3, ease: 'linear' }}
                  style={{ transformOrigin: 'left center' }}
                  className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#E5B24C]"
                />
              )}
              <div className="font-mono text-[10px] text-[#E5B24C] tabular-nums">
                {item.num}
              </div>
              <div className="text-[11px] font-medium truncate mt-0.5">
                {item.title.split(' ')[0]}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function useHeroReelState() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REEL_SCENES.length);
    }, 5800);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeIndex]);

  return {
    activeIndex,
    setActiveIndex,
    isPlaying,
    togglePlay: () => setIsPlaying((prev) => !prev),
  };
}
