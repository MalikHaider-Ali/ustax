import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, CheckCircle2, Clock, Globe2, Mail, MapPin } from 'lucide-react';
import { useRouter } from '../components/RouterContext';
import { Eyebrow, KineticButton, MaskReveal } from '../components/GlobalPrimitives';

const CALENDAR_DAYS = [
  { date: 'Mon, Dec 01', iso: '2026-12-01', slots: ['09:00', '11:30', '15:00'] },
  { date: 'Tue, Dec 02', iso: '2026-12-02', slots: ['10:00', '13:30', '16:30'] },
  { date: 'Wed, Dec 03', iso: '2026-12-03', slots: ['08:30', '12:00', '14:30', '17:00'] },
  { date: 'Thu, Dec 04', iso: '2026-12-04', slots: ['09:30', '14:00', '16:00'] },
  { date: 'Fri, Dec 05', iso: '2026-12-05', slots: ['09:00', '11:00', '13:00'] },
  { date: 'Mon, Dec 08', iso: '2026-12-08', slots: ['09:00', '10:30', '15:30'] },
  { date: 'Tue, Dec 09', iso: '2026-12-09', slots: ['11:00', '14:00', '16:30'] },
  { date: 'Wed, Dec 10', iso: '2026-12-10', slots: ['08:30', '13:00', '15:00'] },
];

