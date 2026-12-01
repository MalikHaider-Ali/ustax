import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { useRouter } from '../components/RouterContext';
import {
  ArrowLink,
  Eyebrow,
  KineticButton,
  MaskReveal,
  Reveal,
} from '../components/GlobalPrimitives';
import { ARTICLES, Article } from '../data/content';
import { SERVICES } from '../data/services';

const CATEGORIES: ('All' | Article['category'])[] = [
  'All',
  'Compliance',
  'Investments & PFIC',
  'Business Owners',
  'Life Events',
];

export function ResourcesPage() {
  const { search, navigate } = useRouter();
  const [category, setCategory] = useState<'All' | Article['category']>('All');
  const [activeArticleSlug, setActiveArticleSlug] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const articleParam = params.get('article');
    if (articleParam && ARTICLES.some((a) => a.slug === articleParam)) {
      setActiveArticleSlug(articleParam);
    } else {
      setActiveArticleSlug(null);
    }
  }, [search]);

  const activeArticle = activeArticleSlug
    ? ARTICLES.find((a) => a.slug === activeArticleSlug)
    : null;

  if (activeArticle) {
    const relatedService = SERVICES.find((s) => s.slug === activeArticle.relatedServiceSlug);

    return (
      <div className="pt-16 lg:pt-20">
        <section className="bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <button
              type="button"
              onClick={() => navigate('/resources')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5B24C] hover:text-white mb-6 min-h-[36px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C] rounded-[2px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Briefings</span>
            </button>
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/70">
              <span className="text-[#E5B24C] font-semibold uppercase tracking-wider">
                {activeArticle.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>By {activeArticle.author}</span>
            </div>
            <MaskReveal immediate delay={0.08} className="mt-4">
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-white max-w-4xl leading-[1.15] [text-wrap:balance]">
                {activeArticle.title}
              </h1>
            </MaskReveal>
            <p className="mt-5 text-base text-white/80 max-w-3xl leading-relaxed">
              {activeArticle.summary}
            </p>
          </div>
        </section>

        <section className="bg-[#F2F6FB] py-14 sm:py-20">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <article className="lg:col-span-8 bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-10 lg:p-12 space-y-8 shadow-xs">
              {activeArticle.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2 className="font-serif text-2xl font-semibold text-[#102A45]">
                    {sec.heading}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#102A45]/80">
                    {sec.body}
                  </p>
                </div>
              ))}
            </article>

            <aside className="lg:col-span-4 space-y-6">
              {relatedService && (
                <div className="bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-7">
                  <Eyebrow>RELATED SERVICE</Eyebrow>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#102A45]">
                    {relatedService.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#102A45]/70 leading-relaxed">
                    {relatedService.shortDesc}
                  </p>
                  <div className="mt-5">
                    <ArrowLink to={`/services/${relatedService.slug}`}>
                      Explore Service Brief
                    </ArrowLink>
                  </div>
                </div>
              )}

              <div className="bg-[#133860] text-white border border-white/15 border-t-[3px] border-t-[#D99E32] rounded-[4px] p-6 sm:p-8 shadow-xl">
                <Eyebrow dark>ADVISORY CONSULTATION</Eyebrow>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                  Discuss This Topic With a CPA
                </h3>
                <p className="mt-2 text-xs text-white/75 leading-relaxed">
                  Review how these IRS rules apply to your host country and personal filing timeline.
                </p>
                <div className="mt-6">
                  <KineticButton
                    variant="gold"
                    className="w-full"
                    onClick={() => navigate('/contact')}
                  >
                    Book a Consultation
                  </KineticButton>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </div>
    );
  }

  const filtered =
    category === 'All' ? ARTICLES : ARTICLES.filter((a) => a.category === category);

  return (
    <div className="pt-16 lg:pt-20">
      <section className="bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
          <div>
            <Eyebrow dark>TECHNICAL RESOURCES</Eyebrow>
            <MaskReveal immediate delay={0.08} className="mt-4">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white max-w-2xl leading-[1.1]">
                Expat Tax Briefings &amp; Advisory Guides
              </h1>
            </MaskReveal>
            <p className="mt-4 text-base text-white/80 max-w-xl">
              In-depth technical memoranda written by our US CPAs, Enrolled Agents, and International Tax Attorneys.
            </p>
          </div>

          <div className="inline-flex bg-[#0F2C4C]/85 p-1.5 border border-white/20 rounded-[3px] shrink-0 relative overflow-x-auto max-w-full shadow-sm">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat)}
                  className={`relative px-4 py-2 min-h-[40px] text-xs font-medium rounded-[2px] whitespace-nowrap transition-colors cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C] ${
                    active ? 'text-[#0F2C4C] font-semibold' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="resources-cat-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#E5B24C] rounded-[2px] -z-10"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#E2ECF6] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((article, idx) => (
            <Reveal key={article.slug} delay={(idx % 2) * 0.05}>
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
                className="group relative h-full bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-8 flex flex-col justify-between hover:-translate-y-1.5 hover:border-[#1B5CA3] hover:shadow-md hover:shadow-[#1B5CA3]/[0.12] transition-all duration-300 cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#1B5CA3] to-[#D99E32] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#102A45]/55">
                    <span className="font-semibold text-[#1B5CA3]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="mt-4 font-serif text-xl sm:text-2xl font-semibold text-[#102A45] group-hover:text-[#1B5CA3] transition-colors">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#102A45]/75">
                    {article.summary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#102A45]/10 flex items-center justify-between text-xs">
                  <span className="text-[#102A45]/60">By {article.author}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#102A45] group-hover:text-[#1B5CA3]">
                    <ChevronRight className="w-4 h-4 text-[#1B5CA3] group-hover:translate-x-1 transition-transform" />
                    <span>Read Briefing</span>
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
