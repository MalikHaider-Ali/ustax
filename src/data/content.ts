export interface Testimonial {
  id: string;
  quote: string;
  outcome: string;
  name: string;
  role: string;
  location: string;
  division: string;
}

export interface Article {
  slug: string;
  title: string;
  category: 'Compliance' | 'Investments & PFIC' | 'Business Owners' | 'Life Events';
  publishedDate: string;
  readTime: string;
  author: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
  }[];
  relatedServiceSlug: string;
}

export interface FaqItem {
  id: string;
  category: 'General Filing' | 'FEIE & Credits' | 'FBAR & FATCA' | 'Amnesty & Catch-Up' | 'Business & Entities';
  question: string;
  answer: string;
}

export interface DeadlineEvent {
  id: string;
  monthIndex: number; // 0-11
  monthLabel: string;
  day: string;
  title: string;
  countrySlug: string; // 'us-federal' or country slug
  countryLabel: string;
  appliesTo: string;
  formReference: string;
  detail: string;
}

export interface PricingTier {
  id: string;
  name: string;
  audience: 'individual' | 'business';
  price: string;
  cadence: string;
  description: string;
  featured?: boolean;
  includes: string[];
  ctaLabel: string;
}

export interface TeamMember {
  name: string;
  credentials: string;
  title: string;
  office: string;
  bio: string;
  specialties: string[];
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'After relocating from San Francisco to London, our previous domestic accountant overlooked both my UK Ltd company and California residency exit. US Tax Expats rebuilt three years under Streamlined procedures and structured a Section 962 election.',
    outcome: '$0 IRS penalties assessed · $41,200 saved in California exit & GILTI tax',
    name: 'Jonathan Hargrove',
    role: 'Managing Director, Meridian Quantitative',
    location: 'London, United Kingdom',
    division: 'Business Owners & Entrepreneurs',
  },
  {
    id: 't2',
    quote:
      'My French bank froze my investment account over a missing W-9 and FATCA declaration. Within four weeks, their Enrolled Agents assembled six years of FBARs and Form 14653 without triggering a single penalty.',
    outcome: '6 years of FBARs & 3 returns accepted penalty-free in 28 days',
    name: 'Claire Beaumont-Voss',
    role: 'Senior Product Counsel, Atelier Cloud',
    location: 'Paris, France',
    division: 'Accidental Americans & Catch-Up Filers',
  },
  {
    id: 't3',
    quote:
      'Switching from the Foreign Earned Income Exclusion to Form 1116 Foreign Tax Credits unlocked five years of refundable Child Tax Credits for our three children born in Munich—something our prior online software missed.',
    outcome: '$14,850 retroactive IRS tax refund recovered via Form 1040-X',
    name: 'Dr. Hannah Lindemann',
    role: 'Chief Medical Officer, Bavarian BioSystems',
    location: 'Munich, Germany',
    division: 'Individuals & Families',
  },
  {
    id: 't4',
    quote:
      'When my parents passed away in Zurich, I faced an overwhelming web of Form 3520 foreign inheritance disclosures and Swiss trust questions. Their cross-border estate team handled every Ogden filing seamlessly.',
    outcome: '100% penalty protection on $1.8M cross-border inheritance disclosure',
    name: 'Marcello Bernasconi',
    role: 'Principal Architect, Studio Bernasconi',
    location: 'Zurich, Switzerland',
    division: 'High-Net-Worth, Trusts & Estates',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'hq1',
    category: 'General Filing',
    question: 'Do I have to file a US tax return if I already pay higher income taxes abroad?',
    answer:
      'Yes. The United States taxes based on citizenship and permanent residency rather than physical domicile. Even when Foreign Tax Credits (Form 1116) or the Foreign Earned Income Exclusion (Form 2555) reduce your US tax bill to zero, you must still file Form 1040 annually if your worldwide gross income exceeds standard IRS thresholds.',
  },
  {
    id: 'hq2',
    category: 'FEIE & Credits',
    question: 'Should I choose the Foreign Earned Income Exclusion (Form 2555) or Foreign Tax Credits (Form 1116)?',
    answer:
      'In low-tax or 0%-tax jurisdictions (such as the UAE or Singapore), the FEIE and Foreign Housing Exclusion usually yield the lowest tax. In higher-tax jurisdictions (such as the UK, Germany, France, Canada, or Australia), Foreign Tax Credits often outperform the FEIE because they generate 10-year tax credit carryforwards, preserve IRA contribution eligibility, and unlock refundable Child Tax Credits.',
  },
  {
    id: 'hq3',
    category: 'FBAR & FATCA',
    question: 'What is the difference between the FBAR (FinCEN 114) and FATCA Form 8938?',
    answer:
      'The FBAR is filed electronically with FinCEN whenever your aggregate non-US financial accounts exceed $10,000 at any single moment in the year. Form 8938 is attached directly to your IRS Form 1040 at higher thresholds ($200,000 year-end / $300,000 anytime for single expats abroad) and includes private foreign company shares and trusts.',
  },
  {
    id: 'hq4',
    category: 'Amnesty & Catch-Up',
    question: 'I have not filed US taxes in years. Will I face IRS penalties if I come forward now?',
    answer:
      'If your prior non-filing was non-willful and you resided outside the United States for at least 330 days in one of the last three years, the IRS Streamlined Foreign Offshore Procedures (SFOP) allow you to catch up with 3 years of returns and 6 years of FBARs with zero offshore penalties.',
  },
  {
    id: 'hq5',
    category: 'Business & Entities',
    question: 'Does owning a foreign limited company trigger extra IRS forms even if I take no salary?',
    answer:
      'Yes. Owning 10% or more of a foreign corporation generally requires Form 5471—and owning >50% triggers Controlled Foreign Corporation (CFC) and GILTI reporting (Form 8992)—regardless of whether the company made a distribution. Missing Form 5471 carries an automatic $10,000 penalty per year.',
  },
  {
    id: 'hq6',
    category: 'General Filing',
    question: 'How does US Tax Expats coordinate with my local accountant overseas?',
    answer:
      'We regularly collaborate directly with UK Chartered Accountants, German Steuerberater, Canadian CPAs, and Swiss fiduciary counsel—aligning fiscal-year vs. calendar-year cutoffs, dividend timing, and tax payment dates so credits never go unused.',
  },
];

