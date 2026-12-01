import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { useRouter } from '../components/RouterContext';
import { Eyebrow, HairlineDraw, KineticButton, MaskReveal, Reveal } from '../components/GlobalPrimitives';
import { PRICING_TIERS } from '../data/content';

export function PricingPage() {
  const { navigate } = useRouter();
  const [audience, setAudience] = useState<'individual' | 'business'>('individual');

  const tiers = PRICING_TIERS.filter((t) => t.audience === audience);

  return (
    <div className="pt-16 lg:pt-20">
      <section className="bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
          <div>
            <Eyebrow dark>ENGAGEMENT FEES</Eyebrow>
            <MaskReveal immediate delay={0.08} className="mt-4">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white max-w-2xl leading-[1.1]">
                Transparent Flat-Fee Pricing
              </h1>
            </MaskReveal>
            <p className="mt-4 text-base text-white/80 max-w-xl">
              Every engagement includes dual-CPA review, treaty optimization, and encrypted portal archiving—scoped cleanly before work begins.
            </p>
          </div>

          <div className="inline-flex bg-[#0F2C4C]/85 p-1.5 border border-white/20 rounded-[3px] shrink-0 relative self-start lg:self-auto shadow-sm">
            {(['individual', 'business'] as const).map((aud) => {
              const active = audience === aud;
              return (
                <button
                  key={aud}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setAudience(aud)}
                  className={`relative px-4 sm:px-6 py-2.5 min-h-[42px] text-xs font-semibold rounded-[2px] transition-colors cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C] ${
                    active ? 'text-[#0F2C4C]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pricing-audience-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#E5B24C] rounded-[2px] -z-10"
                    />
                  )}
                  {aud === 'individual' ? 'Individual & Family' : 'Business & Entities'}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#E2ECF6] py-14 sm:py-20 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {tiers.map((tier, idx) => (
            <Reveal key={tier.id} delay={idx * 0.06}>
              <div
                className={`h-full rounded-[4px] p-6 sm:p-8 lg:p-9 flex flex-col justify-between border transition-all duration-300 hover:-translate-y-1 ${
                  tier.featured
                    ? 'bg-[#133860] text-white border-2 border-[#D99E32] shadow-xl'
                    : 'bg-white text-[#102A45] border-[#102A45]/14 hover:border-[#1B5CA3]'
                }`}
              >
                <div>
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 pb-4 border-b ${
                      tier.featured ? 'border-white/15' : 'border-[#102A45]/12'
                    }`}
                  >
                    <h2 className="font-serif text-2xl font-semibold">{tier.name}</h2>
                    {tier.featured && (
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-widest bg-[#D99E32] text-[#0F2C4C] px-2.5 py-1 rounded-[2px]">
                        MOST SELECTED
                      </span>
                    )}
                  </div>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span
                      className={`font-serif text-3xl sm:text-4xl font-semibold tabular-nums ${
                        tier.featured ? 'text-white' : 'text-[#102A45]'
                      }`}
                    >
                      {tier.price}
                    </span>
                    <span className={`text-xs ${tier.featured ? 'text-white/70' : 'text-[#102A45]/60'}`}>
                      {tier.cadence}
                    </span>
                  </div>

                  <p className={`mt-4 text-xs leading-relaxed ${tier.featured ? 'text-white/80' : 'text-[#102A45]/72'}`}>
                    {tier.description}
                  </p>

                  <ul
                    className={`mt-7 pt-6 border-t space-y-3 ${
                      tier.featured ? 'border-white/15' : 'border-[#102A45]/12'
                    }`}
                  >
                    {tier.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-3 text-xs leading-relaxed">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            tier.featured ? 'text-[#E5B24C]' : 'text-[#1B5CA3]'
                          }`}
                        />
                        <span className={tier.featured ? 'text-white/90' : 'text-[#102A45]/82'}>
                          {inc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <KineticButton
                    variant={tier.featured ? 'gold' : 'navy'}
                    className="w-full"
                    onClick={() => navigate('/contact?tab=quote')}
                  >
                    {tier.ctaLabel}
                  </KineticButton>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Supplemental Schedules Table */}
      <section className="bg-[#F2F6FB] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="pb-6">
            <Eyebrow>SUPPLEMENTAL FILINGS</Eyebrow>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
              Additional Statutory Schedules &amp; Advisory Rates
            </h2>
          </div>
          <HairlineDraw />

          <div className="mt-8 bg-white border border-[#102A45]/14 rounded-[4px] overflow-x-auto shadow-xs">
            <table className="w-full min-w-[640px] text-left border-collapse text-sm tabular-nums">
              <thead>
                <tr className="bg-[#133860] text-white text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-6 font-semibold">Form / Service</th>
                  <th className="py-3.5 px-6 font-semibold">Scope Description</th>
                  <th className="py-3.5 px-6 font-semibold text-right text-[#E5B24C]">Standard Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#102A45]/10">
                {[
                  { item: 'Form 8621 (PFIC)', desc: 'Per-fund Mark-to-Market, QEF, or §1291 excess distribution calculation', fee: '$195 / fund' },
                  { item: 'Schedule E Rental Property', desc: 'Foreign or US residential rental income, expenses & 30/40-yr ADS depreciation', fee: '$225 / property' },
                  { item: 'State Non-Resident / Exit Return', desc: 'CA 540NR, NY IT-203, VA 763, or part-year state domicile termination', fee: '$275 / state' },
                  { item: 'Form 3520 (Gift / Inheritance)', desc: 'Part IV foreign gift/bequest reporting >$100,000 + Ogden filing packet', fee: '$450' },
                  { item: 'Form 3520 / 3520-A (Foreign Trust)', desc: 'Annual grantor trust statements, UNI throwback computation & Form 7004', fee: 'From $1,100' },
                  { item: 'Form 8854 Expatriation Package', desc: 'Final dual-status return, 5-year compliance audit & net worth exit statement', fee: 'From $2,850' },
                ].map((row) => (
                  <tr key={row.item} className="hover:bg-[#F2F6FB] transition-colors">
                    <td className="py-4 px-6 font-semibold text-[#102A45]">{row.item}</td>
                    <td className="py-4 px-6 text-[#102A45]/75">{row.desc}</td>
                    <td className="py-4 px-6 text-right font-mono font-semibold text-[#1B5CA3]">{row.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
