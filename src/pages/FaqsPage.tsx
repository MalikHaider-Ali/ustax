import React, { useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import { useRouter } from '../components/RouterContext';
import { AccordionRow, Eyebrow } from '../components/GlobalPrimitives';
import { ALL_FAQS, FaqItem } from '../data/content';

const CATEGORIES: ('All' | FaqItem['category'])[] = [
  'All',
  'General Filing',
  'FEIE & Credits',
  'FBAR & FATCA',
  'Amnesty & Catch-Up',
  'Business & Entities',
];

export function FaqsPage() {
  const { navigate } = useRouter();
  const [category, setCategory] = useState<'All' | FaqItem['category']>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [openId, setOpenId] = useState<string>(ALL_FAQS[0].id);

  const query = searchTerm.trim().toLowerCase();
  const filtered = ALL_FAQS.filter((item) => {
    const catMatch = category === 'All' || item.category === category;
    const textMatch =
      !query ||
      item.question.toLowerCase().includes(query) ||
      item.answer.toLowerCase().includes(query);
    return catMatch && textMatch;
  });

  return (
    <div className="pt-16 lg:pt-20">
      <section className="bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
          <div>
            <Eyebrow dark>KNOWLEDGE BASE</Eyebrow>
            <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1]">
              Expat Tax Frequently Asked Questions
            </h1>
            <p className="mt-4 text-base text-white/80 max-w-2xl">
              Search technical guidance on FEIE vs. Foreign Tax Credits, FBAR &amp; FATCA thresholds, Streamlined amnesty, and foreign corporations.
            </p>
          </div>

          <div className="w-full lg:w-96 shrink-0">
            <label htmlFor="faqs-search" className="sr-only">
              Search expat tax questions
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#102A45]/50 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="faqs-search"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search questions (e.g. FBAR, 5471, Child Credit)..."
                className="w-full pl-10 pr-4 py-3 bg-white border border-white/25 rounded-[3px] text-sm text-[#102A45] placeholder:text-[#102A45]/45 focus:outline-none focus:ring-2 focus:ring-[#E5B24C] shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#E2ECF6] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#102A45]/60 mb-3">
                FILTER BY TOPIC
              </div>
              <div className="flex flex-wrap lg:flex-col gap-2 lg:gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={category === cat}
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2.5 min-h-[42px] text-left text-xs font-medium rounded-[3px] border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3] ${
                      category === cat
                        ? 'bg-[#1B5CA3] text-white border-[#1B5CA3] font-semibold'
                        : 'bg-white text-[#102A45]/80 border-[#102A45]/14 hover:border-[#1B5CA3] hover:text-[#1B5CA3]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#133860] text-white border border-white/15 border-t-[3px] border-t-[#D99E32] rounded-[4px] p-6 sm:p-7 shadow-lg">
              <h3 className="font-serif text-xl font-semibold text-white">Have a Specific Scenario?</h3>
              <p className="mt-2 text-xs text-white/75 leading-relaxed">
                Treaty rules and entity classifications vary by jurisdiction. Speak with an Enrolled Agent or CPA directly.
              </p>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="mt-5 w-full py-3 min-h-[44px] bg-[#D99E32] text-[#0F2C4C] text-xs font-semibold rounded-[3px] hover:bg-[#E5B24C] transition-colors flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C]"
              >
                <ChevronRight className="w-4 h-4" />
                <span>Book a Consultation</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            {filtered.length === 0 ? (
              <div className="bg-white border border-[#102A45]/14 rounded-[4px] p-8 sm:p-12 text-center">
                <p className="text-sm text-[#102A45]/75">
                  No FAQ entries matched &ldquo;{searchTerm}&rdquo;. Try clearing your search filter or booking a direct diagnostic call.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setCategory('All');
                  }}
                  className="mt-4 px-5 py-2.5 min-h-[44px] border border-[#102A45]/20 text-xs font-medium text-[#102A45] rounded-[3px] hover:border-[#1B5CA3] hover:text-[#1B5CA3] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="bg-white border border-[#102A45]/14 rounded-[4px] px-5 sm:px-8 py-2 shadow-xs">
                {filtered.map((faq) => (
                  <AccordionRow
                    key={faq.id}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openId === faq.id}
                    onToggle={() => setOpenId((prev) => (prev === faq.id ? '' : faq.id))}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