export const ALL_FAQS: FaqItem[] = [
  ...HOME_FAQS,
  {
    id: 'fq7',
    category: 'General Filing',
    question: 'What are the exact filing deadlines for Americans living overseas?',
    answer:
      'While April 15 remains the statutory payment deadline (interest accrues on unpaid balances after April 15), US citizens and resident aliens living outside the US receive an automatic filing extension to June 15. Filing Form 4868 extends your return to October 15, and a discretionary request can extend to December 15.',
  },
  {
    id: 'fq8',
    category: 'FEIE & Credits',
    question: 'Does the Foreign Earned Income Exclusion cover self-employment tax?',
    answer:
      'No. Form 2555 eliminates federal income tax up to the annual cap, but does not exempt net self-employment earnings from the 15.3% Social Security & Medicare tax on Schedule SE. Exemption from SE tax requires a valid Certificate of Coverage under a bilateral Totalization Agreement.',
  },
  {
    id: 'fq9',
    category: 'FBAR & FATCA',
    question: 'Do foreign pensions like UK SIPPs or Australian Superannuation count toward the FBAR?',
    answer:
      'Defined-contribution foreign pensions with an identifiable account balance held in your name (including UK SIPPs, Australian Super, and Canadian RRSPs) are reportable on both the FBAR and Form 8938. Government social security schemes (such as UK State Pension) are excluded.',
  },
  {
    id: 'fq10',
    category: 'Amnesty & Catch-Up',
    question: 'What happens if I only missed FBARs while filing my Form 1040s on time?',
    answer:
      'If all underlying foreign income was properly reported and taxed on your timely Form 1040s, you may qualify for Delinquent FBAR Submission Procedures rather than Streamlined Offshore Procedures—resolving missed reports without penalty.',
  },
  {
    id: 'fq11',
    category: 'Business & Entities',
    question: 'Can a Section 962 election protect my foreign corporation from GILTI tax?',
    answer:
      'Yes. Electing Section 962 lets an individual US shareholder be taxed on GILTI at corporate rates (with the 50% Section 250 deduction and up to 80% deemed-paid foreign corporate tax credits), often reducing current US GILTI tax to zero where local corporate tax exceeds 13.125%.',
  },
  {
    id: 'fq12',
    category: 'General Filing',
    question: 'Do I still owe state income tax after moving out of the United States?',
    answer:
      'It depends on your former state. States such as California, New York, Virginia, and South Carolina assert continuing residency unless you formally sever domicile—closing local ties and satisfying statutory non-residency safe harbors.',
  },
];

