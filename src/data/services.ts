export interface ServiceItem {
  slug: string;
  groupIndex: string;
  groupTitle: string;
  title: string;
  shortDesc: string;
  heroSummary: string;
  whoNeedsThis: string[];
  timeline: {
    step: string;
    title: string;
    detail: string;
  }[];
  penaltyCallout: {
    title: string;
    riskSummary: string;
    statutoryRange: string;
  };
  relatedFormSlugs: string[];
  relatedCountrySlugs: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface ServiceGroup {
  index: string;
  title: string;
  eyebrow: string;
  summary: string;
  imageKey:
    | 'business'
    | 'plate_compliance'
    | 'plate_amnesty'
    | 'plate_treaty'
    | 'plate_assets'
    | 'plate_wealth'
    | 'plate_advisory';
  serviceSlugs: string[];
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    index: '01',
    title: 'Annual Compliance',
    eyebrow: 'CORE FILINGS',
    summary:
      'Precision preparation of Federal Form 1040, FinCEN 114 (FBAR), Form 8938 FATCA disclosures, and state domicile exit returns.',
    imageKey: 'plate_compliance',
    serviceSlugs: [
      'expat-tax-returns',
      'fbar-filing',
      'fatca-compliance',
      'state-tax-residency-exit',
    ],
  },
  {
    index: '02',
    title: 'Catch-Up & Amnesty',
    eyebrow: 'REMEDIATION',
    summary:
      'Penalty-abated Streamlined Foreign Offshore (SFOP) and Domestic Offshore (SDOP) filings, Delinquent Submissions, and Form 1040-X amendments.',
    imageKey: 'plate_amnesty',
    serviceSlugs: [
      'streamlined-sfop-sdop',
      'delinquent-submissions',
      'amended-returns',
    ],
  },
  {
    index: '03',
    title: 'Avoiding Double Taxation',
    eyebrow: 'CREDITS & TREATIES',
    summary:
      'Dynamic optimization between the Foreign Earned Income Exclusion, Foreign Tax Credits, Bilateral Tax Treaties, and Social Security Totalization.',
    imageKey: 'plate_treaty',
    serviceSlugs: [
      'feie-and-ftc',
      'tax-treaties',
      'totalization-agreements',
    ],
  },
  {
    index: '04',
    title: 'Foreign Income & Assets',
    eyebrow: 'PENSIONS & INVESTMENTS',
    summary:
      'Specialized accounting for non-US pensions, PFIC mutual fund reporting (Form 8621), foreign real estate, and cross-border equity compensation.',
    imageKey: 'plate_assets',
    serviceSlugs: [
      'foreign-pensions',
      'pfic-compliance',
      'foreign-property',
      'equity-compensation',
    ],
  },
  {
    index: '05',
    title: 'Business & Entities',
    eyebrow: 'CORPORATE COMPLIANCE',
    summary:
      'International information returns for foreign corporations, partnerships, and disregarded entities alongside GILTI and Subpart F structuring.',
    imageKey: 'business',
    serviceSlugs: [
      'foreign-corporate-filings',
      'gilti-and-subpart-f',
    ],
  },
  {
    index: '06',
    title: 'Family, Trusts & Estates',
    eyebrow: 'PRIVATE WEALTH',
    summary:
      'Non-US spouse filing elections, Form 3520/3520-A foreign trust compliance, cross-border gift reporting, and international estate tax planning.',
    imageKey: 'plate_wealth',
    serviceSlugs: [
      'non-us-spouse',
      'foreign-trusts-and-gifts',
      'gift-and-estate-tax',
    ],
  },
  {
    index: '07',
    title: 'Life Changes & Advisory',
    eyebrow: 'STRATEGIC COUNSEL',
    summary:
      'Dual-status arrival and departure returns, US citizenship or Green Card expatriation, forward tax modeling, and IRS notice representation.',
    imageKey: 'plate_advisory',
    serviceSlugs: [
      'relocation-dual-status',
      'renunciation-expatriation',
      'cross-border-tax-planning',
      'irs-notices-representation',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  // Group 01: Annual Compliance
  {
    slug: 'expat-tax-returns',
    groupIndex: '01',
    groupTitle: 'Annual Compliance',
    title: 'Expat Tax Returns (Form 1040)',
    shortDesc: 'Full-service federal tax preparation tailored for US citizens and Green Card holders living overseas.',
    heroSummary:
      'Every US citizen and permanent resident faces worldwide income reporting regardless of residence. We prepare accurate, audit-defensible Form 1040 returns aligned with your host-country tax year.',
    whoNeedsThis: [
      'US citizens earning salary, self-employment, or passive income outside the United States.',
      'Dual citizens who retain US passport obligations while residing permanently abroad.',
      'Expats seeking to claim the automatic June 15 overseas extension or October 15 Form 4868 extension.',
      'Parents abroad seeking refundable Additional Child Tax Credits on Schedule 8812.',
    ],
    timeline: [
      { step: '01', title: 'Jurisdictional Intake', detail: 'Secure organizer mapping US and local income, travel days, and housing expenses.' },
      { step: '02', title: 'FEIE vs. FTC Analysis', detail: 'Side-by-side optimization comparing Form 2555 exclusion against Form 1116 tax credits.' },
      { step: '03', title: 'Dual-CPA Review', detail: 'Senior international CPA sign-off verifying treaty articles and currency conversions.' },
      { step: '04', title: 'E-Filing & Confirmation', detail: 'Electronic transmission to the IRS with timestamped acceptance receipt and carryforward schedule.' },
    ],
    penaltyCallout: {
      title: 'Failure-to-File & Late Election Risk',
      riskSummary: 'Missing the return deadline or failing to affirmatively elect Form 2555 or Form 1116 can forfeit exclusions and trigger compounding statutory interest.',
      statutoryRange: 'Up to 25% Failure-to-File penalty on unpaid tax + loss of FEIE if IRS issues a notice first',
    },
    relatedFormSlugs: ['1040', '2555', '1116', 'schedule-b', '4868', 'schedule-8812'],
    relatedCountrySlugs: ['united-kingdom', 'canada', 'germany', 'australia', 'singapore'],
    faqs: [
      {
        question: 'When is my expat tax return due?',
        answer: 'US citizens residing abroad receive an automatic extension until June 15 (though any tax owed accrues interest from April 15). Filing Form 4868 extends the deadline to October 15, with discretionary December 15 extensions available.',
      },
      {
        question: 'What exchange rate do you use to convert foreign salary?',
        answer: 'We apply official IRS/Treasury yearly average rates for recurring salary and spot rates for discrete capital gains or dividend distributions.',
      },
    ],
  },
  {
    slug: 'fbar-filing',
    groupIndex: '01',
    groupTitle: 'Annual Compliance',
    title: 'FBAR Filing (FinCEN Form 114)',
    shortDesc: 'Mandatory Treasury reporting for aggregate foreign financial accounts exceeding $10,000.',
    heroSummary:
      'Any US person with financial interest in or signature authority over non-US bank, brokerage, pension, or cash-value insurance accounts exceeding $10,000 aggregate at any point during the year must e-file FinCEN Form 114.',
    whoNeedsThis: [
      'Individuals whose combined non-US account balances exceeded $10,000 USD on any single day.',
      'Corporate officers or employees with signature authority over a foreign employer bank account.',
      'Joint account holders sharing accounts with a non-US spouse or family member.',
    ],
    timeline: [
      { step: '01', title: 'Account Inventory', detail: 'Cataloging IBANs, institutions, and joint/signature authority relationships.' },
      { step: '02', title: 'Maximum Value Verification', detail: 'Converting highest single-day balances using official Treasury December 31 rates.' },
      { step: '03', title: 'BSA E-Filing Prep', detail: 'Preparing standalone FinCEN 114 submission separate from the IRS Form 1040.' },
      { step: '04', title: 'BSA Tracking ID', detail: 'Delivering official FinCEN BSA ID confirmation for your permanent compliance archive.' },
    ],
    penaltyCallout: {
      title: 'Severe Non-Willful & Willful FBAR Penalties',
      riskSummary: 'FinCEN penalties apply per unfiled report (following Bittner v. United States) for non-willful omissions, and escalate dramatically for willful disregard.',
      statutoryRange: '$16,117+ per unfiled year (non-willful, inflation-adjusted) or up to 50% of balance (willful)',
    },
    relatedFormSlugs: ['fbar-fincen-114', '8938', 'schedule-b', '14653'],
    relatedCountrySlugs: ['switzerland', 'united-kingdom', 'germany', 'france', 'uae'],
    faqs: [
      {
        question: 'Does the $10,000 limit apply per account or combined?',
        answer: 'It applies to the aggregate sum of all foreign accounts. If you hold three accounts peaking at $4,000 each on the same day, you must report all three.',
      },
      {
        question: 'Are foreign pensions included on the FBAR?',
        answer: 'Defined-contribution pensions with identifiable individual account balances (such as UK SIPPs, Australian Super, or Canadian RRSPs) are generally reportable on the FBAR.',
      },
    ],
  },
  {
    slug: 'fatca-compliance',
    groupIndex: '01',
    groupTitle: 'Annual Compliance',
    title: 'FATCA Compliance (Form 8938)',
    shortDesc: 'Statement of Specified Foreign Financial Assets attached directly to your Form 1040.',
    heroSummary:
      'Distinct from the FBAR, Form 8938 is filed with the IRS alongside Form 1040 when specified foreign financial assets exceed higher statutory thresholds—including private foreign stock, partnerships, and foreign trusts.',
    whoNeedsThis: [
      'Single expats abroad with >$200,000 in specified foreign assets at year-end (or >$300,000 anytime).',
      'Married joint filers abroad with >$400,000 at year-end (or >$600,000 anytime).',
      'US persons holding direct shares in foreign private companies or foreign pension rights.',
    ],
    timeline: [
      { step: '01', title: 'Threshold Determination', detail: 'Testing residency status (abroad vs. US) to establish applicable asset ceilings.' },
      { step: '02', title: 'Asset Classification', detail: 'Separating custodial financial accounts from direct foreign entity equity and trusts.' },
      { step: '03', title: 'Cross-Form Reconciliation', detail: 'Aligning Form 8938 totals with FBAR, Schedule B, Form 8621, and Form 5471.' },
      { step: '04', title: '1040 Attachment', detail: 'Transmitting Form 8938 directly inside your annual e-filed federal return.' },
    ],
    penaltyCallout: {
      title: 'Statute of Limitations Freeze',
      riskSummary: 'Omitting Form 8938 keeps the IRS audit statute of limitations open indefinitely on your entire Form 1040 until three years after Form 8938 is finally filed.',
      statutoryRange: '$10,000 initial failure-to-file penalty + up to $50,000 continuation penalty after IRS notice',
    },
    relatedFormSlugs: ['8938', 'fbar-fincen-114', '5471', '8621'],
    relatedCountrySlugs: ['switzerland', 'singapore', 'united-kingdom', 'canada'],
    faqs: [
      {
        question: 'If I file an FBAR, do I still need Form 8938?',
        answer: 'Yes, if you exceed the Form 8938 thresholds. They are governed by different statutes (Bank Secrecy Act vs. IRC Section 6038D) and filed to different agencies.',
      },
    ],
  },
  {
    slug: 'state-tax-residency-exit',
    groupIndex: '01',
    groupTitle: 'Annual Compliance',
    title: 'State Tax & Residency Exit',
    shortDesc: 'Severing domicile in sticky states like California, New York, Virginia, and New Jersey.',
    heroSummary:
      'Moving overseas does not automatically end state income tax obligations. Several "sticky states" continue asserting worldwide tax residency unless you formally break domicile and satisfy statutory safe harbors.',
    whoNeedsThis: [
      'Expats departing California, New York, Virginia, South Carolina, or New Mexico.',
      'Remote workers keeping a US mailing address or driver license while abroad.',
      'Owners of state-situated rental properties requiring non-resident state returns.',
    ],
    timeline: [
      { step: '01', title: 'Domicile Audit', detail: 'Evaluating voter registration, property holdings, banking, and family ties.' },
      { step: '02', title: 'Safe Harbor Qualification', detail: 'Testing California 546-day rule or New York Group A/B 30-day presence limits.' },
      { step: '03', title: 'Part-Year Exit Return', detail: 'Filing clean final part-year resident return declaring foreign domicile establishment.' },
      { step: '04', title: 'State Notice Defense', detail: 'Responding to automated Franchise Tax Board or NY DTF residency inquiries.' },
    ],
    penaltyCallout: {
      title: 'Sticky-State Worldwide Tax Claims',
      riskSummary: 'State tax authorities do not honor the Federal Foreign Earned Income Exclusion (FEIE). Remaining a California or New York resident abroad exposes 100% of overseas wages to state tax.',
      statutoryRange: 'Up to 13.3% CA / 10.9% NY state tax on worldwide income plus late penalties',
    },
    relatedFormSlugs: ['1040', '2555', 'schedule-e'],
    relatedCountrySlugs: ['united-kingdom', 'canada', 'mexico', 'uae'],
    faqs: [
      {
        question: 'Does California recognize the Foreign Earned Income Exclusion?',
        answer: 'No. California does not conform to IRC Section 911 (FEIE). Unless you qualify as a non-resident or satisfy the 546-day employment absence safe harbor, your foreign salary remains taxable in California.',
      },
    ],
  },
  // Group 02: Catch-Up & Amnesty
  {
    slug: 'streamlined-sfop-sdop',
    groupIndex: '02',
    groupTitle: 'Catch-Up & Amnesty',
    title: 'Streamlined Procedures (SFOP / SDOP)',
    shortDesc: 'Penalty-free IRS amnesty restoring full compliance with 3 years of returns and 6 years of FBARs.',
    heroSummary:
      'Designed for non-willful taxpayers who were unaware of their US filing or FBAR obligations. SFOP waives all failure-to-file, failure-to-pay, accuracy, and offshore FBAR penalties for qualifying Americans abroad.',
    whoNeedsThis: [
      'Americans abroad who have not filed US tax returns for 3 or more years.',
      'Accidental Americans discovering US tax obligations after receiving a bank FATCA notice.',
      'Filers who previously submitted Form 1040s without required FBARs, Form 8938, or Form 5471.',
    ],
    timeline: [
      { step: '01', title: 'Eligibility & Non-Willfulness Review', detail: 'Confirming 330-day foreign abode requirement and drafting factual certification.' },
      { step: '02', title: '3-Year Tax Reconstruction', detail: 'Preparing Form 1040/1040-X returns with optimal FEIE/FTC elections.' },
      { step: '03', title: '6-Year FBAR Compilation', detail: 'Gathering peak annual balances across six prior calendar years.' },
      { step: '04', title: 'Form 14653 Package Submission', detail: 'Drafting persuasive non-willfulness narrative and transmitting complete IRS amnesty dossier.' },
    ],
    penaltyCallout: {
      title: 'Quiet Disclosure Danger',
      riskSummary: 'Simply mailing back returns outside the Streamlined program ("quiet disclosure") leaves you exposed to full statutory penalties and heightened IRS examination.',
      statutoryRange: 'SFOP eliminates 100% of offshore penalties (vs. 5% SDOP or standard $10k+ per form)',
    },
    relatedFormSlugs: ['14653', '14654', '1040', 'fbar-fincen-114', '1040-x'],
    relatedCountrySlugs: ['canada', 'united-kingdom', 'germany', 'france', 'israel'],
    faqs: [
      {
        question: 'What is the difference between SFOP and SDOP?',
        answer: 'Streamlined Foreign Offshore Procedures (SFOP) applies to taxpayers residing outside the US for at least 330 days in one of the last 3 years and carries a 0% penalty. SDOP applies to US-resident taxpayers and carries a 5% miscellaneous offshore penalty.',
      },
    ],
  },
  {
    slug: 'delinquent-submissions',
    groupIndex: '02',
    groupTitle: 'Catch-Up & Amnesty',
    title: 'Delinquent FBAR & Information Returns',
    shortDesc: 'Targeted remediation when income tax returns were filed timely, but FBARs or international forms were missed.',
    heroSummary:
      'If you properly reported all taxable income on your US returns and owe zero additional tax, Delinquent FBAR Submission Procedures or Reasonable Cause filings can cure missed disclosures cleanly.',
    whoNeedsThis: [
      'Filers who reported all interest/dividends on Form 1040 but omitted FinCEN Form 114.',
      'Taxpayers who missed Form 3520, Form 5471, or Form 8938 with no unpaid underlying tax.',
    ],
    timeline: [
      { step: '01', title: 'Transcript Verification', detail: 'Pulling IRS Account & Wage Transcripts to confirm clean prior compliance status.' },
      { step: '02', title: 'Reasonable Cause Statement', detail: 'Drafting legal-grade factual explanation grounded in IRS Internal Revenue Manual criteria.' },
      { step: '03', title: 'Electronic Filing', detail: 'Submitting delinquent FBARs via FinCEN portal with appropriate reason codes.' },
      { step: '04', title: 'Resolution Tracking', detail: 'Monitoring IRS acknowledgment and handling any automated penalty abatement requests.' },
    ],
    penaltyCallout: {
      title: 'Automated Information Return Penalties',
      riskSummary: 'Late Forms 3520 and 5471 often trigger automated $10,000 CP15/CP215 notices unless accompanied by compelling Reasonable Cause submissions.',
      statutoryRange: '$10,000–$25,000+ automated penalty if submitted without structured Reasonable Cause defense',
    },
    relatedFormSlugs: ['fbar-fincen-114', '3520', '5471', '8938'],
    relatedCountrySlugs: ['united-kingdom', 'canada', 'switzerland', 'australia'],
    faqs: [
      {
        question: 'Can I still use Delinquent FBAR Submission Procedures if I owe no US tax?',
        answer: 'Yes. Provided the IRS has not already contacted you regarding the delinquent FBARs and all income was properly reported and paid, penalty relief is routinely granted.',
      },
    ],
  },
  {
    slug: 'amended-returns',
    groupIndex: '02',
    groupTitle: 'Catch-Up & Amnesty',
    title: 'Amended Returns (Form 1040-X)',
    shortDesc: 'Correcting prior-year filings to add missed international forms, switch FEIE to FTC, or claim refunds.',
    heroSummary:
      'Whether correcting a domestic preparer mistake that overlooked foreign disclosures or switching from Form 2555 to Form 1116 to unlock refundable credits, we prepare precision Form 1040-X amendments.',
    whoNeedsThis: [
      'Expats whose previous accountant omitted Form 8938, Form 8621, or Form 5471.',
      'Parents revoking the FEIE to claim retroactive Additional Child Tax Credits.',
      'Taxpayers adjusting prior returns for foreign tax audits or carryback credits.',
    ],
    timeline: [
      { step: '01', title: 'Prior Return Audit', detail: 'Line-by-line review of original Form 1040 and missing international schedules.' },
      { step: '02', title: 'Refund & Statute Check', detail: 'Confirming 3-year general or 10-year Foreign Tax Credit refund statute window.' },
      { step: '03', title: 'Form 1040-X Preparation', detail: 'Reconciling Column A/B/C changes with clear narrative explanation.' },
      { step: '04', title: 'E-File or Certified Filing', detail: 'Submitting electronically where eligible or via tracked IRS international processing.' },
    ],
    penaltyCallout: {
      title: '5-Year FEIE Revocation Lockout',
      riskSummary: 'Revoking the Foreign Earned Income Exclusion by amending to Foreign Tax Credits prohibits re-electing the FEIE for five subsequent tax years without IRS consent.',
      statutoryRange: '5-year statutory revocation period under IRC §911(e)(2)',
    },
    relatedFormSlugs: ['1040-x', '1040', '2555', '1116', '14654'],
    relatedCountrySlugs: ['united-kingdom', 'germany', 'canada', 'france'],
    faqs: [
      {
        question: 'How far back can I amend a return to claim Foreign Tax Credits?',
        answer: 'Unlike the standard 3-year refund rule, IRC Section 6511(d)(3) provides a special 10-year statute of limitations to claim or adjust Foreign Tax Credits.',
      },
    ],
  },
  // Group 03: Avoiding Double Taxation
  {
    slug: 'feie-and-ftc',
    groupIndex: '03',
    groupTitle: 'Avoiding Double Taxation',
    title: 'FEIE & Foreign Tax Credit Optimization',
    shortDesc: 'Strategic modeling between Form 2555 exclusions, Housing Deductions, and Form 1116 tax credits.',
    heroSummary:
      'Choosing blindly between the Foreign Earned Income Exclusion and Foreign Tax Credits can cost thousands in lost child credits, trapped carryovers, or IRA ineligibility. We model multi-year projections for every client.',
    whoNeedsThis: [
      'Expats in low-tax or zero-tax jurisdictions (UAE, Singapore, Cayman) maximizing FEIE & Housing Exclusion.',
      'Expats in high-tax countries (UK, Germany, France, Canada) building 10-year FTC credit carryforwards.',
      'High earners exceeding the annual FEIE cap who must layer Form 2555 and Form 1116.',
    ],
    timeline: [
      { step: '01', title: 'Test Qualification', detail: 'Verifying Bona Fide Residence or 330-day Physical Presence travel logs.' },
      { step: '02', title: 'Dual Scenario Run', detail: 'Running Form 2555 vs. Form 1116 calculations including Schedule 8812 and Roth IRA eligibility.' },
      { step: '03', title: 'Housing Cap Application', detail: 'Applying IRS city-specific high-cost Foreign Housing Exclusion limits.' },
      { step: '04', title: 'Carryforward Ledger', detail: 'Tracking unused Foreign Tax Credits by basket (General, Passive, Foreign Branch) for 10 years.' },
    ],
    penaltyCallout: {
      title: 'Improper Stacking & Lost Carryforwards',
      riskSummary: 'Using FEIE in a high-tax country eliminates your ability to bank excess Foreign Tax Credits and disqualifies excluded income from funding Roth or Traditional IRAs.',
      statutoryRange: 'Loss of up to $1,700+/child refundable credit and 10-year credit banks',
    },
    relatedFormSlugs: ['2555', '1116', '1040', 'schedule-8812', '2350'],
    relatedCountrySlugs: ['uae', 'singapore', 'united-kingdom', 'germany', 'japan'],
    faqs: [
      {
        question: 'Can I combine FEIE and Foreign Tax Credits in the same year?',
        answer: 'Yes. If your salary exceeds the FEIE cap (approx. $130,000), you can exclude up to the threshold on Form 2555 and claim Foreign Tax Credits on Form 1116 for the portion of foreign tax attributable to income above the cap.',
      },
    ],
  },
  {
    slug: 'tax-treaties',
    groupIndex: '03',
    groupTitle: 'Avoiding Double Taxation',
    title: 'Bilateral Tax Treaties (Form 8833)',
    shortDesc: 'Invoking US bilateral treaty protections for pensions, residency tie-breakers, and cross-border income.',
    heroSummary:
      'While the US "saving clause" preserves worldwide taxation over US citizens, bilateral treaties contain crucial exceptions for social security, government pensions, students, researchers, and dual-resident Green Card holders.',
    whoNeedsThis: [
      'Green Card holders claiming non-US tax residency under treaty tie-breaker articles.',
      'Retirees claiming treaty exemptions on foreign social security or pension distributions.',
      'Visiting academics, professors, or cross-border employees relying on treaty sourcing overrides.',
    ],
    timeline: [
      { step: '01', title: 'Treaty Article Research', detail: 'Analyzing the exact bilateral treaty text, technical explanation, and saving clause exceptions.' },
      { step: '02', title: 'Expatriation Risk Check', detail: 'Ensuring treaty tie-breaker claims do not inadvertently trigger Section 877A exit tax.' },
      { step: '03', title: 'Form 8833 Drafting', detail: 'Preparing statutory treaty-based return position disclosure attached to Form 1040/1040-NR.' },
      { step: '04', title: 'Competent Authority Support', detail: 'Assisting with double-tax disputes when treaty partners disagree on income sourcing.' },
    ],
    penaltyCallout: {
      title: 'Form 8833 Disclosure Penalties',
      riskSummary: 'Taking a treaty-based position that overrides the Internal Revenue Code without disclosing it on Form 8833 triggers strict per-item penalties.',
      statutoryRange: '$1,000 penalty per undisclosed position ($10,000 for C corporations)',
    },
    relatedFormSlugs: ['8833', '1040-nr', '1040', '8854'],
    relatedCountrySlugs: ['united-kingdom', 'canada', 'france', 'switzerland', 'netherlands'],
    faqs: [
      {
        question: 'Does a tax treaty stop the IRS from taxing my foreign salary?',
        answer: 'For US citizens, the Saving Clause allows the US to tax worldwide income as if the treaty had not come into effect—meaning treaties primarily help via Foreign Tax Credits and specific pension/social security exemptions.',
      },
    ],
  },
  {
    slug: 'totalization-agreements',
    groupIndex: '03',
    groupTitle: 'Avoiding Double Taxation',
    title: 'Social Security Totalization Agreements',
    shortDesc: 'Eliminating dual 15.3% US Self-Employment tax for freelancers and business owners abroad.',
    heroSummary:
      'Without a Totalization Agreement exemption, self-employed Americans abroad owe 15.3% US Self-Employment tax on top of local social charges—even when claiming the FEIE.',
    whoNeedsThis: [
      'Self-employed consultants, freelancers, and sole proprietors in treaty countries.',
      'US employees temporarily seconded abroad by a US parent company (<5 years).',
      'Sole directors operating unincorporated local practices in the UK, EU, Canada, or Australia.',
    ],
    timeline: [
      { step: '01', title: 'Agreement Verification', detail: 'Confirming active US bilateral Totalization Agreement coverage across 30+ partner nations.' },
      { step: '02', title: 'Certificate of Coverage', detail: 'Applying to your local social security authority (HMRC, DRV, URSSAF, CRA) for official proof.' },
      { step: '03', title: 'Schedule SE Exemption', detail: 'Documenting statutory exemption directly on Form 1040 Schedule SE.' },
      { step: '04', title: 'Benefit Credit Coordination', detail: 'Aligning quarters of coverage for combined US/foreign retirement eligibility.' },
    ],
    penaltyCallout: {
      title: 'FEIE Does Not Exempt Self-Employment Tax',
      riskSummary: 'The Foreign Earned Income Exclusion only offsets federal income tax—not the 15.3% SE tax. Without a Certificate of Coverage, Schedule SE remains fully payable.',
      statutoryRange: '15.3% SE tax liability on net self-employment earnings up to the Social Security cap',
    },
    relatedFormSlugs: ['schedule-c-se', '1040', '2555'],
    relatedCountrySlugs: ['united-kingdom', 'germany', 'france', 'canada', 'australia'],
    faqs: [
      {
        question: 'Which countries have Totalization Agreements with the US?',
        answer: 'Over 30 countries including the UK, Canada, Germany, France, Australia, Japan, Spain, Italy, Netherlands, Switzerland, Ireland, and Portugal. Notably, UAE, Singapore, Israel, and Mexico do not currently have active Totalization Agreements.',
      },
    ],
  },
  // Group 04: Foreign Income & Assets
  {
    slug: 'foreign-pensions',
    groupIndex: '04',
    groupTitle: 'Foreign Income & Assets',
    title: 'Foreign Pensions & Retirement Plans',
    shortDesc: 'Tax treatment of UK SIPPs, Australian Superannuation, Canadian RRSPs, and European occupational schemes.',
    heroSummary:
      'Employer contributions, annual investment growth, and retirement withdrawals from non-US pension plans are frequently treated unfavorably unless mapped to specific treaty provisions or IRS Revenue Procedures.',
    whoNeedsThis: [
      'Expats contributing to UK workplace pensions, SIPPs, Australian Super, or Swiss Pillar 2/3a.',
      'Holders of Canadian RRSPs, TFSAs, or French Assurance Vie contracts.',
      'Retirees receiving lump-sum or annuity distributions from foreign retirement accounts.',
    ],
    timeline: [
      { step: '01', title: 'Plan Classification', detail: 'Evaluating whether the plan is an employees trust (§402(b)), grantor trust, or treaty-protected pension.' },
      { step: '02', title: 'Contribution & Growth Mapping', detail: 'Determining whether employer contributions and internal growth are currently taxable or deferred.' },
      { step: '03', title: 'FBAR / 8938 / 3520 Coordination', detail: 'Reporting account balances accurately and invoking Rev. Proc. 2020-17 or treaty relief where eligible.' },
      { step: '04', title: 'Distribution Planning', detail: 'Modeling tax-free basis recovery vs. treaty withholding upon retirement.' },
    ],
    penaltyCallout: {
      title: 'Unreported Foreign Trust Trap',
      riskSummary: 'Certain non-treaty retirement wrappers (like Australian Superannuation or TFSAs) risk IRS classification as foreign grantor trusts, exposing owners to 35% Form 3520 penalties if unreported.',
      statutoryRange: 'Up to $10,000 or 35% of trust contributions/distributions under IRC §6677',
    },
    relatedFormSlugs: ['3520', '3520-a', '8833', '8938', 'fbar-fincen-114'],
    relatedCountrySlugs: ['united-kingdom', 'australia', 'canada', 'switzerland', 'france'],
    faqs: [
      {
        question: 'Is a UK SIPP protected by the US-UK Tax Treaty?',
        answer: 'Yes, Article 18 of the US-UK treaty generally provides tax deferral on growth and deductions/exemptions for qualifying contributions, though Form 8938, FBAR, and occasionally Form 3520 positions require careful handling.',
      },
    ],
  },
  {
    slug: 'pfic-compliance',
    groupIndex: '04',
    groupTitle: 'Foreign Income & Assets',
    title: 'PFIC Compliance (Form 8621)',
    shortDesc: 'Calculating and remediating Passive Foreign Investment Companies across foreign ETFs, mutual funds, and ISAs.',
    heroSummary:
      'Nearly all non-US pooled investments—including European UCITS ETFs, UK Stocks & Shares ISAs, Canadian mutual funds, and unit trusts—are classified as PFICs by the IRS, requiring complex annual Form 8621 filings.',
    whoNeedsThis: [
      'Expats holding non-US ETFs, mutual funds, SICAVs, or investment-linked life insurance.',
      'Holders of UK Stocks & Shares ISAs or Canadian TFSAs invested in local funds.',
      'Investors seeking QEF (Qualified Electing Fund) or Mark-to-Market elections to avoid §1291 excess distribution tax.',
    ],
    timeline: [
      { step: '01', title: 'CUSIP / ISIN Screening', detail: 'Auditing brokerage statements to separate direct individual stocks from PFIC pooled funds.' },
      { step: '02', title: 'Election Strategy', detail: 'Evaluating Mark-to-Market (§1296) vs. QEF (§1295) vs. §1291 excess distribution calculations.' },
      { step: '03', title: 'Per-Fund Form 8621', detail: 'Preparing individual Form 8621 schedules for every reportable PFIC fund above $25k/$50k or with dispositions.' },
      { step: '04', title: 'Portfolio Exit Plan', detail: 'Designing tax-efficient divestment into compliant US-domiciled ETFs or individual equities.' },
    ],
    penaltyCallout: {
      title: 'Confiscatory §1291 Tax & Daily Interest',
      riskSummary: 'Without a timely QEF or Mark-to-Market election, PFIC gains are allocated across the entire holding period at the highest statutory tax rate (37%+) plus daily compounding interest.',
      statutoryRange: 'Effective tax rates exceeding 45%–70%+ on gains and indefinite 1040 audit statute',
    },
    relatedFormSlugs: ['8621', '8938', '8960', '1040'],
    relatedCountrySlugs: ['united-kingdom', 'canada', 'germany', 'switzerland', 'australia'],
    faqs: [
      {
        question: 'Can I hold individual non-US company stocks without triggering PFIC rules?',
        answer: 'Yes! Direct ownership of shares in operating companies (e.g., Nestlé, LVMH, HSBC) is generally NOT a PFIC. Only pooled investment funds, ETFs, and passive holding vehicles trigger Form 8621.',
      },
    ],
  },
  {
    slug: 'foreign-property',
    groupIndex: '04',
    groupTitle: 'Foreign Income & Assets',
    title: 'Foreign Real Estate & Rental Income',
    shortDesc: 'Schedule E rental depreciation (30/40-year ADS), foreign mortgage FX gain rules, and primary residence exclusions.',
    heroSummary:
      'Owning residential or commercial real estate overseas creates unique IRS obligations—including 30-year or 40-year Alternative Depreciation System schedules and hidden Section 988 phantom currency gains when refinancing or selling a foreign mortgage.',
    whoNeedsThis: [
      'Expats renting out a property overseas (Schedule E) or holding through a foreign entity.',
      'Homeowners abroad selling a primary residence claiming the $250k/$500k Section 121 exclusion.',
      'Borrowers refinancing or paying off a foreign-currency mortgage who may trigger IRC §988 FX gains.',
    ],
    timeline: [
      { step: '01', title: 'Basis & ADS Depreciation', detail: 'Establishing USD historical cost basis and non-US 30-year/40-year straight-line depreciation.' },
      { step: '02', title: 'Section 988 Mortgage Review', detail: 'Testing whether USD appreciation created a taxable phantom foreign currency gain on loan payoff.' },
      { step: '03', title: 'Schedule E & FTC Matching', detail: 'Reporting net foreign rental income and matching local property/income taxes on Form 1116.' },
      { step: '04', title: 'Sale & NIIT Planning', detail: 'Applying §121 exclusion and minimizing 3.8% Net Investment Income Tax on capital gains.' },
    ],
    penaltyCallout: {
      title: 'Phantom Currency Mortgage Gains',
      riskSummary: 'When the US dollar strengthens between mortgage origination and payoff, paying off a EUR or GBP mortgage can trigger unexpected ordinary US taxable income under IRC Section 988—even if the home sold at zero gain.',
      statutoryRange: 'Ordinary income tax up to 37% on phantom FX gain with no offsetting capital loss',
    },
    relatedFormSlugs: ['schedule-e', '1116', '8960', '1040'],
    relatedCountrySlugs: ['france', 'spain', 'portugal', 'united-kingdom', 'italy'],
    faqs: [
      {
        question: 'Does the $250,000 / $500,000 primary home sale exclusion apply abroad?',
        answer: 'Yes! IRC Section 121 applies to foreign primary residences if you owned and lived in the home for at least 2 of the last 5 years—though you must convert purchase and sale prices using spot USD exchange rates on each date.',
      },
    ],
  },
  {
    slug: 'equity-compensation',
    groupIndex: '04',
    groupTitle: 'Foreign Income & Assets',
    title: 'Cross-Border Equity Compensation',
    shortDesc: 'Multi-country sourcing for RSUs, ISOs, NSOs, ESPPs, and carried interest earned across borders.',
    heroSummary:
      'Tech executives and corporate transferees granted equity in one country who vest or exercise in another face overlapping withholding and complex day-by-day sourcing calculations to prevent double taxation.',
    whoNeedsThis: [
      'Executives relocating with unvested RSUs, stock options, or performance shares.',
      'Founders holding foreign startup EMI options, BSPCEs, or phantom equity.',
      'Employees participating in US ESPPs while residing in Europe or Asia.',
    ],
    timeline: [
      { step: '01', title: 'Grant-to-Vest Sourcing', detail: 'Calculating exact US vs. foreign workday ratios across multi-year vesting schedules.' },
      { step: '02', title: 'Withholding Reconciliation', detail: 'Resolving excess W-2 / local payroll withholding mismatches across tax years.' },
      { step: '03', title: 'Form 1116 Basket Alignment', detail: 'Matching foreign taxes paid at vest/exercise to US-sourced vs. foreign-sourced portions.' },
      { step: '04', title: 'Treaty Relief Review', detail: 'Applying OECD/treaty sourcing rules where local and US timing of taxation diverge.' },
    ],
    penaltyCallout: {
      title: 'Timing & Sourcing Mismatch Double Tax',
      riskSummary: 'When a host country taxes equity at exercise while the US taxed at vest (or vice versa), uncoordinated Foreign Tax Credits expire unused—resulting in 60%+ combined effective tax.',
      statutoryRange: 'Potential double taxation across uncoordinated US/local vest and exercise dates',
    },
    relatedFormSlugs: ['1116', '1040', '8833', '2555'],
    relatedCountrySlugs: ['ireland', 'united-kingdom', 'singapore', 'canada', 'switzerland'],
    faqs: [
      {
        question: 'Can the FEIE exclude RSU income that vested after I moved abroad?',
        answer: 'Only the portion of the RSU attributable to workdays performed abroad between grant and vest can qualify as foreign-earned income for FEIE or Form 1116 purposes.',
      },
    ],
  },
  // Group 05: Business & Entities
  {
    slug: 'foreign-corporate-filings',
    groupIndex: '05',
    groupTitle: 'Business & Entities',
    title: 'Foreign Corporations & Entities (5471 / 8865 / 8858)',
    shortDesc: 'Comprehensive compliance for Controlled Foreign Corporations, foreign partnerships, and disregarded branches.',
    heroSummary:
      'Owning 10% or more of a non-US company—or operating as a sole trader classified as a foreign branch—triggers strict annual corporate balance sheets and income statements converted to US GAAP and USD.',
    whoNeedsThis: [
      'US citizens owning >10% or >50% of a UK Ltd, German GmbH, French SAS, or Singapore Pte Ltd.',
      'Partners in foreign professional practices (LLPs, KGs, partnerships) subject to Form 8865.',
      'Sole proprietors and US LLC owners operating a Foreign Branch requiring Form 8858.',
    ],
    timeline: [
      { step: '01', title: 'Category & Ownership Mapping', detail: 'Determining Category 1–5 Form 5471 filing status and constructive attribution rules.' },
      { step: '02', title: 'US GAAP Conversion', detail: 'Translating local statutory accounts (IFRS/UK GAAP) into US tax-basis Balance Sheet & P&L.' },
      { step: '03', title: 'Schedule Preparation', detail: 'Completing Forms 5471, 8865, 8858, and Form 926 capital transfer schedules.' },
      { step: '04', title: 'Check-the-Box Evaluation', detail: 'Assessing Form 8832 entity classification elections for newly formed structures.' },
    ],
    penaltyCallout: {
      title: '$10,000 Per-Entity Automatic Penalties',
      riskSummary: 'The IRS systematically assesses automatic $10,000 penalties for late or substantially incomplete Forms 5471, 8865, 8858, and 926—and tolls the statute of limitations on the entire personal return.',
      statutoryRange: '$10,000 minimum per entity/year + up to $50,000 continuation + 10% FTC reduction',
    },
    relatedFormSlugs: ['5471', '8865', '8858', '926', '8992'],
    relatedCountrySlugs: ['united-kingdom', 'uae', 'singapore', 'canada', 'germany'],
    faqs: [
      {
        question: 'Do I have to file Form 5471 if my foreign company had zero profit or is dormant?',
        answer: 'Yes. Form 5471 is an informational disclosure triggered by ownership thresholds (10%+) regardless of whether the corporation earned a profit or distributed dividends.',
      },
    ],
  },
  {
    slug: 'gilti-and-subpart-f',
    groupIndex: '05',
    groupTitle: 'Business & Entities',
    title: 'GILTI & Subpart F Structuring',
    shortDesc: 'Mitigating current-year phantom corporate tax on retained foreign earnings via §962 and High-Tax Exceptions.',
    heroSummary:
      'Under the Tax Cuts and Jobs Act, US shareholders of Controlled Foreign Corporations face immediate US taxation on retained active business profits (GILTI) unless mitigated through strategic elections.',
    whoNeedsThis: [
      'US founders retaining working capital or investment profits inside a foreign operating company.',
      'Holders of passive foreign investment companies subject to Subpart F passive income inclusions.',
      'Entrepreneurs in zero-corporate-tax jurisdictions (UAE, Cayman) facing full GILTI exposure.',
    ],
    timeline: [
      { step: '01', title: 'CFC & QBAI Calculation', detail: 'Computing tested income, Qualified Business Asset Investment, and Form 8992 inclusions.' },
      { step: '02', title: 'High-Tax Exception Test', detail: 'Verifying whether local effective corporate tax rate exceeds 18.9% (90% of 21% US rate).' },
      { step: '03', title: 'Section 962 Modeling', detail: 'Comparing corporate-rate §962 election (with 50% §250 deduction & 80% indirect FTCs) vs. individual tax.' },
      { step: '04', title: 'PTEP & Dividend Tracking', detail: 'Maintaining Previously Taxed Earnings & Profits accounts to avoid double tax on future payouts.' },
    ],
    penaltyCallout: {
      title: 'Unmitigated 37% Phantom Tax on Retained Profit',
      riskSummary: 'Without a §962 election or High-Tax Exception, individual US shareholders cannot claim the 50% GILTI deduction or indirect foreign corporate tax credits—taxing retained company earnings up to 37%.',
      statutoryRange: 'Up to 37% effective US tax rate on un-distributed foreign corporate profits',
    },
    relatedFormSlugs: ['8992', '5471', '1116', '1040'],
    relatedCountrySlugs: ['uae', 'singapore', 'ireland', 'united-kingdom', 'switzerland'],
    faqs: [
      {
        question: 'How does the GILTI High-Tax Exclusion work?',
        answer: 'If your foreign corporation pays an effective local corporate tax rate above 18.9% (90% of the 21% US corporate rate), you can annually elect to exclude that tested unit from GILTI entirely.',
      },
    ],
  },
  // Group 06: Family, Trusts & Estates
  {
    slug: 'non-us-spouse',
    groupIndex: '06',
    groupTitle: 'Family, Trusts & Estates',
    title: 'Non-US Spouse Filing Strategies',
    shortDesc: 'Protecting non-resident alien spouses from US worldwide taxation while optimizing filing status.',
    heroSummary:
      'Marrying a non-US citizen creates critical strategic forks: keep your spouse completely outside the US tax net via Married Filing Separately or Head of Household, or elect joint worldwide taxation under Section 6013(g).',
    whoNeedsThis: [
      'US citizens married to non-US citizens living outside the United States.',
      'Mixed-nationality couples holding joint bank accounts, investment portfolios, or real estate.',
      'Parents with a US-citizen child qualifying for Head of Household status despite being married.',
    ],
    timeline: [
      { step: '01', title: 'Spousal Asset Review', detail: 'Auditing whether the non-US spouse owns foreign corporations, trusts, or PFICs.' },
      { step: '02', title: 'Filing Status Modeling', detail: 'Comparing Married Filing Separately vs. Head of Household vs. §6013(g) Joint Election.' },
      { step: '03', title: 'Community Property Check', detail: 'Navigating local marital property regimes (e.g., Spain, France, Mexico) affecting income splits.' },
      { step: '04', title: 'Gift & Estate Alignment', detail: 'Monitoring annual spousal gift exclusions ($185,000+ indexed) for transfers to non-US spouses.' },
    ],
    penaltyCallout: {
      title: 'Irreversible §6013(g) Traps',
      riskSummary: 'Electing Married Filing Jointly with a non-US spouse exposes 100% of their foreign assets, businesses, and pensions to IRS reporting—and revoking the election is a once-in-a-lifetime right.',
      statutoryRange: 'Full worldwide tax & Form 5471/8621 exposure for non-US spouse if §6013(g) elected',
    },
    relatedFormSlugs: ['1040', 'schedule-8812', '709', '3520'],
    relatedCountrySlugs: ['united-kingdom', 'france', 'spain', 'germany', 'japan'],
    faqs: [
      {
        question: 'Can I file as Head of Household if I am married to a non-resident alien?',
        answer: 'Yes! Under IRC §7703(b)(1) / §2(b)(2)(B), if you are married to a non-resident alien (who does not elect §6013(g) joint status) and pay >50% of home upkeep for a qualifying dependent child, you may file as Head of Household for lower brackets and a higher standard deduction.',
      },
    ],
  },
  {
    slug: 'foreign-trusts-and-gifts',
    groupIndex: '06',
    groupTitle: 'Family, Trusts & Estates',
    title: 'Foreign Trusts & Gifts (Forms 3520 / 3520-A)',
    shortDesc: 'Reporting foreign inheritances over $100,000, family trusts, and foreign fiduciary entities.',
    heroSummary:
      'Receiving an inheritance or gift over $100,000 from a non-US person—or acting as grantor/beneficiary of a non-US trust or foundation—requires exact Form 3520 and 3520-A filings with severe statutory deadlines.',
    whoNeedsThis: [
      'US persons receiving gifts or inheritances >$100,000 from non-resident parents or relatives.',
      'Beneficiaries or grantors of UK family trusts, Swiss foundations, or Channel Islands structures.',
      'Holders of non-treaty foreign savings wrappers classified as foreign trusts.',
    ],
    timeline: [
      { step: '01', title: 'Trust / Gift Characterization', detail: 'Distinguishing pure gifts/bequests from foreign grantor or non-grantor trust distributions.' },
      { step: '02', title: '3520-A March 15 Deadline', detail: 'Meeting the early March 15 deadline (or Form 7004 extension) for foreign grantor trusts.' },
      { step: '03', title: 'UNI / Throwback Tax Calc', detail: 'Computing Undistributed Net Income accumulation distributions for non-grantor trusts.' },
      { step: '04', title: 'Standalone Form 3520 Filing', detail: 'Submitting Form 3520 separately to the Ogden, UT IRS Service Center with certified tracking.' },
    ],
    penaltyCallout: {
      title: '25% to 35% Statutory Non-Filing Penalties',
      riskSummary: 'Even though foreign gifts and inheritances are generally tax-free, failing to file Form 3520 incurs an automatic 5% per month penalty up to 25% of the total gift—or 35% for trust distributions.',
      statutoryRange: '25% of gift/bequest (IRC §6039F) or 35% of foreign trust transfer/distribution (IRC §6677)',
    },
    relatedFormSlugs: ['3520', '3520-a', '8938', '706'],
    relatedCountrySlugs: ['united-kingdom', 'switzerland', 'israel', 'canada', 'australia'],
    faqs: [
      {
        question: 'Is Form 3520 e-filed with my Form 1040?',
        answer: 'No. Form 3520 must currently be paper-filed separately to the IRS Service Center in Ogden, Utah—though its due date aligns with your Form 1040 (including extensions).',
      },
    ],
  },
  {
    slug: 'gift-and-estate-tax',
    groupIndex: '06',
    groupTitle: 'Family, Trusts & Estates',
    title: 'Cross-Border Gift & Estate Tax Planning',
    shortDesc: 'Form 709 gift filings, Form 706 / 706-NA estate compliance, QDOT planning, and estate tax treaties.',
    heroSummary:
      'While US citizens enjoy a multi-million-dollar lifetime estate exemption, transfers to a non-US citizen spouse do not qualify for the unlimited marital deduction—and non-resident aliens face a $60,000 US-situs estate cap.',
    whoNeedsThis: [
      'US citizens gifting property or cash above annual limits to a non-US citizen spouse.',
      'Non-US citizens owning US real estate or US brokerage stocks above $60,000.',
      'Executors administering estates spanning US and European/UK inheritance tax regimes.',
    ],
    timeline: [
      { step: '01', title: 'Situs & Domicile Mapping', detail: 'Establishing estate domicile vs. income tax residency across bilateral estate treaties.' },
      { step: '02', title: 'Marital Transfer Structuring', detail: 'Utilizing indexed non-citizen spousal gift limits and Qualified Domestic Trusts (QDOT).' },
      { step: '03', title: 'Form 709 / 706 Preparation', detail: 'Preparing lifetime gift returns or US-situs estate tax filings.' },
      { step: '04', title: 'Treaty Credit Coordination', detail: 'Preventing double estate taxation between US Federal Estate Tax and UK IHT or EU succession levies.' },
    ],
    penaltyCallout: {
      title: '40% Estate Tax Above $60,000 for Non-US Persons',
      riskSummary: 'Non-resident aliens holding US-domiciled stocks (even through a foreign broker) or US real estate above $60,000 face up to 40% US Estate Tax without estate treaty or corporate blocker planning.',
      statutoryRange: '40% federal estate tax above $60,000 exemption on US-situs assets',
    },
    relatedFormSlugs: ['709', '706', '3520', '8833'],
    relatedCountrySlugs: ['united-kingdom', 'france', 'germany', 'switzerland', 'netherlands'],
    faqs: [
      {
        question: 'Can I leave unlimited assets tax-free to my non-US citizen spouse?',
        answer: 'No. The unlimited marital deduction applies only when the surviving spouse is a US citizen. Transfers to a non-US spouse require either lifetime annual gifting, a QDOT trust, or specific bilateral estate tax treaty relief.',
      },
    ],
  },
  // Group 07: Life Changes & Advisory
  {
    slug: 'relocation-dual-status',
    groupIndex: '07',
    groupTitle: 'Life Changes & Advisory',
    title: 'Relocation & Dual-Status Returns',
    shortDesc: 'Transition-year tax returns for foreign nationals moving to the US and expats repatriating home.',
    heroSummary:
      'Your arrival or departure year involves split tax residency: part Form 1040-NR (non-resident alien) and part Form 1040 (US resident). Proper timing of bonuses, stock sales, and Form 2350 extensions saves substantial tax.',
    whoNeedsThis: [
      'Foreign executives arriving in the US on L-1, H-1B, O-1, or E-2 visas.',
      'US expats returning to the United States mid-year needing partial-year FEIE proration.',
      'New arrivals evaluating First-Year Choice or Full-Year §6013(h) joint elections.',
    ],
    timeline: [
      { step: '01', title: 'Substantial Presence & Start Date', detail: 'Pinpointing exact Residency Starting Date under IRC §7701(b) and Closer Connection rules.' },
      { step: '02', title: 'Pre-Arrival Tax Restructuring', detail: 'Realizing capital gains or divesting PFICs before US tax residency officially commences.' },
      { step: '03', title: 'Dual-Status Return Assembly', detail: 'Pairing Form 1040 with Form 1040-NR statement (or §6013(h) full-year election).' },
      { step: '04', title: 'Form 2350 Extension', detail: 'Extending newly departed expats until their 330-day Physical Presence Test window completes.' },
    ],
    penaltyCallout: {
      title: 'Pre-Immigration PFIC & CFC Trap',
      riskSummary: 'Landing in the US while still holding non-US mutual funds or majority shares in a foreign company immediately pulls those structures into the IRS PFIC and GILTI regimes.',
      statutoryRange: 'Immediate CFC / PFIC exposure on pre-immigration foreign wealth if un-restructured',
    },
    relatedFormSlugs: ['1040-nr', '1040', '2350', '2555'],
    relatedCountrySlugs: ['canada', 'united-kingdom', 'israel', 'ireland', 'singapore'],
    faqs: [
      {
        question: 'When should I restructure my foreign investments before moving to the US?',
        answer: 'Before your US Residency Starting Date—ideally in the calendar year prior to US arrival—so you receive a clean cost-basis reset and eliminate PFIC holdings before IRS jurisdiction begins.',
      },
    ],
  },
  {
    slug: 'renunciation-expatriation',
    groupIndex: '07',
    groupTitle: 'Life Changes & Advisory',
    title: 'Renunciation & Expatriation (Form 8854)',
    shortDesc: 'Final dual-status returns, Covered Expatriate exit tax analysis, and 5-year compliance certification.',
    heroSummary:
      'Relinquishing US citizenship or surrendering a long-term Green Card requires precise tax choreography. We guide clients through the 5-year compliance audit, Covered Expatriate net-worth/tax tests, and Form 8854 certification.',
    whoNeedsThis: [
      'US citizens scheduling a State Department citizenship renunciation appointment.',
      'Long-term Green Card holders (8+ of last 15 years) filing Form I-407.',
      'Individuals approaching the $2,000,000 net worth threshold seeking pre-expatriation gifting strategies.',
    ],
    timeline: [
      { step: '01', title: '5-Year Compliance Audit', detail: 'Verifying or restoring 5 uninterrupted years of compliant tax and FBAR filings prior to expatriation.' },
      { step: '02', title: 'Covered Expatriate Testing', detail: 'Evaluating the $2M net worth test, 5-year average tax liability test, and dual-citizen exceptions.' },
      { step: '03', title: 'Pre-Expatriation Planning', detail: 'Coordinating marital gifting, trust distributions, or valuation freezes prior to oath date.' },
      { step: '04', title: 'Final Return & Form 8854', detail: 'Filing final dual-status 1040/1040-NR return plus Form 8854 Initial Expatriation Statement.' },
    ],
    penaltyCallout: {
      title: 'IRC §877A Mark-to-Market Exit Tax',
      riskSummary: 'Failing to certify 5 years of compliance on Form 8854 automatically classifies you as a Covered Expatriate regardless of net worth—triggering deemed mark-to-market liquidation tax and 40% inheritance tax on future US gifts.',
      statutoryRange: '$10,000 Form 8854 penalty + mark-to-market capital gains exit tax + §2801 transfer tax',
    },
    relatedFormSlugs: ['8854', '1040-nr', '1040', '709', '14653'],
    relatedCountrySlugs: ['canada', 'switzerland', 'united-kingdom', 'germany', 'australia'],
    faqs: [
      {
        question: 'Can I avoid Covered Expatriate status if my net worth is over $2 million?',
        answer: 'Certain individuals who became dual citizens at birth and remain tax residents of their other country of citizenship (with limited US physical presence) may qualify for the Dual-Citizen Exception, provided they certify 5 years of tax compliance on Form 8854.',
      },
    ],
  },
  {
    slug: 'cross-border-tax-planning',
    groupIndex: '07',
    groupTitle: 'Life Changes & Advisory',
    title: 'Cross-Border Tax Planning & Advisory',
    shortDesc: 'Forward-looking projections for liquidity events, remote business incorporation, and retirement drawdowns.',
    heroSummary:
      'Proactive advisory before major financial decisions—business exits, home sales, pension transfers, or international moves—prevents irreversible multi-jurisdiction tax leakage.',
    whoNeedsThis: [
      'Founders preparing for a corporate acquisition or secondary share sale while living abroad.',
      'Expats choosing between countries with special regimes (Portugal, Italy, Spain, UAE, Singapore).',
      'Retirees designing tax-synchronized drawdowns across US 401(k)/IRAs and foreign pensions.',
    ],
    timeline: [
      { step: '01', title: 'Diagnostic Discovery', detail: 'Reviewing prior 3 years of US/local returns, entity cap tables, and investment statements.' },
      { step: '02', title: 'Scenario Modeling', detail: 'Building multi-year effective tax rate comparisons across alternative structural paths.' },
      { step: '03', title: 'Written Tax Memorandum', detail: 'Delivering an actionable advisory memo coordinating with your local counsel.' },
      { step: '04', title: 'Implementation Oversight', detail: 'Executing entity elections, estimated payments (1040-ES), and treaty filings.' },
    ],
    penaltyCallout: {
      title: 'Irreversible Transaction Timing',
      riskSummary: 'Executing an entity sale or pension lump-sum withdrawal before modeling both US and local treatment frequently creates uncreditable timing mismatches.',
      statutoryRange: 'Avoidable 15%–35% cross-border tax leakage on major liquidity events',
    },
    relatedFormSlugs: ['1040-es', '8960', '1116', '5471', '8833'],
    relatedCountrySlugs: ['portugal', 'spain', 'italy', 'uae', 'singapore'],
    faqs: [
      {
        question: 'Does Portugal NHR or Italy Flat Tax eliminate my US tax?',
        answer: 'No. Special host-country tax holidays reduce local tax—which means fewer Foreign Tax Credits to offset your ongoing US federal liability. We model the combined net tax rate before you relocate.',
      },
    ],
  },
  {
    slug: 'irs-notices-representation',
    groupIndex: '07',
    groupTitle: 'Life Changes & Advisory',
    title: 'IRS Notices & Audit Representation',
    shortDesc: 'Power of Attorney (Form 2848) representation for CP notices, international penalty abatements, and audits.',
    heroSummary:
      'Receiving an automated IRS letter overseas is stressful due to slow international mail and tight 30-day response clocks. Our Enrolled Agents and CPAs step in directly via Power of Attorney to resolve notices cleanly.',
    whoNeedsThis: [
      'Expats receiving CP14, CP2000, CP15 ($10k penalty), or passport revocation CP508C notices.',
      'Taxpayers selected for correspondence or field examination involving FEIE or Form 1116.',
      'Clients seeking First-Time Abatement or Reasonable Cause relief on late international penalties.',
    ],
    timeline: [
      { step: '01', title: 'Power of Attorney (2848)', detail: 'Filing Form 2848 with the IRS CAF unit so we communicate directly with examiners.' },
      { step: '02', title: 'Transcript & Notice Audit', detail: 'Pulling complete IRS master file transcripts to identify root computational mismatches.' },
      { step: '03', title: 'Legal Response Brief', detail: 'Submitting documented legal rebuttal, amended schedules, or penalty abatement petition.' },
      { step: '04', title: 'Account Closure Verification', detail: 'Confirming zero balance due or refund release on official IRS account transcripts.' },
    ],
    penaltyCallout: {
      title: 'Passport Revocation Risk (FAST Act)',
      riskSummary: 'Under IRC Section 7345, seriously delinquent tax debt exceeding $62,000 (indexed) triggers IRS certification to the State Department to deny or revoke US passport renewals.',
      statutoryRange: 'US passport renewal freeze + bank levies if CP508C notices go unaddressed',
    },
    relatedFormSlugs: ['1040-x', '3520', '5471', '14653'],
    relatedCountrySlugs: ['united-kingdom', 'canada', 'mexico', 'germany', 'israel'],
    faqs: [
      {
        question: 'Do I have to call the IRS myself from overseas?',
        answer: 'No. Once you sign Form 2848 Power of Attorney, our credentialed Enrolled Agents and CPAs handle all IRS phone calls, written appeals, and collection holds on your behalf.',
      },
    ],
  },
];
