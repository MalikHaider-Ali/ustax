export interface TaxFormItem {
  slug: string;
  code: string;
  plainEnglishTitle: string;
  group: string;
  whatItIs: string;
  whoFiles: string;
  deadline: string;
  penalty: string;
  relatedServiceSlugs: string[];
  relatedFormSlugs: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const FORM_GROUPS: {
  id: string;
  title: string;
  description: string;
  formSlugs: string[];
}[] = [
  {
    id: 'core-return',
    title: 'Core Return',
    description: 'Primary federal income tax filings, supplemental income schedules, and overseas deadline extensions.',
    formSlugs: ['1040', 'schedule-b', 'schedule-c-se', 'schedule-e', '1040-x', '1040-nr', '1040-es', '4868', '2350'],
  },
  {
    id: 'foreign-income-credits',
    title: 'Foreign Income & Credits',
    description: 'Exclusions, bilateral tax credits, treaty disclosures, NIIT, and family/retirement basis schedules.',
    formSlugs: ['2555', '1116', '8833', 'schedule-8812', '8960', '8606'],
  },
  {
    id: 'foreign-accounts',
    title: 'Foreign Accounts',
    description: 'Treasury account reporting, FATCA asset statements, and Passive Foreign Investment Company filings.',
    formSlugs: ['fbar-fincen-114', '8938', '8621'],
  },
  {
    id: 'foreign-entities',
    title: 'Foreign Entities',
    description: 'Information returns for foreign corporations, partnerships, disregarded branches, GILTI, and capital transfers.',
    formSlugs: ['5471', '8865', '8858', '8992', '926'],
  },
  {
    id: 'trusts-gifts-estates',
    title: 'Trusts/Gifts/Estates',
    description: 'Reporting for foreign trusts, large cross-border inheritances/gifts, and federal transfer taxes.',
    formSlugs: ['3520', '3520-a', '709', '706'],
  },
  {
    id: 'programs-expatriation',
    title: 'Programs & Expatriation',
    description: 'Streamlined Offshore non-willfulness certifications and final citizenship/Green Card exit statements.',
    formSlugs: ['14653', '14654', '8854'],
  },
];

export const TAX_FORMS: TaxFormItem[] = [
  // 1. Core Return
  {
    slug: '1040',
    code: 'Form 1040',
    plainEnglishTitle: 'U.S. Individual Income Tax Return',
    group: 'Core Return',
    whatItIs: 'The primary federal tax return reporting worldwide income, exclusions, foreign tax credits, and tax liability for US citizens and resident aliens.',
    whoFiles: 'Any US citizen or Green Card holder whose gross worldwide income exceeds IRS filing thresholds—including $5 for Married Filing Separately.',
    deadline: 'April 15 (automatic extension to June 15 for Americans residing abroad; October 15 with Form 4868).',
    penalty: '5% per month Failure-to-File penalty up to 25% of unpaid tax, plus compounding interest from April 15.',
    relatedServiceSlugs: ['expat-tax-returns', 'feie-and-ftc', 'state-tax-residency-exit'],
    relatedFormSlugs: ['2555', '1116', 'schedule-b', '4868'],
    faqs: [
      {
        question: 'Must I file Form 1040 if all my income is taxed in my host country?',
        answer: 'Yes. Foreign Tax Credits and the FEIE only take effect when affirmatively claimed on a filed Form 1040.',
      },
    ],
  },
  {
    slug: 'schedule-b',
    code: 'Schedule B',
    plainEnglishTitle: 'Interest, Ordinary Dividends & Foreign Accounts Checkboxes',
    group: 'Core Return',
    whatItIs: 'Reports taxable interest and dividends—and critically contains Part III checkboxes declaring ownership or signature authority over foreign financial accounts and trusts.',
    whoFiles: 'Filers with >$1,500 of interest/dividends, or ANY taxpayer with a foreign bank/brokerage account or foreign trust interest regardless of balance.',
    deadline: 'Filed concurrently with Form 1040 (June 15 / October 15 abroad).',
    penalty: 'Inaccurate Part III "No" answers are frequently cited by the IRS as evidence of FBAR willfulness.',
    relatedServiceSlugs: ['expat-tax-returns', 'fbar-filing', 'fatca-compliance'],
    relatedFormSlugs: ['1040', 'fbar-fincen-114', '8938', '3520'],
    faqs: [
      {
        question: 'Do I check Yes in Part III if my foreign account has under $10,000?',
        answer: 'Line 7a has two questions: you check Yes to having a foreign account, and No to the second box if the aggregate balance never exceeded $10,000.',
      },
    ],
  },
  {
    slug: 'schedule-c-se',
    code: 'Schedule C / SE',
    plainEnglishTitle: 'Sole Proprietorship Profit & Self-Employment Tax',
    group: 'Core Return',
    whatItIs: 'Reports freelance, consulting, or unincorporated business revenue/expenses (Schedule C) and calculates the 15.3% Social Security & Medicare tax (Schedule SE).',
    whoFiles: 'Independent contractors, digital nomads, and self-employed professionals operating abroad without an incorporated entity.',
    deadline: 'Filed with Form 1040; quarterly payments due via Form 1040-ES if SE tax is owed.',
    penalty: 'Underpayment penalties for missed quarterly SE tax installments plus loss of Totalization exemption if undocumented.',
    relatedServiceSlugs: ['totalization-agreements', 'expat-tax-returns', 'foreign-corporate-filings'],
    relatedFormSlugs: ['1040', '1040-es', '8858', '2555'],
    faqs: [
      {
        question: 'Can I still deduct business expenses if I claim the FEIE?',
        answer: 'Yes, Schedule C net profit is computed first, though business deductions allocable to excluded income may be subject to Form 2555 scaling.',
      },
    ],
  },
  {
    slug: 'schedule-e',
    code: 'Schedule E',
    plainEnglishTitle: 'Supplemental Income from Foreign & US Rental Real Estate',
    group: 'Core Return',
    whatItIs: 'Reports gross rental receipts, mortgage interest, management fees, and 30-year or 40-year ADS depreciation on foreign and US investment properties.',
    whoFiles: 'Americans owning residential or commercial rental property overseas or keeping a US rental home while living abroad.',
    deadline: 'Filed concurrently with Form 1040.',
    penalty: 'Allowed-or-allowable depreciation recapture on future sale if depreciation schedules are omitted.',
    relatedServiceSlugs: ['foreign-property', 'expat-tax-returns', 'state-tax-residency-exit'],
    relatedFormSlugs: ['1040', '1116', '8960'],
    faqs: [
      {
        question: 'Do foreign rental properties use the 27.5-year US depreciation schedule?',
        answer: 'No. Residential rental property located outside the US must use the Alternative Depreciation System (ADS): 30 years (placed in service 2018+) or 40 years (pre-2018).',
      },
    ],
  },
  {
    slug: '1040-x',
    code: 'Form 1040-X',
    plainEnglishTitle: 'Amended U.S. Individual Income Tax Return',
    group: 'Core Return',
    whatItIs: 'Corrects previously filed federal tax returns to add missing international forms, revoke/switch FEIE to Foreign Tax Credits, or fix Streamlined Offshore years.',
    whoFiles: 'Expats correcting prior-year omissions, claiming retroactive Child Tax Credits, or entering SDOP/SFOP.',
    deadline: 'Within 3 years of original filing (or 10 years specifically for Foreign Tax Credit adjustments).',
    penalty: 'Late amendment with additional tax due triggers interest; timely Streamlined amendments waive penalties.',
    relatedServiceSlugs: ['amended-returns', 'streamlined-sfop-sdop', 'irs-notices-representation'],
    relatedFormSlugs: ['1040', '14653', '14654', '1116'],
    faqs: [
      {
        question: 'Can Form 1040-X be e-filed for international returns?',
        answer: 'Recent tax years (typically current year and 2 prior years) can be e-filed; Streamlined Offshore packages still require wet-ink certified paper submission.',
      },
    ],
  },
  {
    slug: '1040-nr',
    code: 'Form 1040-NR',
    plainEnglishTitle: 'U.S. Nonresident Alien Income Tax Return',
    group: 'Core Return',
    whatItIs: 'Reports US-source income for non-resident aliens, serves as the non-resident half of Dual-Status arrival/departure returns, and accompanies Form 8854 expatriations.',
    whoFiles: 'Foreign nationals with US rentals or wages, Green Card holders making a treaty tie-breaker election, and dual-status movers.',
    deadline: 'April 15 (if US wages subject to withholding) or June 15 (if no US wages).',
    penalty: 'Disallowance of all deductions and credits if filed more than 16 months past the original due date.',
    relatedServiceSlugs: ['relocation-dual-status', 'renunciation-expatriation', 'tax-treaties'],
    relatedFormSlugs: ['1040', '8833', '8854', 'schedule-e'],
    faqs: [
      {
        question: 'Do I file Form 1040-NR if I am leaving the US permanently?',
        answer: 'If you surrender a Green Card or renounce citizenship mid-year, you typically file a Dual-Status return combining Form 1040-NR and Form 1040.',
      },
    ],
  },
  {
    slug: '1040-es',
    code: 'Form 1040-ES',
    plainEnglishTitle: 'Estimated Quarterly Tax Payment Vouchers',
    group: 'Core Return',
    whatItIs: 'Calculates and remits quarterly federal tax installments when income is not subject to US payroll withholding.',
    whoFiles: 'Self-employed expats without Totalization coverage, high earners above the FEIE cap, and investors with large capital gains.',
    deadline: 'April 15, June 15, September 15, and January 15 of the following year.',
    penalty: 'IRS Section 6654 underpayment interest penalty calculated daily on missed quarterly installments.',
    relatedServiceSlugs: ['cross-border-tax-planning', 'expat-tax-returns', 'totalization-agreements'],
    relatedFormSlugs: ['1040', 'schedule-c-se', '8960'],
    faqs: [
      {
        question: 'How can I pay 1040-ES from a foreign bank account?',
        answer: 'Payments can be made online via IRS Direct Pay (from a US checking account), EFTPS, or international wire / credit card processors.',
      },
    ],
  },
  {
    slug: '4868',
    code: 'Form 4868',
    plainEnglishTitle: 'Application for Automatic Extension of Time to File',
    group: 'Core Return',
    whatItIs: 'Extends the federal income tax filing deadline from June 15 to October 15 (and enables an additional discretionary letter request to December 15).',
    whoFiles: 'Americans abroad waiting on local country tax assessments (e.g., UK Self Assessment or Australian returns) to calculate Foreign Tax Credits.',
    deadline: 'June 15 for bona fide residents/citizens living abroad on April 15.',
    penalty: 'Filing Form 4868 avoids the 5%/month Failure-to-File penalty, though any unpaid tax still accrues interest from April 15.',
    relatedServiceSlugs: ['expat-tax-returns', 'feie-and-ftc'],
    relatedFormSlugs: ['1040', '2350', '1116'],
    faqs: [
      {
        question: 'Does Form 4868 extend my FBAR deadline too?',
        answer: 'FinCEN grants an automatic FBAR extension to October 15 to all filers without requiring a separate extension form.',
      },
    ],
  },
  {
    slug: '2350',
    code: 'Form 2350',
    plainEnglishTitle: 'Special Expat Extension to Meet FEIE Presence Tests',
    group: 'Core Return',
    whatItIs: 'Requests an extension beyond October 15 specifically for newly relocated expats who need extra months to complete the 330-day Physical Presence Test or Bona Fide Residence year.',
    whoFiles: 'US taxpayers who moved abroad mid-year and will not finish their 330-day qualifying window until after October 15.',
    deadline: 'Must be filed on or before the regular/extended return due date (June 15 or October 15).',
    penalty: 'Filing prematurely without Form 2350 forces you to file without the FEIE and later amend.',
    relatedServiceSlugs: ['relocation-dual-status', 'feie-and-ftc', 'expat-tax-returns'],
    relatedFormSlugs: ['2555', '4868', '1040'],
    faqs: [
      {
        question: 'How long does Form 2350 extend the filing deadline?',
        answer: 'Typically until 30 days after the date you expect to meet the Physical Presence or Bona Fide Residence test—often into the following spring.',
      },
    ],
  },
  // 2. Foreign Income & Credits
  {
    slug: '2555',
    code: 'Form 2555',
    plainEnglishTitle: 'Foreign Earned Income Exclusion & Housing Deduction',
    group: 'Foreign Income & Credits',
    whatItIs: 'Excludes up to the annual indexed threshold (~$130,000+) of foreign wages or self-employment income plus qualifying overseas housing costs from US federal income tax.',
    whoFiles: 'Americans abroad passing either the 330-day Physical Presence Test or full-calendar-year Bona Fide Residence Test.',
    deadline: 'Attached to timely Form 1040 (including extensions) or qualifying late/Streamlined returns.',
    penalty: 'Forfeiture of exclusion if filed after an IRS non-filer notice; 5-year lockout upon revocation.',
    relatedServiceSlugs: ['feie-and-ftc', 'expat-tax-returns', 'relocation-dual-status'],
    relatedFormSlugs: ['1040', '1116', '2350', 'schedule-c-se'],
    faqs: [
      {
        question: 'Does Form 2555 cover passive dividends or capital gains?',
        answer: 'No. Only active earned income (wages, bonuses, freelance revenue) qualifies for Form 2555. Passive income requires Form 1116 credits.',
      },
    ],
  },
  {
    slug: '1116',
    code: 'Form 1116',
    plainEnglishTitle: 'Foreign Tax Credit',
    group: 'Foreign Income & Credits',
    whatItIs: 'Provides a dollar-for-dollar credit against US federal income tax for income taxes paid or accrued to a foreign government, categorized by income basket.',
    whoFiles: 'Expats living in higher-tax jurisdictions, earners above the FEIE cap, investors paying foreign dividend withholding, and parents claiming refundable Child Tax Credits.',
    deadline: 'Attached to Form 1040 (amendable up to 10 years under IRC §6511(d)(3)).',
    penalty: 'Unused credits expire after 10 years if not properly tracked across General, Passive, and Foreign Branch baskets.',
    relatedServiceSlugs: ['feie-and-ftc', 'equity-compensation', 'foreign-property', 'gilti-and-subpart-f'],
    relatedFormSlugs: ['1040', '2555', 'schedule-8812', '8992'],
    faqs: [
      {
        question: 'Can excess Foreign Tax Credits be carried forward?',
        answer: 'Yes. Unused Foreign Tax Credits can be carried back 1 year and carried forward up to 10 years within the same income category basket.',
      },
    ],
  },
  {
    slug: '8833',
    code: 'Form 8833',
    plainEnglishTitle: 'Treaty-Based Return Position Disclosure',
    group: 'Foreign Income & Credits',
    whatItIs: 'Formally notifies the IRS that you are relying on a bilateral US income tax treaty article to override or modify standard Internal Revenue Code rules.',
    whoFiles: 'Green Card holders claiming non-resident treaty status, pension recipients invoking treaty exemptions, and cross-border corporate/treaty claimants.',
    deadline: 'Attached directly to Form 1040 or Form 1040-NR.',
    penalty: '$1,000 penalty per undisclosed treaty-based position ($10,000 for C corporations) under IRC §6712.',
    relatedServiceSlugs: ['tax-treaties', 'foreign-pensions', 'gift-and-estate-tax'],
    relatedFormSlugs: ['1040-nr', '1040', '8854'],
    faqs: [
      {
        question: 'Do I need Form 8833 just to claim Foreign Tax Credits?',
        answer: 'Generally no—statutory Foreign Tax Credits under IRC §901 do not require Form 8833 unless invoking specific treaty re-sourcing rules.',
      },
    ],
  },
  {
    slug: 'schedule-8812',
    code: 'Schedule 8812',
    plainEnglishTitle: 'Credits for Qualifying Children and Other Dependents',
    group: 'Foreign Income & Credits',
    whatItIs: 'Calculates the Child Tax Credit and the refundable Additional Child Tax Credit (up to $1,700 per qualifying child under age 17 with a valid US SSN).',
    whoFiles: 'Expat parents with US-citizen children who utilize Foreign Tax Credits (Form 1116) rather than excluding all earned income on Form 2555.',
    deadline: 'Attached to Form 1040.',
    penalty: 'Claiming Form 2555 FEIE disqualifies you from the refundable Additional Child Tax Credit entirely.',
    relatedServiceSlugs: ['expat-tax-returns', 'feie-and-ftc', 'non-us-spouse'],
    relatedFormSlugs: ['1040', '1116', '2555'],
    faqs: [
      {
        question: 'Can my child born abroad qualify for the refundable Child Tax Credit?',
        answer: 'Yes, once their Consular Report of Birth Abroad (CRBA) and US Social Security Number are issued prior to the return due date (including extensions).',
      },
    ],
  },
  {
    slug: '8960',
    code: 'Form 8960',
    plainEnglishTitle: 'Net Investment Income Tax (3.8% NIIT)',
    group: 'Foreign Income & Credits',
    whatItIs: 'Assesses the additional 3.8% Medicare surtax on dividends, capital gains, passive rental income, and PFIC gains above $200k ($250k MFJ / $125k MFS).',
    whoFiles: 'High-income expats selling real estate, vesting investments, or earning passive income above statutory MAGI thresholds.',
    deadline: 'Attached to Form 1040.',
    penalty: 'Standard Foreign Tax Credits generally cannot offset NIIT—resulting in unexpected 3.8% tax bills unless treaty arguments apply.',
    relatedServiceSlugs: ['foreign-property', 'pfic-compliance', 'cross-border-tax-planning'],
    relatedFormSlugs: ['1040', 'schedule-e', '8621', '8833'],
    faqs: [
      {
        question: 'Does the Married Filing Separately threshold affect expats?',
        answer: 'Yes! Because MFS filers (often married to non-US spouses) hit the 3.8% NIIT threshold at just $125,000 MAGI, proactive planning is critical.',
      },
    ],
  },
  {
    slug: '8606',
    code: 'Form 8606',
    plainEnglishTitle: 'Nondeductible IRAs & Backdoor Roth Basis Tracking',
    group: 'Foreign Income & Credits',
    whatItIs: 'Tracks after-tax basis in Traditional IRAs, Backdoor Roth conversions, and distributions so you are not double-taxed on previously taxed contributions.',
    whoFiles: 'Expats maintaining US retirement accounts, performing Backdoor Roth conversions (when using FTC), or taking IRA distributions abroad.',
    deadline: 'Attached to Form 1040.',
    penalty: '$50 failure-to-file penalty and risk of paying tax twice on IRA basis upon retirement withdrawal.',
    relatedServiceSlugs: ['expat-tax-returns', 'feie-and-ftc', 'cross-border-tax-planning'],
    relatedFormSlugs: ['1040', '1116'],
    faqs: [
      {
        question: 'Can I contribute to a Roth IRA while living abroad?',
        answer: 'Yes—if you have unexcluded taxable compensation (for instance by using Form 1116 Foreign Tax Credits rather than excluding all wages on Form 2555) and fall under MAGI caps.',
      },
    ],
  },
  // 3. Foreign Accounts
  {
    slug: 'fbar-fincen-114',
    code: 'FinCEN 114 (FBAR)',
    plainEnglishTitle: 'Report of Foreign Bank and Financial Accounts',
    group: 'Foreign Accounts',
    whatItIs: 'Electronic Treasury disclosure listing institution names, addresses, account numbers, and peak annual USD balances for all non-US financial accounts.',
    whoFiles: 'US persons whose aggregate foreign account balances exceeded $10,000 at any single moment in the calendar year.',
    deadline: 'April 15, with an automatic extension to October 15 for all filers.',
    penalty: '$16,117+ per unfiled year (non-willful) or the greater of $100k+ / 50% of account balance per year (willful).',
    relatedServiceSlugs: ['fbar-filing', 'streamlined-sfop-sdop', 'delinquent-submissions'],
    relatedFormSlugs: ['8938', 'schedule-b', '14653'],
    faqs: [
      {
        question: 'Does the FBAR go to the IRS?',
        answer: 'No. It is filed separately through the Financial Crimes Enforcement Network (FinCEN) BSA E-Filing System.',
      },
    ],
  },
  {
    slug: '8938',
    code: 'Form 8938',
    plainEnglishTitle: 'Statement of Specified Foreign Financial Assets (FATCA)',
    group: 'Foreign Accounts',
    whatItIs: 'IRS FATCA asset disclosure reporting foreign bank accounts, brokerages, foreign pensions, private foreign stock, and foreign trust interests.',
    whoFiles: 'Expats abroad exceeding $200,000 at year-end ($300,000 anytime) single, or $400,000/$600,000 married filing jointly.',
    deadline: 'Filed directly inside Form 1040.',
    penalty: '$10,000 failure-to-file penalty (up to $60,000) plus indefinite suspension of the entire Form 1040 audit statute.',
    relatedServiceSlugs: ['fatca-compliance', 'fbar-filing', 'foreign-pensions'],
    relatedFormSlugs: ['fbar-fincen-114', '5471', '8621', '3520'],
    faqs: [
      {
        question: 'Are foreign real estate properties owned directly reported on Form 8938?',
        answer: 'Direct personal ownership of foreign real estate is NOT reported on Form 8938—though real estate held through a foreign company or trust IS reportable.',
      },
    ],
  },
  {
    slug: '8621',
    code: 'Form 8621',
    plainEnglishTitle: 'Passive Foreign Investment Company (PFIC) Return',
    group: 'Foreign Accounts',
    whatItIs: 'Annual fund-by-fund tax calculation for non-US mutual funds, ETFs, investment trusts, and pooled wrappers—handling §1291 excess distributions, QEF, or Mark-to-Market elections.',
    whoFiles: 'US persons owning non-US pooled funds exceeding $25,000 ($50,000 MFJ) or receiving any distribution/gain during the year.',
    deadline: 'Attached to Form 1040 (one Form 8621 required per individual PFIC fund).',
    penalty: 'Confiscatory highest-marginal tax + daily compounding interest + indefinite 1040 statute freeze.',
    relatedServiceSlugs: ['pfic-compliance', 'relocation-dual-status', 'cross-border-tax-planning'],
    relatedFormSlugs: ['8938', '8960', '1040'],
    faqs: [
      {
        question: 'Is a UK Stocks & Shares ISA exempt from Form 8621?',
        answer: 'No. The US-UK treaty does not recognize UK ISAs as tax-exempt pensions, so any UK/EU mutual funds or ETFs held inside an ISA trigger full PFIC Form 8621 reporting.',
      },
    ],
  },
  // 4. Foreign Entities
  {
    slug: '5471',
    code: 'Form 5471',
    plainEnglishTitle: 'Information Return for Foreign Corporations',
    group: 'Foreign Entities',
    whatItIs: 'Comprehensive US GAAP financial statements, ownership schedules, E&P tracking, and Subpart F/GILTI disclosures for US shareholders of foreign corporations.',
    whoFiles: 'US citizens/residents who are officers, directors, or 10%+ shareholders of a non-US corporation (Categories 1–5).',
    deadline: 'Attached to Form 1040 (June 15 / October 15 abroad).',
    penalty: 'Automatic $10,000 penalty per entity per year, up to $50,000 continuation penalty, plus 10% Foreign Tax Credit reduction.',
    relatedServiceSlugs: ['foreign-corporate-filings', 'gilti-and-subpart-f', 'delinquent-submissions'],
    relatedFormSlugs: ['8992', '926', '8938', '1040'],
    faqs: [
      {
        question: 'Does owning 100% of a small UK Ltd or German UG require Form 5471?',
        answer: 'Yes. Even a single-shareholder consulting company qualifies as a Controlled Foreign Corporation requiring Category 4 & Category 5 Form 5471 schedules.',
      },
    ],
  },
  {
    slug: '8865',
    code: 'Form 8865',
    plainEnglishTitle: 'Return of U.S. Persons With Respect to Foreign Partnerships',
    group: 'Foreign Entities',
    whatItIs: 'Reports partner capital accounts, K-1 equivalents, and controlled partnership balance sheets for US partners in non-US partnerships.',
    whoFiles: 'US persons owning >10% (if US-controlled >50%) or contributing >$100,000 to a foreign partnership or foreign entity taxed as a partnership.',
    deadline: 'Attached to Form 1040.',
    penalty: '$10,000 automatic penalty per partner/year + potential disallowance of partnership deductions.',
    relatedServiceSlugs: ['foreign-corporate-filings', 'cross-border-tax-planning'],
    relatedFormSlugs: ['5471', '8858', '926'],
    faqs: [
      {
        question: 'Are UK LLPs treated as corporations or partnerships for US tax?',
        answer: 'By default, a UK LLP is classified as a foreign partnership (Form 8865) unless a Form 8832 Check-the-Box election is filed to treat it as a corporation (Form 5471).',
      },
    ],
  },
  {
    slug: '8858',
    code: 'Form 8858',
    plainEnglishTitle: 'Information Return for Foreign Disregarded Entities & Branches',
    group: 'Foreign Entities',
    whatItIs: 'Reports income statements, balance sheets, and intercompany transactions for foreign single-member entities and sole-proprietor Foreign Branches.',
    whoFiles: 'US persons owning a Foreign Disregarded Entity (FDE) or operating an unincorporated Foreign Branch (QBU) abroad.',
    deadline: 'Attached to Form 1040 (or Form 5471/8865 if owned by an entity).',
    penalty: '$10,000 automatic penalty per foreign branch/entity per year.',
    relatedServiceSlugs: ['foreign-corporate-filings', 'totalization-agreements'],
    relatedFormSlugs: ['schedule-c-se', '5471', '8865', '1116'],
    faqs: [
      {
        question: 'Wait—do self-employed freelancers abroad need Form 8858?',
        answer: 'Since the TCJA added Foreign Branch rules, unincorporated self-employed expats maintaining a separate set of books or foreign business bank account frequently meet the QBU definition requiring Form 8858.',
      },
    ],
  },
  {
    slug: '8992',
    code: 'Form 8992',
    plainEnglishTitle: 'U.S. Shareholder Calculation of GILTI',
    group: 'Foreign Entities',
    whatItIs: 'Computes Global Intangible Low-Taxed Income (IRC §951A) across all Controlled Foreign Corporations owned by a US shareholder.',
    whoFiles: '10%+ US shareholders of any Controlled Foreign Corporation (>50% US-owned) calculating tested income, QBAI, and High-Tax Exclusions.',
    deadline: 'Attached to Form 1040.',
    penalty: 'Omission triggers accuracy penalties and invalidates High-Tax Exception or §962 corporate elections.',
    relatedServiceSlugs: ['gilti-and-subpart-f', 'foreign-corporate-filings'],
    relatedFormSlugs: ['5471', '1116', '1040'],
    faqs: [
      {
        question: 'Do I file Form 8992 if my CFC qualifies for the High-Tax Exception?',
        answer: 'Yes, Form 8992 is still filed with the attached High-Tax Exclusion statement showing zero net GILTI inclusion.',
      },
    ],
  },
  {
    slug: '926',
    code: 'Form 926',
    plainEnglishTitle: 'Return by a U.S. Transferor of Property to a Foreign Corporation',
    group: 'Foreign Entities',
    whatItIs: 'Reports transfers of cash (> $100,000 cumulative over 12 months), intellectual property, or tangible assets to a foreign corporation.',
    whoFiles: 'US citizens/residents capitalizing a foreign startup, wiring >$100k to a foreign company, or holding >10% immediately after transfer.',
    deadline: 'Attached to Form 1040 in the year of transfer.',
    penalty: '10% of the fair market value of transferred property (up to $100,000 penalty per transfer, uncapped if intentional).',
    relatedServiceSlugs: ['foreign-corporate-filings', 'cross-border-tax-planning'],
    relatedFormSlugs: ['5471', '8865'],
    faqs: [
      {
        question: 'Does contributing $120,000 seed capital to my own UK company trigger Form 926?',
        answer: 'Yes. Any cash transfer exceeding $100,000 in a rolling 12-month window—or any transfer of appreciated assets/IP regardless of dollar value—requires Form 926.',
      },
    ],
  },
  // 5. Trusts, Gifts & Estates
  {
    slug: '3520',
    code: 'Form 3520',
    plainEnglishTitle: 'Foreign Trusts & Receipt of Large Foreign Gifts/Inheritances',
    group: 'Trusts/Gifts/Estates',
    whatItIs: 'Discloses creations of or distributions from foreign trusts, AND reports gifts or bequests exceeding $100,000 received from non-US individuals or estates.',
    whoFiles: 'US persons receiving >$100k foreign gifts/inheritances, or grantors/beneficiaries of non-US trusts.',
    deadline: 'April 15 / June 15 / October 15 (matching Form 1040 extensions, paper-filed separately to Ogden, UT).',
    penalty: '5% per month up to 25% of gift/bequest value, or 35% of trust transfer/distribution.',
    relatedServiceSlugs: ['foreign-trusts-and-gifts', 'foreign-pensions', 'irs-notices-representation'],
    relatedFormSlugs: ['3520-a', '8938', '709', '1040'],
    faqs: [
      {
        question: 'If two non-US parents each gift me $60,000, must I file Form 3520?',
        answer: 'Yes. Gifts from related non-US individuals are aggregated toward the $100,000 threshold.',
      },
    ],
  },
  {
    slug: '3520-a',
    code: 'Form 3520-A',
    plainEnglishTitle: 'Annual Information Return of Foreign Trust With a U.S. Owner',
    group: 'Trusts/Gifts/Estates',
    whatItIs: 'Reports annual trust balance sheets, income statements, and owner/beneficiary statements for foreign grantor trusts.',
    whoFiles: 'Foreign trustees (or the US owner via Substitute Form 3520-A) of any foreign trust treated as having a US grantor/owner.',
    deadline: 'March 15 (the 15th day of the 3rd month after trust tax year-end), extendable via Form 7004 to September 15.',
    penalty: 'Greater of $10,000 or 5% of gross trust assets under IRC §6677(b).',
    relatedServiceSlugs: ['foreign-trusts-and-gifts', 'foreign-pensions'],
    relatedFormSlugs: ['3520', '8938'],
    faqs: [
      {
        question: 'Why is Form 3520-A due March 15 instead of April 15?',
        answer: 'Foreign trusts follow calendar entity deadlines rather than individual 1040 dates. Missing March 15 without Form 7004 triggers automatic $10k/5% penalties.',
      },
    ],
  },
  {
    slug: '709',
    code: 'Form 709',
    plainEnglishTitle: 'United States Gift (and Generation-Skipping Transfer) Tax Return',
    group: 'Trusts/Gifts/Estates',
    whatItIs: 'Reports lifetime taxable gifts exceeding annual exclusions ($19,000 general / $190,000 indexed for non-US citizen spouses) against your lifetime exemption.',
    whoFiles: 'US citizens/domiciliaries gifting above annual limits—especially crucial when gifting jointly owned property to a non-US spouse.',
    deadline: 'April 15 (automatically extended with Form 4868).',
    penalty: 'Up to 25% Failure-to-File penalty if gift tax is owed, plus audit risk on un-tolled valuations.',
    relatedServiceSlugs: ['gift-and-estate-tax', 'non-us-spouse', 'renunciation-expatriation'],
    relatedFormSlugs: ['706', '3520', '8854'],
    faqs: [
      {
        question: 'Does adding my non-US spouse to a property deed trigger Form 709?',
        answer: 'Potentially yes if the gifted equity exceeds the annual non-citizen spousal gift exclusion (~$185,000–$190,000).',
      },
    ],
  },
  {
    slug: '706',
    code: 'Form 706 / 706-NA',
    plainEnglishTitle: 'United States Estate (and Generation-Skipping) Tax Return',
    group: 'Trusts/Gifts/Estates',
    whatItIs: 'Reports worldwide estate assets for US citizen/domiciliary decedents (Form 706) or US-situs assets >$60,000 for non-resident alien decedents (Form 706-NA).',
    whoFiles: 'Executors of US expat estates above threshold (or electing portability), and executors of non-US decedents holding US stocks or real estate.',
    deadline: '9 months after date of death (6-month extension available via Form 4768).',
    penalty: 'Up to 25% late-filing penalty and IRS transfer-certificate freeze on US brokerage/real estate assets.',
    relatedServiceSlugs: ['gift-and-estate-tax', 'foreign-trusts-and-gifts'],
    relatedFormSlugs: ['709', '8833', '3520'],
    faqs: [
      {
        question: 'What is a Form 706-NA Transfer Certificate?',
        answer: 'US brokerages freeze accounts of deceased non-US citizens until the executor obtains an IRS Transfer Certificate confirming estate tax clearance.',
      },
    ],
  },
  // 6. Programs & Expatriation
  {
    slug: '14653',
    code: 'Form 14653',
    plainEnglishTitle: 'Certification by U.S. Person Residing Outside of the U.S. (SFOP)',
    group: 'Programs & Expatriation',
    whatItIs: 'The legal non-willfulness affidavit accompanying 3 years of back tax returns and 6 years of FBARs under the penalty-free Streamlined Foreign Offshore Procedures.',
    whoFiles: 'Americans abroad (330+ days outside the US in at least 1 of last 3 years) catching up on unfiled returns or FBARs.',
    deadline: 'No fixed statutory cutoff, though eligibility closes immediately if the IRS initiates an examination first.',
    penalty: 'Eliminates 100% of offshore FBAR, failure-to-file, and failure-to-pay penalties when accepted.',
    relatedServiceSlugs: ['streamlined-sfop-sdop', 'fbar-filing', 'renunciation-expatriation'],
    relatedFormSlugs: ['14654', '1040', 'fbar-fincen-114', '8854'],
    faqs: [
      {
        question: 'How detailed must the Form 14653 narrative be?',
        answer: 'The IRS requires specific, factual explanation of how you learned of your US filing obligations, any advice relied upon, and why omissions were non-willful.',
      },
    ],
  },
  {
    slug: '14654',
    code: 'Form 14654',
    plainEnglishTitle: 'Certification by U.S. Person Residing in the U.S. (SDOP)',
    group: 'Programs & Expatriation',
    whatItIs: 'The non-willfulness certification and 5% Miscellaneous Offshore Penalty computation schedule for Streamlined Domestic Offshore Procedures.',
    whoFiles: 'Taxpayers who already filed Form 1040 timely (not eligible for SFOP) and need to amend 3 years to add missed foreign accounts/income.',
    deadline: 'Submitted with 3 years of Form 1040-X amendments and 6 years of FBARs prior to IRS contact.',
    penalty: '5% one-time penalty on the highest year-end aggregate balance of non-compliant foreign financial assets.',
    relatedServiceSlugs: ['streamlined-sfop-sdop', 'amended-returns'],
    relatedFormSlugs: ['14653', '1040-x', 'fbar-fincen-114'],
    faqs: [
      {
        question: 'Can you file original delinquent 1040s under Form 14654 (SDOP)?',
        answer: 'No. Unlike SFOP, Domestic Offshore Procedures require that original Form 1040 returns were already filed for the 3 years (or you must evaluate Voluntary Disclosure).',
      },
    ],
  },
  {
    slug: '8854',
    code: 'Form 8854',
    plainEnglishTitle: 'Initial and Annual Expatriation Statement',
    group: 'Programs & Expatriation',
    whatItIs: 'Certifies 5 years of prior US tax compliance, tests net worth ($2M) and average tax liability thresholds, and calculates IRC §877A mark-to-market exit tax.',
    whoFiles: 'Individuals who renounced US citizenship or Long-Term Residents (8+ of 15 years) who relinquished their Green Card via Form I-407 or treaty tie-breaker.',
    deadline: 'Due with the final expatriation year tax return (June 15 / October 15).',
    penalty: '$10,000 failure-to-file penalty PLUS automatic Covered Expatriate classification triggering exit tax regardless of wealth.',
    relatedServiceSlugs: ['renunciation-expatriation', 'tax-treaties', 'streamlined-sfop-sdop'],
    relatedFormSlugs: ['1040-nr', '1040', '8833', '14653'],
    faqs: [
      {
        question: 'Does renouncing citizenship at the Embassy finish my US tax obligations?',
        answer: 'No. Receiving your Certificate of Loss of Nationality (CLN) from the State Department must be followed by filing your final dual-status return and Form 8854 with the IRS.',
      },
    ],
  },
];