export const ARTICLES: Article[] = [
  {
    slug: 'feie-vs-ftc-strategic-guide',
    title: 'FEIE vs. Foreign Tax Credits: Modeling the 5-Year Decision',
    category: 'Compliance',
    publishedDate: 'November 2026',
    readTime: '6 min read',
    author: 'Eleanor Vance, CPA',
    summary:
      'Why choosing Form 2555 out of habit can cost expat families thousands in lost Child Tax Credits, Roth IRA access, and expiring tax credit carryforwards.',
    relatedServiceSlug: 'feie-and-ftc',
    sections: [
      {
        heading: 'The Default Software Trap',
        body: 'Consumer tax platforms default Americans abroad into Form 2555 (Foreign Earned Income Exclusion) because it is straightforward to compute. Yet in jurisdictions where local income taxes already exceed US federal marginal rates, excluding your salary wastes valuable foreign tax credits and eliminates refundable Schedule 8812 Child Tax Credits.',
      },
      {
        heading: 'Preserving 10-Year Carryforwards & Retirement Savings',
        body: 'Electing Form 1116 Foreign Tax Credits allows excess foreign tax paid in high-tax years to bank forward for 10 years—providing a critical buffer if you later receive an equity vest, consulting bonus, or relocate to a lower-tax country. Additionally, unexcluded taxable compensation keeps Roth IRA and Backdoor Roth contributions legal.',
      },
      {
        heading: 'When Revocation Makes Sense',
        body: 'Switching from Form 2555 to Form 1116 triggers a five-year statutory revocation lockout under IRC §911(e)(2). We model five-year forward income projections—including planned relocations and equity liquidity events—before executing a revocation.',
      },
    ],
  },
  {
    slug: 'navigating-pfic-priips-deadlock',
    title: 'Breaking the US PFIC & EU PRIIPs Investment Deadlock',
    category: 'Investments & PFIC',
    publishedDate: 'October 2026',
    readTime: '7 min read',
    author: 'Julian Mercier, Esq., CPA',
    summary:
      'How American investors in Europe and the UK can build compliant, diversified portfolios without triggering confiscatory Form 8621 taxation.',
    relatedServiceSlug: 'pfic-compliance',
    sections: [
      {
        heading: 'Why European Brokers Block US ETFs',
        body: 'Under EU and UK PRIIPs regulations, retail brokers cannot sell US-domiciled ETFs (like Vanguard VTI or VOO) without a European Key Information Document. Conversely, buying European-domiciled UCITS ETFs exposes US citizens to IRS Passive Foreign Investment Company (PFIC) penalties.',
      },
      {
        heading: 'Compliant Structural Alternatives',
        body: 'Americans abroad generally resolve this deadlock through one of three compliant channels: qualifying for Elective Professional Client status, working with US-registered expat-friendly custodial platforms that maintain MiFID/SEC dual registration, or constructing direct-indexing portfolios of individual corporate equities.',
      },
      {
        heading: 'Remediating Existing PFIC Holdings',
        body: 'If you already hold foreign mutual funds or Stocks & Shares ISAs, timing your divestment alongside Mark-to-Market (§1296) or purging elections minimizes compounding §1291 interest charges.',
      },
    ],
  },
  {
    slug: 'gilti-section-962-founders-abroad',
    title: 'Section 962 & High-Tax Exceptions for US Founders Abroad',
    category: 'Business Owners',
    publishedDate: 'October 2026',
    readTime: '8 min read',
    author: 'Marcus Thorne, CPA, MST',
    summary:
      'Practical Form 5471 and Form 8992 strategies for Americans owning UK Ltds, German GmbHs, Singapore Pte Ltds, and UAE Free Zone companies.',
    relatedServiceSlug: 'gilti-and-subpart-f',
    sections: [
      {
        heading: 'The Unmitigated Individual GILTI Burden',
        body: 'Without proactive structuring, an individual US shareholder owning >50% of a foreign corporation must include active retained corporate profits in personal taxable income at ordinary rates up to 37%—even if no dividend was paid.',
      },
      {
        heading: 'Applying the High-Tax Exception vs. Section 962',
        body: 'If your company’s effective local corporate tax rate exceeds 18.9% (90% of the 21% US corporate rate), the annual GILTI High-Tax Exclusion removes tested income cleanly. In lower-tax jurisdictions like Singapore (17%), Ireland (12.5%), or the UAE (9%), an annual Section 962 election lets you compute tax at corporate rates with the 50% §250 deduction and 80% indirect tax credits.',
      },
    ],
  },
  {
    slug: 'foreign-inheritance-form-3520-trap',
    title: 'Receiving a Foreign Inheritance? Avoid the 25% Form 3520 Penalty',
    category: 'Life Events',
    publishedDate: 'September 2026',
    readTime: '5 min read',
    author: 'Claire Sato, EA, TEP',
    summary:
      'Why tax-free inheritances and gifts from non-US relatives over $100,000 still require paper Form 3520 compliance—and how to avoid Ogden penalties.',
    relatedServiceSlug: 'foreign-trusts-and-gifts',
    sections: [
      {
        heading: 'Tax-Free Does Not Mean Reporting-Free',
        body: 'Under US law, an inheritance or lifetime gift received from a non-resident alien parent is generally free of US federal income tax. Yet IRC Section 6039F mandates reporting on Form 3520 whenever aggregate gifts or bequests from foreign individuals exceed $100,000 in a calendar year.',
      },
      {
        heading: 'Critical Distinction: Direct Bequest vs. Estate Trust',
        body: 'If a non-US parent’s will directs assets into a continuing foreign testamentary trust rather than distributing outright, the reporting shifts from Part IV (Foreign Gifts) to Parts I–III (Foreign Trusts), carrying steep 35% distribution penalties and March 15 Form 3520-A deadlines.',
      },
    ],
  },
  {
    slug: 'california-new-york-residency-exit',
    title: 'Severing California & New York Tax Residency Before Moving Abroad',
    category: 'Compliance',
    publishedDate: 'August 2026',
    readTime: '6 min read',
    author: 'Eleanor Vance, CPA',
    summary:
      'Step-by-step documentation checklist to satisfy California’s 546-day safe harbor and break New York statutory domicile cleanly.',
    relatedServiceSlug: 'state-tax-residency-exit',
    sections: [
      {
        heading: 'Why States Ignore the Federal FEIE',
        body: 'Unlike the IRS, California, New Jersey, and several other states do not conform to IRC Section 911. If the Franchise Tax Board deems you a California domiciliary while working in Tokyo or London, 100% of your overseas wages remain taxable at up to 13.3%.',
      },
      {
        heading: 'Executing the Clean Exit Checklist',
        body: 'Establish clear objective evidence of non-US domicile: obtain a long-term overseas residence visa and lease, surrender state driver licenses where permissible, update voter registration to overseas absentee status, and limit return visits strictly below statutory day limits.',
      },
    ],
  },
  {
    slug: 'streamlined-amnesty-vs-delinquent-fbar',
    title: 'SFOP vs. Delinquent FBAR Procedures: Selecting the Right Amnesty Track',
    category: 'Compliance',
    publishedDate: 'August 2026',
    readTime: '5 min read',
    author: 'Claire Sato, EA, TEP',
    summary:
      'How to evaluate whether you need full 3-year Streamlined Foreign Offshore remediation or targeted Delinquent FBAR filings.',
    relatedServiceSlug: 'streamlined-sfop-sdop',
    sections: [
      {
        heading: 'Diagnosing Compliance Gaps Precisely',
        body: 'If you have never filed Form 1040s—or filed returns that omitted foreign interest, dividends, or pensions—Streamlined Foreign Offshore Procedures (SFOP) with Form 14653 is your cleanest penalty-free path.',
      },
      {
        heading: 'When Delinquent FBAR Suffices',
        body: 'If you timely filed every Form 1040 reporting all worldwide income accurately and only overlooked the separate FinCEN Form 114 treasury filing, Delinquent FBAR Submission Procedures allow direct remediation without amending tax returns.',
      },
    ],
  },
  {
    slug: 'uk-fig-regime-us-expats',
    title: 'Post-Non-Dom UK Planning: The 4-Year FIG Regime for Americans',
    category: 'Life Events',
    publishedDate: 'July 2026',
    readTime: '6 min read',
    author: 'Julian Mercier, Esq., CPA',
    summary:
      'What replacing the UK remittance basis with the 4-year Foreign Income and Gains regime means for US citizens moving to or residing in London.',
    relatedServiceSlug: 'cross-border-tax-planning',
    sections: [
      {
        heading: 'How the 4-Year FIG Regime Changes US–UK Tax Flow',
        body: 'For Americans arriving in the UK after 10 years of non-UK residency, the 4-year FIG exemption allows US investment income to stay free of UK tax—though US tax remains payable at federal rates. After Year 4, full UK worldwide alignment begins, shifting US taxpayers onto Form 1116 credit parity.',
      },
    ],
  },
  {
    slug: 'totalization-certificate-self-employed',
    title: 'How Freelancers Abroad Legally Eliminate 15.3% US Self-Employment Tax',
    category: 'Business Owners',
    publishedDate: 'June 2026',
    readTime: '5 min read',
    author: 'Marcus Thorne, CPA, MST',
    summary:
      'Obtaining a Certificate of Coverage across 30+ Totalization partner countries—and entity alternatives in non-treaty nations like Israel or UAE.',
    relatedServiceSlug: 'totalization-agreements',
    sections: [
      {
        heading: 'Why Form 2555 Never Cancels Schedule SE',
        body: 'Thousands of self-employed digital nomads and consultants mistakenly assume claiming the FEIE wipes out all US taxes. In reality, Schedule SE assesses 15.3% Social Security & Medicare tax on net profit unless you attach a valid Certificate of Coverage from a Totalization partner nation.',
      },
    ],
  },
];

