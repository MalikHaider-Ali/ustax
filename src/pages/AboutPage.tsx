import React from 'react';
import { Award, Globe2, Shield, Scale } from 'lucide-react';
import { useRouter } from '../components/RouterContext';
import {
  AnimatedCounter,
  ArrowLink,
  EditorialImage,
  Eyebrow,
  HairlineDraw,
  KineticButton,
  MaskReveal,
  Reveal,
} from '../components/GlobalPrimitives';
import { IMAGES } from '../data/assets';
import { TEAM_MEMBERS } from '../data/content';

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <Eyebrow dark>ABOUT US TAX EXPATS</Eyebrow>
            <MaskReveal immediate delay={0.08} className="mt-4">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1] tracking-tight [text-wrap:balance]">
                Built Exclusively for Cross-Border American Taxpayers
              </h1>
            </MaskReveal>
            <p className="mt-5 sm:mt-6 text-base leading-relaxed text-white/80">
              Founded in 2014 by former Big Four international tax practitioners, US Tax Expats bridges the gap between domestic US CPA firms unfamiliar with foreign treaties and impersonal high-volume filing mills.
            </p>
            <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/15">
              <div>
                <div className="font-serif text-3xl font-semibold text-[#E5B24C]">
                  <AnimatedCounter end={12} suffix=" yrs" />
                </div>
                <div className="text-xs text-white/70 mt-1">Dedicated Expat Practice</div>
              </div>
              <div>
                <div className="font-serif text-3xl font-semibold text-white">
                  <AnimatedCounter end={3} />
                </div>
                <div className="text-xs text-white/70 mt-1">Global Desks (NY · LON · SG)</div>
              </div>
              <div>
                <div className="font-serif text-3xl font-semibold text-white">
                  <AnimatedCounter end={98} suffix="%" />
                </div>
                <div className="text-xs text-white/70 mt-1">Multi-Year Client Retention</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 group">
            <EditorialImage
              src={IMAGES.about}
              alt="US Tax Expats Reception Hall"
              aspectClass="aspect-[16/10]"
              className="rounded-[4px] border border-white/20 shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Firm Story & Values */}
      <section className="bg-[#F2F6FB] py-16 sm:py-20 lg:py-24 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>OUR STORY &amp; ETHOS</Eyebrow>
            <MaskReveal className="mt-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#102A45] leading-tight">
                Rigorous Tax Law Meets Transparent Private Advisory
              </h2>
            </MaskReveal>
            <p className="mt-5 text-sm leading-relaxed text-[#102A45]/75">
              Living abroad places Americans at the intersection of two sovereign tax codes—where a single misclassified European pension, omitted Form 5471, or uncoordinated PFIC fund can trigger five-figure automatic penalties.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#102A45]/75">
              We structured US Tax Expats around dedicated jurisdictional desks: every client works directly with a credentialed US CPA or Enrolled Agent fluent in their host country’s local tax calendar, pension wrappers, and treaty exceptions.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {[
              {
                icon: Scale,
                title: 'Dual-CPA Sign-Off',
                desc: 'No return leaves our practice without secondary senior review verifying FEIE vs. FTC elections, FBAR reconciliation, and currency conversion.',
              },
              {
                icon: Shield,
                title: 'Zero Surprise Flat-Fee Scoping',
                desc: 'We confirm exact fixed pricing before engagement—never billing unpredictable hourly surprises for routine compliance questions.',
              },
              {
                icon: Globe2,
                title: 'Local Counsel Collaboration',
                desc: 'We work directly alongside your UK Chartered Accountant, German Steuerberater, or Swiss fiduciary so credits and dates stay synchronized.',
              },
              {
                icon: Award,
                title: 'Audit-Ready Documentation',
                desc: 'Every treaty disclosure (Form 8833), non-willfulness affidavit (Form 14653), and GILTI calculation is prepared to IRS Examination standards.',
              },
            ].map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 0.06}>
                  <div className="h-full bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-7 hover:border-[#1B5CA3] hover:shadow-md hover:shadow-[#1B5CA3]/[0.08] transition-all">
                    <Icon className="w-5 h-5 text-[#1B5CA3]" />
                    <h3 className="mt-4 font-serif text-xl font-semibold text-[#102A45]">
                      {val.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#102A45]/70">
                      {val.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Team Grid */}
      <section className="bg-[#E2ECF6] py-16 sm:py-20 lg:py-24 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="pb-8">
            <Eyebrow>LEADERSHIP &amp; PARTNERS</Eyebrow>
            <MaskReveal className="mt-3">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#102A45]">
                Senior CPAs, Tax Attorneys &amp; Enrolled Agents
              </h2>
            </MaskReveal>
          </div>
          <HairlineDraw />

          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 0.06}>
                <div className="h-full bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-8 flex flex-col justify-between hover:border-[#1B5CA3] hover:shadow-md hover:shadow-[#1B5CA3]/[0.08] transition-all">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#102A45]/55 pb-4 border-b border-[#102A45]/10">
                      <span className="text-[#1B5CA3] font-semibold">{member.credentials}</span>
                      <span>{member.office}</span>
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-semibold text-[#102A45]">
                      {member.name}
                    </h3>
                    <div className="text-xs font-medium text-[#102A45]/65 mt-0.5">
                      {member.title}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#102A45]/75">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#102A45]/10 flex flex-wrap items-center gap-2 text-xs text-[#102A45]/65">
                    <span className="font-semibold text-[#102A45]">Focus:</span>
                    <span>{member.specialties.join(' · ')}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Professional Admissions */}
      <section className="bg-[#F2F6FB] py-16 sm:py-20 border-b border-[#102A45]/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Eyebrow>REGULATORY CREDENTIALS</Eyebrow>
          <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
            Licensed Admissions &amp; Practice Standards
          </h2>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              {
                code: 'AICPA',
                title: 'American Institute of CPAs',
                detail: 'Licensed Certified Public Accountants admitted in New York & California with International Tax accreditation.',
              },
              {
                code: 'IRS EA',
                title: 'Circular 230 Enrolled Agents',
                detail: 'Federally licensed tax practitioners authorized to represent clients directly before all IRS administrative levels.',
              },
              {
                code: 'STEP / TEP',
                title: 'Trust & Estate Practitioners',
                detail: 'Accredited specialists in cross-border family trusts, Form 3520 compliance, and multi-jurisdiction estates.',
              },
              {
                code: 'SOC 2 TYPE II',
                title: 'Encrypted Client Architecture',
                detail: 'Zero-email document transmission; bank-grade encrypted client portal with US/EU GDPR data governance.',
              },
            ].map((cred) => (
              <div key={cred.code} className="bg-white border border-[#102A45]/14 rounded-[4px] p-6">
                <div className="font-mono text-xs font-semibold text-[#1B5CA3]">{cred.code}</div>
                <h3 className="mt-2 font-serif text-lg font-semibold text-[#102A45]">{cred.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#102A45]/70">{cred.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="bg-gradient-to-r from-[#133860] to-[#1B5187] text-white py-16 sm:py-20 border-t border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
          <div>
            <Eyebrow dark>BEGIN AN ENGAGEMENT</Eyebrow>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-white">
              Schedule an Introductory Strategy Session With a Partner
            </h2>
            <p className="mt-2 text-sm text-white/80 max-w-xl">
              Review your filing obligations, amnesty options, or corporate structure with clear fixed-fee scoping.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <ArrowLink to="/pricing" dark>
              View Fee Schedule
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