export function ContactPage() {
  const { search } = useRouter();
  const [activeTab, setActiveTab] = useState<'consultation' | 'quote'>('consultation');

  useEffect(() => {
    if (search.includes('tab=quote')) {
      setActiveTab('quote');
    } else {
      setActiveTab('consultation');
    }
  }, [search]);

  const [selectedDay, setSelectedDay] = useState(CALENDAR_DAYS[0].iso);
  const [selectedSlot, setSelectedSlot] = useState(CALENDAR_DAYS[0].slots[0]);
  const [timezone, setTimezone] = useState('Europe/London (GMT/BST)');
  const [consultForm, setConsultForm] = useState({ name: '', email: '', country: '', topic: 'Annual Expat Compliance' });
  const [consultError, setConsultError] = useState('');
  const [consultConfirmed, setConsultConfirmed] = useState(false);

  const [quoteForm, setQuoteForm] = useState({
    name: '',
    email: '',
    country: '',
    clientType: 'Individual / Family',
    yearsNeeded: 'Current Tax Year Only',
    entities: 'None',
    notes: '',
  });
  const [quoteError, setQuoteError] = useState('');
  const [quoteConfirmed, setQuoteConfirmed] = useState(false);

  const activeDayObj = CALENDAR_DAYS.find((d) => d.iso === selectedDay) || CALENDAR_DAYS[0];

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultForm.name.trim() || !consultForm.email.includes('@') || !consultForm.country.trim()) {
      setConsultError('Please enter your name, valid email address, and country of residence.');
      return;
    }
    setConsultError('');
    setConsultConfirmed(true);
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteForm.name.trim() || !quoteForm.email.includes('@') || !quoteForm.country.trim()) {
      setQuoteError('Please complete all required contact fields.');
      return;
    }
    setQuoteError('');
    setQuoteConfirmed(true);
  };

  return (
    <div className="pt-16 lg:pt-20">
      <section className="bg-gradient-to-br from-[#0F2C4C] via-[#133860] to-[#1B5187] text-white py-14 sm:py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
          <div>
            <Eyebrow dark>CLIENT ENGAGEMENT</Eyebrow>
            <MaskReveal immediate delay={0.08} className="mt-4">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white max-w-2xl leading-[1.1]">
                Speak With a Senior Expat Tax Advisor
              </h1>
            </MaskReveal>
            <p className="mt-4 text-base text-white/80 max-w-xl">
              Reserve a 30-minute video strategy call across US, European, or Asia-Pacific time zones—or request a detailed flat-fee engagement quote.
            </p>
          </div>

          <div className="inline-flex bg-[#0F2C4C]/85 p-1.5 border border-white/20 rounded-[3px] shrink-0 relative self-start lg:self-auto shadow-sm">
            {(['consultation', 'quote'] as const).map((tabKey) => {
              const active = activeTab === tabKey;
              return (
                <button
                  key={tabKey}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveTab(tabKey)}
                  className={`relative px-4 sm:px-6 py-2.5 min-h-[42px] text-xs font-semibold rounded-[2px] transition-colors cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B24C] ${
                    active ? 'text-[#0F2C4C]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="contact-mode-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#E5B24C] rounded-[2px] -z-10"
                    />
                  )}
                  {tabKey === 'consultation' ? 'Book a Consultation' : 'Request a Quote'}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#E2ECF6] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 bg-white border border-[#102A45]/14 rounded-[4px] p-6 sm:p-8 lg:p-10 shadow-sm">
            {activeTab === 'consultation' ? (
              consultConfirmed ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-10 sm:py-12 text-center space-y-4"
                >
                  <CheckCircle2 className="w-12 h-12 text-[#1B5CA3] mx-auto" />
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
                    Consultation Confirmed
                  </h2>
                  <p className="text-sm text-[#102A45]/75 max-w-md mx-auto">
                    Your 30-minute video session for <strong className="text-[#102A45]">{activeDayObj.date} at {selectedSlot}</strong> ({timezone}) has been reserved for {consultForm.name}. Calendar invitation sent to {consultForm.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setConsultConfirmed(false)}
                    className="mt-4 px-6 py-2.5 min-h-[44px] border border-[#102A45]/20 text-xs font-medium text-[#102A45] rounded-[3px] hover:border-[#1B5CA3] hover:text-[#1B5CA3] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                  >
                    Modify Appointment
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleBookSubmit} className="space-y-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#102A45]/10">
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-[#102A45]">
                        Select Date &amp; Advisor Availability
                      </h2>
                      <p className="text-xs text-[#102A45]/60 mt-1">
                        30-minute diagnostic consultation · Video conference link issued automatically
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe2 className="w-4 h-4 text-[#1B5CA3] shrink-0" aria-hidden="true" />
                      <select
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        aria-label="Timezone"
                        className="text-xs border border-[#102A45]/18 rounded-[3px] px-3 py-2.5 bg-[#F2F6FB] text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                      >
                        <option>Europe/London (GMT/BST)</option>
                        <option>Europe/Berlin &amp; Paris (CET)</option>
                        <option>America/New_York (EST)</option>
                        <option>Asia/Singapore &amp; Tokyo (SGT/JST)</option>
                        <option>Australia/Sydney (AEST)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="md:col-span-7">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#102A45]/60 mb-3 flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#1B5CA3]" aria-hidden="true" />
                        <span>Available Dates (December)</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        {CALENDAR_DAYS.map((day) => {
                          const active = day.iso === selectedDay;
                          return (
                            <button
                              key={day.iso}
                              type="button"
                              aria-pressed={active}
                              onClick={() => {
                                setSelectedDay(day.iso);
                                setSelectedSlot(day.slots[0]);
                              }}
                              className={`px-4 py-3 min-h-[56px] text-left border rounded-[3px] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3] ${
                                active
                                  ? 'bg-[#1B5CA3] text-white border-[#1B5CA3]'
                                  : 'bg-[#F2F6FB] text-[#102A45] border-[#102A45]/14 hover:border-[#1B5CA3]'
                              }`}
                            >
                              <div className="text-xs font-semibold">{day.date}</div>
                              <div
                                className={`text-[11px] font-mono mt-0.5 ${
                                  active ? 'text-white/85' : 'text-[#102A45]/55'
                                }`}
                              >
                                {day.slots.length} slots open
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="md:col-span-5">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#102A45]/60 mb-3 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#1B5CA3]" aria-hidden="true" />
                        <span>Time Slots ({activeDayObj.date})</span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-1 gap-2.5">
                        {activeDayObj.slots.map((slot) => {
                          const active = slot === selectedSlot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setSelectedSlot(slot)}
                              className={`w-full px-4 py-3 min-h-[44px] text-center font-mono text-xs font-semibold border rounded-[3px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3] ${
                                active
                                  ? 'bg-[#1B5CA3] text-white border-[#1B5CA3]'
                                  : 'bg-white text-[#102A45] border-[#102A45]/18 hover:border-[#1B5CA3]'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#102A45]/10 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="consult-name" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        value={consultForm.name}
                        onChange={(e) => setConsultForm({ ...consultForm, name: e.target.value })}
                        placeholder="Full name"
                        className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                      />
                    </div>
                    <div>
                      <label htmlFor="consult-email" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="consult-email"
                        type="email"
                        value={consultForm.email}
                        onChange={(e) => setConsultForm({ ...consultForm, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                      />
                    </div>
                    <div>
                      <label htmlFor="consult-country" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                        Country of Residence *
                      </label>
                      <input
                        id="consult-country"
                        type="text"
                        value={consultForm.country}
                        onChange={(e) => setConsultForm({ ...consultForm, country: e.target.value })}
                        placeholder="e.g. United Kingdom, Switzerland"
                        className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                      />
                    </div>
                    <div>
                      <label htmlFor="consult-topic" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                        Primary Advisory Topic
                      </label>
                      <select
                        id="consult-topic"
                        value={consultForm.topic}
                        onChange={(e) => setConsultForm({ ...consultForm, topic: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                      >
                        <option>Annual Expat Compliance (1040 / FBAR)</option>
                        <option>Streamlined Amnesty (SFOP / SDOP)</option>
                        <option>Foreign Corporation / GILTI (5471)</option>
                        <option>Foreign Trusts, Gifts &amp; Estates (3520)</option>
                        <option>Relocation, Dual-Status or Expatriation (8854)</option>
                      </select>
                    </div>
                  </div>

                  {consultError && (
                    <p className="text-xs text-[#B91C1C] font-medium" role="alert">
                      {consultError}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <span className="text-xs font-mono text-[#1B5CA3] font-semibold">
                      SELECTED: {activeDayObj.date} · {selectedSlot}
                    </span>
                    <KineticButton type="submit" variant="gold">
                      Confirm Consultation Slot
                    </KineticButton>
                  </div>
                </form>
              )
            ) : quoteConfirmed ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-10 sm:py-12 text-center space-y-4"
              >
                <CheckCircle2 className="w-12 h-12 text-[#1B5CA3] mx-auto" />
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#102A45]">
                  Flat-Fee Quote Request Received
                </h2>
                <p className="text-sm text-[#102A45]/75 max-w-md mx-auto">
                  Thank you, {quoteForm.name}. Our onboarding team will send a tailored fixed-fee proposal covering {quoteForm.yearsNeeded} in {quoteForm.country} to {quoteForm.email} within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setQuoteConfirmed(false)}
                  className="mt-4 px-6 py-2.5 min-h-[44px] border border-[#102A45]/20 text-xs font-medium text-[#102A45] rounded-[3px] hover:border-[#1B5CA3] hover:text-[#1B5CA3] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5CA3]"
                >
                  Request Another Quote
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-6">
                <div className="pb-5 border-b border-[#102A45]/10">
                  <h2 className="font-serif text-2xl font-semibold text-[#102A45]">
                    Request a Fixed-Fee Engagement Quote
                  </h2>
                  <p className="text-xs text-[#102A45]/60 mt-1">
                    Receive an itemized engagement scope and transparent flat fee prior to onboarding.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="quote-name" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={quoteForm.name}
                      onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-email" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      value={quoteForm.email}
                      onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-country" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                      Country of Residence *
                    </label>
                    <input
                      id="quote-country"
                      type="text"
                      value={quoteForm.country}
                      onChange={(e) => setQuoteForm({ ...quoteForm, country: e.target.value })}
                      placeholder="e.g. Germany, Canada, Singapore"
                      className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-profile" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                      Client Profile
                    </label>
                    <select
                      id="quote-profile"
                      value={quoteForm.clientType}
                      onChange={(e) => setQuoteForm({ ...quoteForm, clientType: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                    >
                      <option>Individual / Family</option>
                      <option>Business Owner / Founder (CFC)</option>
                      <option>Accidental American / Catch-Up</option>
                      <option>Trusts, Gifts &amp; Private Wealth</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="quote-years" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                      Filing Years Required
                    </label>
                    <select
                      id="quote-years"
                      value={quoteForm.yearsNeeded}
                      onChange={(e) => setQuoteForm({ ...quoteForm, yearsNeeded: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                    >
                      <option>Current Tax Year Only</option>
                      <option>Streamlined Amnesty (3 Returns + 6 FBARs)</option>
                      <option>Prior Amendment (1040-X)</option>
                      <option>Final Expatriation (Form 8854)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="quote-entities" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                      Foreign Corporations / PFICs / Trusts
                    </label>
                    <select
                      id="quote-entities"
                      value={quoteForm.entities}
                      onChange={(e) => setQuoteForm({ ...quoteForm, entities: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                    >
                      <option>None</option>
                      <option>1 Foreign Corporation (Form 5471)</option>
                      <option>Foreign Mutual Funds / ETFs (PFIC 8621)</option>
                      <option>Foreign Trust or Gift &gt;$100k (Form 3520)</option>
                      <option>Multiple Entities / Complex</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="quote-notes" className="block text-xs font-medium text-[#102A45]/80 mb-1.5">
                    Additional Scoping Context
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={4}
                    value={quoteForm.notes}
                    onChange={(e) => setQuoteForm({ ...quoteForm, notes: e.target.value })}
                    placeholder="Indicate US state ties, foreign pensions, rental properties, or specific deadlines..."
                    className="w-full px-4 py-3 bg-[#F2F6FB] border border-[#102A45]/16 rounded-[3px] text-sm text-[#102A45] focus:outline-none focus:border-[#1B5CA3]"
                  />
                </div>

                {quoteError && (
                  <p className="text-xs text-[#B91C1C] font-medium" role="alert">
                    {quoteError}
                  </p>
                )}

                <div className="flex justify-end">
                  <KineticButton type="submit" variant="gold">
                    Submit Quote Request
                  </KineticButton>
                </div>
              </form>
            )}
          </div>

          {/* Office & Direct Channels — Trust Navy Contrast Box */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#133860] text-white border border-white/15 border-t-[3px] border-t-[#D99E32] rounded-[4px] p-6 sm:p-8 shadow-xl">
              <Eyebrow dark>GLOBAL DESKS</Eyebrow>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                Offices &amp; Direct Contacts
              </h3>

              <div className="mt-6 space-y-6 text-sm">
                <div className="pb-5 border-b border-white/15">
                  <div className="flex items-center gap-2 text-[#E5B24C] text-xs font-semibold uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>London · EMEA Hub</span>
                  </div>
                  <p className="mt-1.5 text-white/85">22 Bishopsgate, Level 34, London EC2N 4BQ</p>
                  <p className="mt-1 font-mono text-xs text-white/65">+44 20 7946 0821</p>
                </div>

                <div className="pb-5 border-b border-white/15">
                  <div className="flex items-center gap-2 text-[#E5B24C] text-xs font-semibold uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>New York · US Headquarters</span>
                  </div>
                  <p className="mt-1.5 text-white/85">450 Lexington Ave, Suite 1800, New York, NY 10017</p>
                  <p className="mt-1 font-mono text-xs text-white/65">+1 (212) 555-0194</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-[#E5B24C] text-xs font-semibold uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Singapore · APAC Desk</span>
                  </div>
                  <p className="mt-1.5 text-white/85">12 Marina Boulevard, Tower 3, Singapore 018982</p>
                  <p className="mt-1 font-mono text-xs text-white/65">+65 6812 4400</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 flex items-center gap-3 text-xs text-white/90">
                <Mail className="w-4 h-4 text-[#E5B24C] shrink-0" aria-hidden="true" />
                <span className="font-mono font-medium">advisory@ustaxexpats.com</span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