export const DEADLINE_EVENTS: DeadlineEvent[] = [
  {
    id: 'd1',
    monthIndex: 0,
    monthLabel: 'January',
    day: 'Jan 15',
    title: 'Q4 Prior-Year Estimated Tax Payment (Form 1040-ES)',
    countrySlug: 'us-federal',
    countryLabel: 'US Federal',
    appliesTo: 'Self-employed expats & high-income investors',
    formReference: 'Form 1040-ES',
    detail: 'Final quarterly installment for prior calendar tax year to avoid IRC §6654 underpayment interest.',
  },
  {
    id: 'd2',
    monthIndex: 0,
    monthLabel: 'January',
    day: 'Jan 31',
    title: 'UK HMRC Self Assessment Online Filing & Balancing Payment',
    countrySlug: 'united-kingdom',
    countryLabel: 'United Kingdom',
    appliesTo: 'UK tax residents',
    formReference: 'HMRC SA100 / SA106',
    detail: 'Deadline for UK tax year ended prior April 5. Note: paying before Dec 31 is often strategic for US Paid-Basis FTCs.',
  },
  {
    id: 'd3',
    monthIndex: 2,
    monthLabel: 'March',
    day: 'Mar 15',
    title: 'Foreign Grantor Trust Annual Return Due (Form 3520-A)',
    countrySlug: 'us-federal',
    countryLabel: 'US Federal',
    appliesTo: 'US grantors/owners of foreign trusts',
    formReference: 'Form 3520-A / Form 7004',
    detail: 'Strict 15th day of 3rd month deadline; file Form 7004 before March 15 to extend to September 15.',
  },
  {
    id: 'd4',
    monthIndex: 2,
    monthLabel: 'March',
    day: 'Mar 15',
    title: 'Japan Final Income Tax Return (Kakutei Shinkoku)',
    countrySlug: 'japan',
    countryLabel: 'Japan',
    appliesTo: 'Japan tax residents',
    formReference: 'NTA Return / Kokugai Zaisan',
    detail: 'Both Japanese income tax filing and Overseas Asset Statement (>¥50M) are due March 15.',
  },
  {
    id: 'd5',
    monthIndex: 2,
    monthLabel: 'March',
    day: 'Mar 31',
    title: 'Spain Modelo 720 Foreign Asset Declaration',
    countrySlug: 'spain',
    countryLabel: 'Spain',
    appliesTo: 'Spanish tax residents with >€50k abroad',
    formReference: 'Modelo 720',
    detail: 'Mandatory reporting of US bank accounts, brokerages, and US real estate exceeding €50,000.',
  },
  {
    id: 'd6',
    monthIndex: 3,
    monthLabel: 'April',
    day: 'Apr 15',
    title: 'US Tax Payment Deadline & Q1 Estimated Payment',
    countrySlug: 'us-federal',
    countryLabel: 'US Federal',
    appliesTo: 'All US citizens & Green Card holders',
    formReference: 'Form 1040 / 1040-ES / FinCEN 114',
    detail: 'Interest begins accruing on any unpaid US federal tax balance after April 15 even with overseas filing extensions.',
  },
  {
    id: 'd7',
    monthIndex: 3,
    monthLabel: 'April',
    day: 'Apr 18',
    title: 'Singapore IRAS E-Filing Deadline',
    countrySlug: 'singapore',
    countryLabel: 'Singapore',
    appliesTo: 'Singapore tax residents',
    formReference: 'IRAS Form B1 / B',
    detail: 'Annual IRAS electronic tax filing for preceding calendar year income.',
  },
  {
    id: 'd8',
    monthIndex: 3,
    monthLabel: 'April',
    day: 'Apr 30',
    title: 'Canada & Mexico Annual Income Tax Filings',
    countrySlug: 'canada',
    countryLabel: 'Canada & Mexico',
    appliesTo: 'Employed residents in Canada & Mexico',
    formReference: 'CRA T1 / SAT Declaración Anual',
    detail: 'Standard individual filing deadline (June 15 for Canadian self-employed; T1135 foreign asset disclosure also due).',
  },
  {
    id: 'd9',
    monthIndex: 4,
    monthLabel: 'May',
    day: 'May 01',
    title: 'Netherlands Annual Belastingdienst Return',
    countrySlug: 'netherlands',
    countryLabel: 'Netherlands',
    appliesTo: 'Dutch tax residents',
    formReference: 'Aangifte Inkomstenbelasting',
    detail: 'Standard filing date for Dutch Box 1/2/3 returns unless extension requested.',
  },
  {
    id: 'd10',
    monthIndex: 5,
    monthLabel: 'June',
    day: 'Jun 15',
    title: 'Automatic Expat Filing Deadline (2-Month Overseas Extension)',
    countrySlug: 'us-federal',
    countryLabel: 'US Federal',
    appliesTo: 'US citizens/residents living abroad on Apr 15',
    formReference: 'Form 1040 / Form 4868 / Q2 1040-ES',
    detail: 'Automatic filing deadline for Americans abroad. File Form 4868 by June 15 to extend until October 15.',
  },
  {
    id: 'd11',
    monthIndex: 5,
    monthLabel: 'June',
    day: 'Jun 30',
    title: 'Spain & Portugal Annual Income Tax Filings',
    countrySlug: 'portugal',
    countryLabel: 'Portugal & Spain',
    appliesTo: 'Portuguese & Spanish tax residents',
    formReference: 'Modelo 3 / Declaración de la Renta',
    detail: 'Final filing window for Portuguese Modelo 3 (with Anexo J foreign IBANs) and Spanish IRPF.',
  },
  {
    id: 'd12',
    monthIndex: 6,
    monthLabel: 'July',
    day: 'Jul 31',
    title: 'Germany Self-Prepared Income Tax Deadline',
    countrySlug: 'germany',
    countryLabel: 'Germany',
    appliesTo: 'German tax residents without Steuerberater',
    formReference: 'Einkommensteuererklärung',
    detail: 'Self-prepared filing deadline (extended automatically when represented by a German Steuerberater).',
  },
  {
    id: 'd13',
    monthIndex: 8,
    monthLabel: 'September',
    day: 'Sep 15',
    title: 'Extended Foreign Grantor Trust (3520-A) & Q3 1040-ES',
    countrySlug: 'us-federal',
    countryLabel: 'US Federal',
    appliesTo: 'Trust owners & estimated taxpayers',
    formReference: 'Form 3520-A / Form 1040-ES',
    detail: 'Final extended deadline for Form 3520-A (when Form 7004 was filed by March 15) and Q3 federal estimates.',
  },
  {
    id: 'd14',
    monthIndex: 9,
    monthLabel: 'October',
    day: 'Oct 15',
    title: 'Extended Form 1040 & Automatic FBAR Final Deadline',
    countrySlug: 'us-federal',
    countryLabel: 'US Federal',
    appliesTo: 'All extended expat filers & FBAR filers',
    formReference: 'Form 1040 / FinCEN 114 / Form 3520 / Form 5471',
    detail: 'Primary extended due date for Form 1040, Form 3520, Form 5471, and automatic FBAR extension.',
  },
  {
    id: 'd15',
    monthIndex: 9,
    monthLabel: 'October',
    day: 'Oct 31',
    title: 'Australia Self-Lodged Return & Italy Modello Redditi',
    countrySlug: 'australia',
    countryLabel: 'Australia & Italy',
    appliesTo: 'Australian & Italian tax residents',
    formReference: 'ATO Tax Return / Modello Redditi PF',
    detail: 'ATO self-lodgement cutoff for prior June 30 fiscal year; Italian Redditi PF & Quadro RW due.',
  },
  {
    id: 'd16',
    monthIndex: 11,
    monthLabel: 'December',
    day: 'Dec 15',
    title: 'Discretionary Expat Final Extension Deadline',
    countrySlug: 'us-federal',
    countryLabel: 'US Federal',
    appliesTo: 'Expats granted discretionary IRS letter extension',
    formReference: 'Form 1040 (Letter Extension)',
    detail: 'Final calendar-year extension granted upon written IRS request prior to October 15.',
  },
  {
    id: 'd17',
    monthIndex: 11,
    monthLabel: 'December',
    day: 'Dec 31',
    title: 'Year-End Tax Payment & Foreign Tax Credit Cut-Off',
    countrySlug: 'us-federal',
    countryLabel: 'US Federal',
    appliesTo: 'Paid-basis Form 1116 taxpayers & UK/AU expats',
    formReference: 'Form 1116 / Form 2555',
    detail: 'Final day to remit foreign tax payments to qualify for current-year Paid-Basis Form 1116 credits.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'ind-essential',
    name: 'Expat Essential',
    audience: 'individual',
    price: '$590',
    cadence: 'per tax year · flat fee',
    description: 'For salaried employees and remote workers abroad with straightforward banking and standard W-2/foreign payroll.',
    includes: [
      'Federal Form 1040 preparation & e-filing',
      'Form 2555 (FEIE) or Form 1116 (FTC) optimization',
      'Up to 5 foreign accounts on FinCEN 114 (FBAR)',
      'Schedule B foreign account compliance',
      'Form 4868 / Form 2350 filing extensions',
      'Direct CPA review & secure portal archive',
    ],
    ctaLabel: 'Select Expat Essential',
  },
  {
    id: 'ind-comprehensive',
    name: 'Expat Comprehensive',
    audience: 'individual',
    price: '$1,150',
    cadence: 'per tax year · flat fee',
    featured: true,
    description: 'For families, homeowners, equity-compensated executives, and investors managing cross-border assets and pensions.',
    includes: [
      'Everything in Expat Essential',
      'Dual FEIE + FTC multi-year tax credit carryforward modeling',
      'Schedule 8812 Child Tax Credit optimization',
      'Form 8938 FATCA & unlimited FBAR accounts',
      '1 Foreign or US Rental Property (Schedule E + ADS)',
      '1 State Tax Exit / Non-Resident return + 1 Pension treaty review',
    ],
    ctaLabel: 'Select Comprehensive',
  },
  {
    id: 'ind-private',
    name: 'Private Client & Amnesty',
    audience: 'individual',
    price: '$2,450',
    cadence: 'custom scope · starting at',
    description: 'For Streamlined Offshore catch-up packages, PFIC remediation, foreign trusts (3520), and expatriation (Form 8854).',
    includes: [
      '3-Year Streamlined (SFOP/SDOP) + 6-Year FBAR package',
      'Form 14653 non-willfulness legal certification',
      'Multi-fund PFIC Form 8621 calculations',
      'Form 3520 / 3520-A foreign trust & inheritance disclosures',
      'Dual-status transition or Form 8854 expatriation modeling',
      'Dedicated Enrolled Agent & Cross-Border Tax Attorney oversight',
    ],
    ctaLabel: 'Request Private Client Scope',
  },
  {
    id: 'biz-solo',
    name: 'Global Freelancer & Branch',
    audience: 'business',
    price: '$1,290',
    cadence: 'per tax year · flat fee',
    description: 'For independent consultants, contractors, and sole proprietors operating unincorporated businesses overseas.',
    includes: [
      'Personal Form 1040 + Schedule C profit & loss',
      'Schedule SE + Totalization Agreement Certificate coordination',
      'Form 8858 Foreign Branch / Disregarded Entity compliance',
      'Form 1040-ES quarterly tax installment schedule',
      'FEIE + Foreign Housing Deduction modeling',
      'FBAR (personal + business accounts up to 8 accounts)',
    ],
    ctaLabel: 'Select Global Freelancer',
  },
  {
    id: 'biz-cfc',
    name: 'Foreign Corporation (5471)',
    audience: 'business',
    price: '$2,650',
    cadence: 'per tax year · entity + 1040',
    featured: true,
    description: 'End-to-end compliance for US founders owning a UK Ltd, German GmbH, Singapore Pte Ltd, UAE FZCO, or Canadian Corp.',
    includes: [
      'Complete Form 1040 personal return + FBAR + Form 8938',
      'Form 5471 (Categories 1–5) & US GAAP account translation',
      'Form 8992 GILTI calculation & High-Tax Exception testing',
      'Section 962 corporate-rate election modeling',
      'PTEP retained earnings ledger & dividend planning',
      '30-minute annual strategy call with local accountant coordination',
    ],
    ctaLabel: 'Select Foreign Corporation',
  },
  {
    id: 'biz-multi',
    name: 'Multi-Entity & Holding Group',
    audience: 'business',
    price: '$4,500',
    cadence: 'custom retainer · starting at',
    description: 'For multi-jurisdictional corporate groups, foreign partnerships (8865), cross-border M&A, and family holding companies.',
    includes: [
      'Multiple Forms 5471, 8865, and Form 926 capital transfers',
      'Subpart F & multi-tier GILTI consolidation',
      'Intercompany transfer pricing & management fee review',
      'Check-the-Box (Form 8832) entity restructuring analysis',
      'Quarterly advisory sessions with Partner CPA & Tax Counsel',
      'Priority IRS notice & audit defense representation',
    ],
    ctaLabel: 'Schedule Corporate Scoping',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Eleanor Vance, CPA',
    credentials: 'CPA (NY) · MST · Managing Partner',
    title: 'Head of Private Client & Treaty Advisory',
    office: 'London & New York',
    bio: 'Former Big Four International Tax Director with 19 years advising US executives, dual-citizen families, and diplomatic personnel across Europe and North America.',
    specialties: ['Treaty Tie-Breakers', 'State Residency Exits', 'Foreign Pensions'],
  },
  {
    name: 'Julian Mercier, Esq., CPA',
    credentials: 'JD · LLM (Taxation) · CPA · Partner',
    title: 'Chair of Offshore Amnesty & Corporate Structuring',
    office: 'London & Zurich',
    bio: 'Dual-qualified US tax attorney and CPA specializing in Streamlined Offshore disclosures, Controlled Foreign Corporations (Form 5471), and IRC §877A expatriation.',
    specialties: ['SFOP / SDOP Amnesty', 'CFCs & GILTI (§962)', 'Form 8854 Expatriation'],
  },
  {
    name: 'Marcus Thorne, CPA, MST',
    credentials: 'CPA (CA) · Master of Science in Taxation',
    title: 'Director of Cross-Border Business & Equity',
    office: 'New York & Singapore',
    bio: 'Advises venture-backed founders and technology executives in Singapore, Dublin, and Tel Aviv on multi-jurisdictional RSUs, Form 8865 partnerships, and IP transfers.',
    specialties: ['Equity Sourcing', 'Form 5471 / 8865', 'PFIC Remediation'],
  },
  {
    name: 'Claire Sato, EA, TEP',
    credentials: 'IRS Enrolled Agent · STEP Trust & Estate Practitioner',
    title: 'Director of Trusts, Estates & IRS Representation',
    office: 'Tokyo & London',
    bio: 'Represents Americans worldwide before IRS Examination and Appeals, specializing in Form 3520/3520-A foreign trust compliance and non-US spousal estate planning.',
    specialties: ['Forms 3520 / 3520-A', 'IRS Audit Defense', 'Cross-Border Estates'],
  },
];
