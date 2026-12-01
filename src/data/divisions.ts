export interface Division {
  slug: string;
  index: string;
  title: string;
  eyebrow: string;
  shortDesc: string;
  heroSummary: string;
  situations: {
    title: string;
    detail: string;
  }[];
  serviceSlugs: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const DIVISIONS: Division[] = [
  {
    slug: 'individuals-and-families',
    index: '01',
    title: 'Individuals & Families',
    eyebrow: 'PRIVATE CLIENT TAX',
    shortDesc:
      'Annual Form 1040 preparation, Foreign Earned Income Exclusion optimization, Foreign Tax Credits, and multi-jurisdiction family filing strategies.',
    heroSummary:
      'Comprehensive annual US tax preparation and cross-border planning for salaried professionals, remote workers, academics, and dual-income expat households worldwide.',
    situations: [
      {
        title: 'Dual-Citizen & Non-US Spouse Marriages',
        detail:
          'Evaluating Married Filing Separately vs. Head of Household with qualifying dependents vs. Section 6013(g) election to shield a non-resident spouse from unnecessary IRS exposure.',
      },
      {
        title: 'FEIE vs. Foreign Tax Credit Modeling',
        detail:
          'Comparing Form 2555 exclusion against Form 1116 tax credits across high-tax European jurisdictions, territorial regimes, and refundable Child Tax Credit eligibility.',
      },
      {
        title: 'Local Retirement & Savings Accounts',
        detail:
          'Ensuring employer-sponsored pensions, ISAs, TFSAs, and Superannuation accounts are accurately classified under treaty articles and foreign trust rules.',
      },
      {
        title: 'Foreign Bank & Brokerage Reporting',
        detail:
          'Coordinating FinCEN Form 114 (FBAR) and Form 8938 FATCA thresholds across joint accounts, mortgage escrow holdings, and custodial family accounts.',
      },
    ],
    serviceSlugs: [
      'expat-tax-returns',
      'fbar-filing',
      'fatca-compliance',
      'feie-and-ftc',
      'non-us-spouse',
      'foreign-pensions',
    ],
    faqs: [
      {
        question: 'Do I still have to file a US return if my foreign income is below the FEIE limit?',
        answer:
          'Yes. The Foreign Earned Income Exclusion is an affirmative election claimed on Form 2555 attached to a timely filed Form 1040. If your gross worldwide income exceeds standard filing thresholds, you must file even when zero US tax is owed.',
      },
      {
        question: 'Can my non-US citizen spouse be excluded from US tax reporting?',
        answer:
          'Yes. By filing Married Filing Separately (or Head of Household if you have a qualifying dependent), your non-resident alien spouse generally remains outside the US tax net while you preserve your personal compliance.',
      },
      {
        question: 'When is the Child Tax Credit refundable for Americans abroad?',
        answer:
          'To claim the refundable Additional Child Tax Credit on Schedule 8812, you must have earned income taxed after credits—meaning utilizing the Foreign Tax Credit (Form 1116) instead of the FEIE is often materially more valuable for parents.',
      },
    ],
  },
  {
    slug: 'business-owners-and-entrepreneurs',
    index: '02',
    title: 'Business Owners & Entrepreneurs',
    eyebrow: 'CORPORATE & FOUNDER ADVISORY',
    shortDesc:
      'Form 5471, 8865, and 8858 entity compliance, GILTI mitigation, Subpart F structuring, and cross-border founder compensation planning.',
    heroSummary:
      'Specialized corporate compliance and international tax structuring for US founders operating foreign limited companies, holding structures, partnerships, and consulting practices abroad.',
    situations: [
      {
        title: 'Controlled Foreign Corporations (CFCs)',
        detail:
          'Preparing Form 5471 schedules, calculating Section 951A GILTI inclusions, and evaluating Section 962 elections or High-Tax Exceptions to prevent punitive double taxation.',
      },
      {
        title: 'US LLCs Held by Expats Abroad',
        detail:
          'Resolving hybrid-entity mismatches where a single-member US LLC is disregarded by the IRS but treated as an opaque corporation by your host country tax authority.',
      },
      {
        title: 'Self-Employment & Totalization Agreements',
        detail:
          'Claiming exemptions from the 15.3% US self-employment tax when contributing to a qualifying foreign social security system under a bilateral Totalization Agreement.',
      },
      {
        title: 'Cross-Border Capital Transfers',
        detail:
          'Tracking Section 926 outbound property transfers, intercompany management fees, and dividend repatriation planning.',
      },
    ],
    serviceSlugs: [
      'foreign-corporate-filings',
      'gilti-and-subpart-f',
      'totalization-agreements',
      'cross-border-tax-planning',
      'expat-tax-returns',
    ],
    faqs: [
      {
        question: 'What is the penalty for missing Form 5471 for a foreign company?',
        answer:
          'Failure to file Form 5471 carries an automatic $10,000 penalty per foreign corporation per year, plus additional $10,000 continuation penalties and potential 10% reductions in Foreign Tax Credits.',
      },
      {
        question: 'Does the Section 962 election eliminate GILTI tax?',
        answer:
          'Section 962 allows an individual US shareholder to be taxed at corporate rates (21%) and claim deemed-paid foreign corporate tax credits (up to 80%), frequently reducing current GILTI tax to zero in jurisdictions with corporate tax rates above 13.125%.',
      },
      {
        question: 'Should I form a US LLC if I live permanently in Europe or the UK?',
        answer:
          'Often no. Many European tax authorities treat US LLCs as corporations rather than pass-through entities, denying foreign tax credit alignment. We model both structures before incorporation.',
      },
    ],
  },
  {
    slug: 'accidental-americans-and-catch-up',
    index: '03',
    title: 'Accidental Americans & Catch-Up Filers',
    eyebrow: 'AMNESTY & STREAMLINED',
    shortDesc:
      'Penalty-free Streamlined Foreign Offshore Procedures, Delinquent FBAR submissions, and clean multi-year compliance restoration.',
    heroSummary:
      'Discreet, structured IRS amnesty representation for individuals born in the US who grew up abroad, and expats who fell behind on annual tax or FBAR obligations.',
    situations: [
      {
        title: 'Streamlined Foreign Offshore Procedures (SFOP)',
        detail:
          'Filing three years of back Form 1040 returns, six years of FBARs, and Form 14653 non-willfulness certification with zero offshore penalties.',
      },
      {
        title: 'FATCA Bank Freeze & W-9 Demands',
        detail:
          'Rapid remediation when a European or Asian financial institution requests a US TIN/SSN or threatens account closure under FATCA intergovernmental rules.',
      },
      {
        title: 'Delinquent International Information Returns',
        detail:
          'Evaluating reasonable-cause submissions for unfiled Forms 3520, 5471, or 8938 when all underlying income was already reported.',
      },
      {
        title: 'Pathway to Renunciation Compliance',
        detail:
          'Establishing five full years of compliant tax filings prior to expatriation so you avoid Covered Expatriate status under Section 877A.',
      },
    ],
    serviceSlugs: [
      'streamlined-sfop-sdop',
      'delinquent-submissions',
      'amended-returns',
      'fbar-filing',
      'renunciation-expatriation',
    ],
    faqs: [
      {
        question: 'Do I qualify for Streamlined Foreign Offshore Procedures if I never had a Social Security Number?',
        answer:
          'Yes, though obtaining an SSN (or resolving TIN documentation) is required to e-file or process returns cleanly. We guide Accidental Americans through the exact sequence without triggering penalties.',
      },
      {
        question: 'How many years of tax returns does the IRS require under Streamlined Amnesty?',
        answer:
          'The SFOP requires the last 3 delinquent tax years for which the due date (including extensions) has passed, plus 6 years of delinquent FBAR filings.',
      },
      {
        question: 'What if I owe back US tax after applying Foreign Tax Credits?',
        answer:
          'Most residents in treaty countries owe zero US tax once credits or exclusions are applied. Under SFOP, if tax is owed, interest applies from the original due date, but failure-to-file, failure-to-pay, and FBAR penalties are waived.',
      },
    ],
  },
  {
    slug: 'moving-abroad-and-returning',
    index: '04',
    title: 'Moving Abroad & Returning to the US',
    eyebrow: 'RELOCATION & RESIDENCY',
    shortDesc:
      'Dual-status arrival/departure returns, sticky-state residency termination, pre-move asset restructuring, and repatriation planning.',
    heroSummary:
      'Strategic tax transition engineering before your departure or repatriation—protecting investment portfolios, terminating sticky state ties, and aligning calendar-year vs. split-year regimes.',
    situations: [
      {
        title: 'Terminating Sticky State Tax Residency',
        detail:
          'Breaking domicile cleanly in California, New York, Virginia, or New Jersey before departure so your overseas salary is not subject to ongoing state income tax.',
      },
      {
        title: 'Pre-Move Portfolio & PFIC Audit',
        detail:
          'Restructuring US mutual funds or foreign ETFs prior to establishing foreign residency to avoid dual PFIC / PRIIPs regulatory deadlocks.',
      },
      {
        title: 'Split-Year & Dual-Status Filings',
        detail:
          'Coordinating Physical Presence Test 330-day rolling windows via Form 2350 extensions during your transition year.',
      },
      {
        title: 'Repatriation & Unwinding Foreign Entities',
        detail:
          'Step-up basis planning, pension rollover analysis, and foreign corporation liquidation timing before returning to US domestic tax residency.',
      },
    ],
    serviceSlugs: [
      'relocation-dual-status',
      'state-tax-residency-exit',
      'cross-border-tax-planning',
      'equity-compensation',
      'pfic-compliance',
    ],
    faqs: [
      {
        question: 'Can California or New York still tax me after I move overseas?',
        answer:
          'Yes, if you fail to formally sever domicile and statutory residency ties. These states aggressively audit expats who retain driver licenses, voter registration, or leased property without documented intent to relocate indefinitely.',
      },
      {
        question: 'Should I use Form 2350 if I moved abroad mid-year?',
        answer:
          'Often yes. Form 2350 grants an extension beyond October 15 specifically to allow newly relocated taxpayers to meet the 330-day Physical Presence Test window.',
      },
      {
        question: 'What happens to my RSUs granted in the US after I move abroad?',
        answer:
          'Restricted stock units are sourced on a work-day ratio between grant and vest dates, requiring careful multi-jurisdictional sourcing on Form 1116 to prevent double taxation.',
      },
    ],
  },
  {
    slug: 'green-card-holders-abroad',
    index: '05',
    title: 'Green Card Holders Abroad',
    eyebrow: 'LAWFUL PERMANENT RESIDENTS',
    shortDesc:
      'Long-term resident compliance, Form 8833 treaty tie-breaker elections, Form I-407 abandonment consequences, and exit tax analysis.',
    heroSummary:
      'Targeted US tax counsel for Lawful Permanent Residents living outside the United States—navigating the eight-year long-term resident threshold and treaty tie-breaker risks.',
    situations: [
      {
        title: 'Ongoing Worldwide Tax Obligation',
        detail:
          'Understanding that a Green Card carries full US tax residency even if the physical card has expired—until formally surrendered via Form I-407 or judicial determination.',
      },
      {
        title: 'The 8-of-15 Year Exit Tax Trap',
        detail:
          'Tracking the statutory eight-year clock to avoid triggering Covered Expatriate exit tax under IRC Section 877A upon relinquishment.',
      },
      {
        title: 'Treaty Tie-Breaker Elections (Form 8833)',
        detail:
          'Analyzing when claiming non-resident treaty status on Form 1040-NR protects current income vs. accidentally triggering an immediate deemed expatriation event.',
      },
      {
        title: 'Form 8854 Initial & Annual Filings',
        detail:
          'Preparing final dual-status returns and Form 8854 certifications following Form I-407 submission.',
      },
    ],
    serviceSlugs: [
      'renunciation-expatriation',
      'tax-treaties',
      'relocation-dual-status',
      'streamlined-sfop-sdop',
      'expat-tax-returns',
    ],
    faqs: [
      {
        question: 'If my Green Card expired 5 years ago, am I still a US tax resident?',
        answer:
          'Yes. Under IRC Section 7701(b)(6), US tax residency continues until Lawful Permanent Resident status is formally rescinded by filing Form I-407 with USCIS or administrative/judicial revocation.',
      },
      {
        question: 'Does claiming a tax treaty tie-breaker end my Green Card tax obligations?',
        answer:
          'If you have held a Green Card in at least 8 of the last 15 tax years, electing treaty non-residency counts as an expatriating act under Section 877A—potentially triggering the exit tax immediately.',
      },
      {
        question: 'Do Green Card holders abroad need to file FBARs?',
        answer:
          'Yes, unless a valid treaty tie-breaker election is carefully coordinated, though FinCEN rules for FBAR residency follow slightly different statutory definitions than Title 26 income tax.',
      },
    ],
  },
  {
    slug: 'high-net-worth-trusts-estates',
    index: '06',
    title: 'High-Net-Worth, Trusts & Estates',
    eyebrow: 'PRIVATE WEALTH & FIDUCIARY',
    shortDesc:
      'Form 3520 / 3520-A foreign trust reporting, cross-border inheritance structuring, PFIC remediation, and estate tax treaty planning.',
    heroSummary:
      'Institutional-grade US international tax compliance for private clients, family offices, beneficiaries of non-US trusts, and cross-border estate planners.',
    situations: [
      {
        title: 'Foreign Trusts & Inheritances (Forms 3520 & 3520-A)',
        detail:
          'Reporting distributions from foreign family trusts, gifts exceeding $100,000 from non-US persons, and avoiding the 35% statutory non-filing penalty.',
      },
      {
        title: 'PFIC & Complex Portfolio Remediation',
        detail:
          'Calculating Section 1291 excess distributions, Qualified Electing Fund (QEF), and Mark-to-Market elections on Form 8621 for foreign funds and holding vehicles.',
      },
      {
        title: 'Cross-Border Gift & Estate Tax Treaties',
        detail:
          'Structuring marital transfers to non-US citizen spouses (QDOT planning) and navigating the $60,000 non-resident alien US-situs estate exemption.',
      },
      {
        title: 'Net Investment Income Tax (Form 8960)',
        detail:
          'Managing the 3.8% NIIT on passive capital gains, foreign rental portfolios, and carried interest structures where standard Foreign Tax Credits cannot offset NIIT.',
      },
    ],
    serviceSlugs: [
      'foreign-trusts-and-gifts',
      'gift-and-estate-tax',
      'pfic-compliance',
      'foreign-property',
      'cross-border-tax-planning',
    ],
    faqs: [
      {
        question: 'Do I owe US tax when receiving an inheritance from a non-US parent?',
        answer:
          'Generally, the US does not tax the recipient on a foreign bequest itself. However, if the gift or inheritance from a non-resident alien exceeds $100,000 in a calendar year, you must file Form 3520—or face penalties up to 25% of the gift.',
      },
      {
        question: 'Why are European ETFs and mutual funds penalized by the IRS?',
        answer:
          'Non-US pooled investment funds are classified as Passive Foreign Investment Companies (PFICs), subjecting gains to the highest marginal ordinary income rates plus compounding daily interest charges on Form 8621.',
      },
      {
        question: 'Are Foreign Tax Credits usable against the 3.8% Net Investment Income Tax?',
        answer:
          'Under IRS regulations, standard Foreign Tax Credits generally cannot offset the Section 1411 Net Investment Income Tax unless a specific bilateral tax treaty provides an independent credit mechanism.',
      },
    ],
  },
];
