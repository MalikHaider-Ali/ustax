export interface CountryGuide {
  slug: string;
  name: string;
  iso: string;
  region: string;
  currency: string;
  treatyStatus: string;
  totalizationStatus: string;
  heroSummary: string;
  treatyPosition: {
    headline: string;
    details: string;
    savingClauseNote: string;
  };
  pensionsExplainer: {
    title: string;
    accountTypes: string;
    irsTreatment: string;
    actionItem: string;
  };
  deadlinesComparison: {
    metric: string;
    usRule: string;
    localRule: string;
  }[];
  pficTraps: {
    title: string;
    examples: string;
    warning: string;
  };
  relatedServiceSlugs: string[];
}

export const COUNTRIES: CountryGuide[] = [
  {
    slug: 'canada',
    name: 'Canada',
    iso: 'CA',
    region: 'North America',
    currency: 'CAD',
    treatyStatus: 'Active Income & Estate Protocol (1980 / Fifth Protocol)',
    totalizationStatus: 'Active Totalization Agreement (CPP / QPP)',
    heroSummary:
      'High bilateral integration makes Canada-US tax planning uniquely nuanced: RRSPs enjoy treaty deferral, while TFSAs, RESPs, and Canadian ETFs create frequent Form 3520 and PFIC traps.',
    treatyPosition: {
      headline: 'Article XVIII Pension Protection & FTC Alignment',
      details:
        'Canadian marginal tax rates typically exceed US federal rates, making Form 1116 Foreign Tax Credits superior to the FEIE for most residents—preserving Refundable Child Tax Credits and IRA contribution room.',
      savingClauseNote:
        'Under the Fifth Protocol, US citizens may defer US tax on accrued RRSP/RRIF growth automatically under Rev. Proc. 2014-55 without filing Form 8891.',
    },
    pensionsExplainer: {
      title: 'RRSPs, TFSAs, RESPs & FHSA Accounts',
      accountTypes: 'RRSP · RRIF · TFSA · RESP · FHSA · CPP',
      irsTreatment:
        'RRSPs and RRIFs are treaty-protected; however, TFSAs, RESPs, and FHSAs are NOT protected pensions under the treaty and are routinely taxed currently on US returns.',
      actionItem:
        'Avoid Canadian-domiciled mutual funds or ETFs inside TFSAs or non-registered accounts unless QEF statements are available from the fund manager.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'Jan 1 – Dec 31' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'April 30 (June 15 self-employed)' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'No general extension past April 30/June 15' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'Form T1135 (>CAD $100,000 cost)' },
    ],
    pficTraps: {
      title: 'Canadian ETFs, Mutual Funds & TFSAs',
      examples: 'Canadian-listed ETFs (VEQT, XEQT, XIU), bank mutual funds, and TFSA balanced portfolios.',
      warning:
        'Canadian ETFs are PFICs for IRS purposes—though select major Canadian providers publish PFIC Annual Information Statements allowing a cleaner QEF election on Form 8621.',
    },
    relatedServiceSlugs: ['expat-tax-returns', 'foreign-pensions', 'pfic-compliance', 'streamlined-sfop-sdop'],
  },
  {
    slug: 'mexico',
    name: 'Mexico',
    iso: 'MX',
    region: 'North America',
    currency: 'MXN',
    treatyStatus: 'Active US–Mexico Income Tax Treaty (1992)',
    totalizationStatus: 'Signed (Pending Congressional Entry Into Force)',
    heroSummary:
      'Americans living, retiring, or working remotely in Mexico must coordinate SAT residency rules, AFORE pension accounts, fideicomiso coastal property trusts, and self-employment tax.',
    treatyPosition: {
      headline: 'Territorial vs. Worldwide Residency & Credit Coordination',
      details:
        'Because Mexico and the US share a calendar tax year, SAT ISR income taxes paid in Mexico credit cleanly on Form 1116, while remote contractors on RESICO rates often combine FEIE optimization.',
      savingClauseNote:
        'Because the US–Mexico Totalization Agreement is not yet in force, self-employed US expats in Mexico must carefully structure entities or manage 15.3% Schedule SE obligations.',
    },
    pensionsExplainer: {
      title: 'AFORE Accounts & IMSS Retirement',
      accountTypes: 'AFORE (Mandatory & Voluntary) · IMSS · ISSSTE',
      irsTreatment:
        'Mandatory AFORE balances require FBAR and Form 8938 tracking; treaty pension relief requires careful distinction between mandatory social security components and voluntary sub-accounts.',
      actionItem:
        'Ensure coastal property held via a Mexican bank fideicomiso is evaluated for Rev. Rul. 2013-14 relief so it does not trigger unnecessary Form 3520 trust penalties.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'Jan 1 – Dec 31' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'April 30 (Declaración Anual)' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'Monthly provisional payments required' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'SAT foreign income & CFDI disclosures' },
    ],
    pficTraps: {
      title: 'Mexican Fondos de Inversión & Fideicomisos',
      examples: 'Local CETES mutual funds, Fondos de Inversión, and unregulated investment fideicomisos.',
      warning:
        'While direct CETES government bonds held in your own name are NOT PFICs, Mexican bank-wrapped investment funds (Fondos) trigger Form 8621 PFIC reporting.',
    },
    relatedServiceSlugs: ['expat-tax-returns', 'foreign-property', 'feie-and-ftc', 'foreign-trusts-and-gifts'],
  },
  {
    slug: 'united-kingdom',
    name: 'United Kingdom',
    iso: 'GB',
    region: 'Europe',
    currency: 'GBP',
    treatyStatus: 'Comprehensive US–UK Income & Estate Tax Treaties',
    totalizationStatus: 'Active Totalization Agreement (NICs / Social Security)',
    heroSummary:
      'London and the UK host one of the largest American communities abroad—requiring careful alignment between the UK April 6–April 5 tax year, HMRC Self Assessment, SIPPs, ISAs, and UK Ltd companies.',
    treatyPosition: {
      headline: 'Article 18 Pension Shield & Tax Year Alignment',
      details:
        'Because the UK tax year ends April 5 while the US year ends December 31, paying UK Self Assessment tax before December 31 (Paid Basis) or accruing HMRC liability carefully is critical to avoid mismatched Form 1116 credits.',
      savingClauseNote:
        'With the UK abolishing the historic Non-Dom remittance basis in favor of the 4-year Foreign Income and Gains (FIG) regime, US expats in the UK face immediate worldwide UK alignment planning.',
    },
    pensionsExplainer: {
      title: 'UK Workplace Pensions, SIPPs & Stocks and Shares ISAs',
      accountTypes: 'Workplace Defined Contribution · SIPP · Stocks & Shares ISA · Lifetime ISA',
      irsTreatment:
        'Qualifying UK pensions and SIPPs benefit from strong US–UK treaty Article 18 deferral. Conversely, ISAs receive ZERO US tax treaty protection—meaning interest, dividends, and gains inside an ISA are fully taxable on Form 1040.',
      actionItem:
        'Hold only individual stocks or cash inside UK ISAs—never UK OEICs, Unit Trusts, or UCITS ETFs—to avoid Form 8621 PFIC taxation.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'April 6 – April 5' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'Jan 31 following April 5 year-end' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'No extension; penalties apply Feb 1' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'Worldwide reporting on SA106' },
    ],
    pficTraps: {
      title: 'UK OEICs, Unit Trusts, UCITS ETFs & VCTs',
      examples: 'Vanguard UK LifeStrategy funds, Hargreaves Lansdown OEICs, FTSE UCITS ETFs inside ISAs or GIAs.',
      warning:
        'Almost every UK-domiciled retail fund is a PFIC. Even tax-free UK ISAs or Junior ISAs trigger punitive Form 8621 reporting when holding pooled funds.',
    },
    relatedServiceSlugs: ['expat-tax-returns', 'foreign-pensions', 'pfic-compliance', 'foreign-corporate-filings'],
  },
  {
    slug: 'germany',
    name: 'Germany',
    iso: 'DE',
    region: 'Europe',
    currency: 'EUR',
    treatyStatus: 'Active US–Germany Income & Estate Tax Treaties',
    totalizationStatus: 'Active Totalization Agreement (DRV / Rentenversicherung)',
    heroSummary:
      'Americans in Berlin, Munich, and Frankfurt navigate high local income and solidarity taxes alongside strict German GmbH reporting, Riester/Rürup pensions, and Vorabpauschale fund rules.',
    treatyPosition: {
      headline: 'High-Tax Credit Optimization & GmbH / LLC Mismatches',
      details:
        'German Einkommensteuer rates (up to 45% + Solidaritätszuschlag) routinely exceed US brackets, making Form 1116 Foreign Tax Credits far more advantageous than the FEIE for salaried employees and families.',
      savingClauseNote:
        'Never form a US single-member LLC while tax resident in Germany without counsel—German tax offices frequently classify US LLCs as opaque corporations subject to German corporate & dividend withholding tax.',
    },
    pensionsExplainer: {
      title: 'Deutsche Rentenversicherung, Riester, Rürup & bAV',
      accountTypes: 'Gesetzliche Rentenversicherung · Riester-Rente · Basis-Rente (Rürup) · Direktversicherung',
      irsTreatment:
        'Statutory DRV pensions align with US Social Security under the Totalization Agreement; private Riester and Rürup contracts lack clean IRA-equivalent deferral and require FBAR/8938 analysis.',
      actionItem:
        'Request an Entsendebescheinigung or DRV coverage certificate if self-employed to claim exemption from 15.3% US Schedule SE tax.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'Jan 1 – Dec 31' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'July 31 (self-prepared)' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'End of February +2 years via Steuerberater' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'Anlage KAP / AUS & Vorabpauschale' },
    ],
    pficTraps: {
      title: 'German Depot ETFs, Fonds & Kapitallebensversicherung',
      examples: 'Trade Republic / Comdirect UCITS ETFs, DekaBank Fonds, and unit-linked Riester insurance wrappers.',
      warning:
        'EU PRIIPs rules restrict German brokers from selling US ETFs without a KID, pushing Americans into UCITS ETFs that trigger IRS Form 8621 PFIC taxation.',
    },
    relatedServiceSlugs: ['feie-and-ftc', 'foreign-corporate-filings', 'pfic-compliance', 'totalization-agreements'],
  },
  {
    slug: 'france',
    name: 'France',
    iso: 'FR',
    region: 'Europe',
    currency: 'EUR',
    treatyStatus: 'Premier US–France Income & Estate Tax Treaties (Art. 18 & 24)',
    totalizationStatus: 'Active Totalization Agreement (URSSAF / CNAV)',
    heroSummary:
      'France offers uniquely favorable US treaty protections for US-source investment income and US retirement accounts, balanced against strict French IFI wealth tax and Assurance Vie PFIC hazards.',
    treatyPosition: {
      headline: 'Exceptional Treaty Credits for US Pensions & Dividends',
      details:
        'Under Article 24 of the US–France Income Tax Treaty, France grants a special French tax credit equal to French tax on US-source dividends, capital gains, and US 401(k)/IRA distributions—preventing double taxation on US portfolios.',
      savingClauseNote:
        'France’s CSG/CRDS social charges (9.7%–17.2%) are treated differently depending on income category and whether Form 1116 creditability applies post-2019 French reforms.',
    },
    pensionsExplainer: {
      title: 'PER, Assurance Vie, PEA & French State Pensions',
      accountTypes: 'Retraite de Base / Agirc-Arrco · PER · Assurance Vie · PEA · Livret A',
      irsTreatment:
        'French mandatory pension regimes enjoy Article 18 treaty protection. However, Assurance Vie policies, PEA equity plans, and Livret A interest are fully taxable in the US and lack tax-deferred wrapper status.',
      actionItem:
        'Audit any French Assurance Vie policy immediately: unit-linked fonds en unités de compte frequently trigger Form 8621 PFIC and Form 720 excise tax issues.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'Jan 1 – Dec 31' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'May – early June (by Département)' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'Late-filing surcharges apply past June' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'Form 3916 (all foreign accounts/crypto)' },
    ],
    pficTraps: {
      title: 'Assurance Vie Unit-Linked Funds, OPCVM & PEA',
      examples: 'French bank Assurance Vie multisupports, OPCVM/SICAV funds, and PEA ETF portfolios.',
      warning:
        'French banks routinely recommend Assurance Vie for French inheritance and tax deferral, unaware that the IRS treats underlying funds as PFICs.',
    },
    relatedServiceSlugs: ['tax-treaties', 'pfic-compliance', 'foreign-pensions', 'gift-and-estate-tax'],
  },
  {
    slug: 'australia',
    name: 'Australia',
    iso: 'AU',
    region: 'Asia-Pacific',
    currency: 'AUD',
    treatyStatus: 'Active US–Australia Income & Gift/Estate Treaties',
    totalizationStatus: 'Active Totalization Agreement (Superannuation Guarantee)',
    heroSummary:
      'Americans in Sydney and Melbourne face a July 1–June 30 Australian fiscal year mismatch alongside complex Australian Superannuation and SMSF classification questions.',
    treatyPosition: {
      headline: 'Bridging the June 30 ATO Year to December 31 IRS Year',
      details:
        'Because Australia runs July 1 to June 30 while the IRS requires calendar-year reporting, we reconstruct Australian payslips (PAYG) and dividend statements strictly on a Jan 1–Dec 31 calendar cut.',
      savingClauseNote:
        'Paying Australian income tax on the Paid vs. Accrued basis requires careful election strategy on Form 1116 so ATO refunds or assessments align cleanly.',
    },
    pensionsExplainer: {
      title: 'Australian Superannuation & SMSFs',
      accountTypes: 'Industry/Retail Super · Self-Managed Super Fund (SMSF)',
      irsTreatment:
        'Australian Superannuation is NOT explicitly protected as an equivalent qualified plan under the 1982 US–Australia treaty. Employer contributions, fund earnings, and SMSF trust status require meticulous IRS §402(b) / grantor trust analysis.',
      actionItem:
        'Do not establish a Self-Managed Super Fund (SMSF) as a US citizen without specialized cross-border counsel—SMSFs carry severe Form 3520/3520-A and PFIC risks.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'July 1 – June 30' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'October 31 (self-lodged)' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'Up to May 15 via registered Tax Agent' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'ATO foreign income & CGT disclosures' },
    ],
    pficTraps: {
      title: 'Australian Managed Funds, ASX ETFs & Super Wrappers',
      examples: 'Vanguard Australia ETFs (VAS, VGS), Betashares, and Australian managed unit trusts.',
      warning:
        'Australian-domiciled ASX ETFs and managed trusts are classic PFICs; holding them directly outside treaty-defensible employer super triggers annual Form 8621 filings.',
    },
    relatedServiceSlugs: ['foreign-pensions', 'pfic-compliance', 'feie-and-ftc', 'foreign-trusts-and-gifts'],
  },
  {
    slug: 'israel',
    name: 'Israel',
    iso: 'IL',
    region: 'Middle East',
    currency: 'ILS',
    treatyStatus: 'Active US–Israel Income Tax Treaty (1995)',
    totalizationStatus: 'No Active Totalization Agreement (15.3% SE Tax Applies)',
    heroSummary:
      'Israel’s 10-year Oleh Chadash tax holiday, Keren Hishtalmut savings funds, Bituach Leumi self-employment interaction, and Israeli startup equity create distinct US compliance priorities.',
    treatyPosition: {
      headline: '10-Year Aliyah Exemption & Absence of Totalization',
      details:
        'New immigrants (Olim) enjoy a 10-year Israeli exemption on foreign-source income—but US citizens remain fully taxable by the IRS on that income, meaning careful Form 1040 management is vital when zero Israeli credits exist.',
      savingClauseNote:
        'Because the US and Israel have no Totalization Agreement, self-employed US citizens in Israel pay both Israeli Bituach Leumi and 15.3% US Self-Employment tax unless operating through an Israeli Ltd (Ba’am).',
    },
    pensionsExplainer: {
      title: 'Keren Pensia, Bituach Menahalim & Keren Hishtalmut',
      accountTypes: 'Keren Pensia · Bituach Menahalim · Keren Hishtalmut · Kupat Gemel',
      irsTreatment:
        'Keren Hishtalmut (6-year tax-free study fund in Israel) and Kupat Gemel LeHashkaa are NOT tax-free in the US; internal growth and employer contributions are typically taxable annually and often contain PFIC funds.',
      actionItem:
        'Consider incorporating an Israeli Ba’am (with Form 5471 & §962 GILTI planning) if net freelance profits exceed ~$90,000 to mitigate uncreditable US SE tax.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'Jan 1 – Dec 31' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'April 30 / May 31 (online)' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'Extensions available via Israeli CPA (Roeh Cheshbon)' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'Israeli Capital Declaration (Hatzharat Hon)' },
    ],
    pficTraps: {
      title: 'Keren Hishtalmut, Kupat Gemel & Israeli Mutual Funds',
      examples: 'Bank mutual funds (Keren Ne’emanut), TASE ETFs, and self-directed Kupot Gemel.',
      warning:
        'Israeli pooled investment funds and non-pension Kupat Gemel accounts frequently trigger Form 8621 PFIC reporting.',
    },
    relatedServiceSlugs: ['foreign-corporate-filings', 'pfic-compliance', 'foreign-pensions', 'streamlined-sfop-sdop'],
  },
  {
    slug: 'japan',
    name: 'Japan',
    iso: 'JP',
    region: 'Asia-Pacific',
    currency: 'JPY',
    treatyStatus: 'Active US–Japan Income & Estate/Gift Tax Treaties',
    totalizationStatus: 'Active Totalization Agreement (Kosei Nenkin / Kokumin Nenkin)',
    heroSummary:
      'From Tokyo corporate assignees to permanent residents facing Japan’s 5-year worldwide tax threshold and NISA/iDeCo restrictions, US–Japan coordination requires precision.',
    treatyPosition: {
      headline: 'Non-Permanent Resident (5-Year) vs. Permanent Resident Rules',
      details:
        'During your first 5 years in Japan, you are generally taxed only on Japan-source income and remitted foreign income—creating critical US remittance planning windows before hitting Japan’s 5-year worldwide threshold.',
      savingClauseNote:
        'The US–Japan Estate and Gift Tax Treaty is vital for long-term US expats in Japan, where Japanese inheritance tax reaches up to 55% even on worldwide heirs.',
    },
    pensionsExplainer: {
      title: 'Kosei Nenkin, iDeCo & NISA Accounts',
      accountTypes: 'Kosei Nenkin · Kokumin Nenkin · iDeCo · New NISA',
      irsTreatment:
        'National and Employee Pension (Nenkin) aligns under the Totalization Agreement and treaty. However, Japan’s New NISA and iDeCo accounts do NOT carry US tax-deferred status and trigger PFIC exposure if invested in Japanese mutual funds.',
      actionItem:
        'Restrict Japanese NISA holdings strictly to individual Japanese equities (or cash)—never Toshin investment trusts.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'Jan 1 – Dec 31' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'March 15 (Kakutei Shinkoku)' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'Very rare; March 15 is strict' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'Kokugai Zaisan Chosho (>¥50M overseas assets)' },
    ],
    pficTraps: {
      title: 'Japanese Toshin Investment Trusts & NISA Funds',
      examples: 'eMAXIS Slim funds, SBI/Rakuten mutual funds inside NISA or iDeCo.',
      warning:
        'Almost all Japanese mutual funds (Toshin) are PFICs requiring individual Form 8621 calculations on Form 1040.',
    },
    relatedServiceSlugs: ['expat-tax-returns', 'pfic-compliance', 'gift-and-estate-tax', 'totalization-agreements'],
  },
  {
    slug: 'spain',
    name: 'Spain',
    iso: 'ES',
    region: 'Europe',
    currency: 'EUR',
    treatyStatus: 'Active US–Spain Income Tax Treaty (2019 Protocol)',
    totalizationStatus: 'Active Totalization Agreement (Seguridad Social)',
    heroSummary:
      'Spain’s Beckham Law regime, Modelo 720 foreign asset disclosures, autonomous community Wealth Taxes, and US pension treatment require synchronized planning.',
    treatyPosition: {
      headline: 'Beckham Law (Régimen Impatriados) vs. Regular IRPF',
      details:
        'Executives and Digital Nomad Visa holders qualifying for Spain’s 24% Beckham Law flat tax on Spanish employment pay zero Spanish tax on US dividends/capital gains—preserving Form 1116 planning flexibility.',
      savingClauseNote:
        'Spain levies regional Wealth Tax (Impuesto sobre el Patrimonio) and Solidarity Tax on high net worth; wealth taxes generally cannot be credited against US Federal Income Tax on Form 1116.',
    },
    pensionsExplainer: {
      title: 'Planes de Pensiones & US Roth IRA Treatment',
      accountTypes: 'Seguridad Social · Planes de Pensiones · US 401(k) / Roth IRA',
      irsTreatment:
        'Spanish Planes de Pensiones lack clear qualified pension parity in the US; similarly, Spain generally taxes Roth IRA distributions on the gain portion as investment income.',
      actionItem:
        'Verify Modelo 720 compliance carefully: owning >€50,000 in US bank accounts, brokerages, or US real estate triggers mandatory Spanish Modelo 720 reporting.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'Jan 1 – Dec 31' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'June 30 (Declaración de la Renta)' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'March 31 strictly for Modelo 720' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'Modelo 720 (>€50k per asset class)' },
    ],
    pficTraps: {
      title: 'Spanish Fondos de Inversión & PIAS',
      examples: 'Spanish bank mutual funds (Fondos de Inversión), PIAS savings plans, and UCITS ETFs.',
      warning:
        'Spain’s tax-free fund switching rule ("traspasos") does NOT exist in US tax law—every rebalance inside a Spanish Fondo triggers a taxable disposition and PFIC Form 8621.',
    },
    relatedServiceSlugs: ['cross-border-tax-planning', 'pfic-compliance', 'feie-and-ftc', 'foreign-property'],
  },
  {
    slug: 'italy',
    name: 'Italy',
    iso: 'IT',
    region: 'Europe',
    currency: 'EUR',
    treatyStatus: 'Active US–Italy Income & Estate Tax Treaties',
    totalizationStatus: 'Active Totalization Agreement (INPS)',
    heroSummary:
      'Whether relocating under Italy’s €200,000 Flat Tax, Impatriati 50% exemption, or 7% Southern Retiree regime, US citizens must model how Italian tax breaks interact with worldwide IRS tax.',
    treatyPosition: {
      headline: 'Flat Tax & Impatriati Interplay with US Tax',
      details:
        'Because Italy’s Impatriati and 7% Southern Retiree regimes sharply lower Italian IRPEF, your Italian Foreign Tax Credits shrink—meaning your residual US tax rate often rises toward standard US brackets.',
      savingClauseNote:
        'Italy imposes IVAFE (0.2% financial asset tax) and IVIE (1.06% foreign real estate tax) on US accounts and properties reported on Quadro RW.',
    },
    pensionsExplainer: {
      title: 'INPS, Fondi Pensione & US Social Security',
      accountTypes: 'INPS · Fondi Pensione Negoziali · PIP · US Social Security',
      irsTreatment:
        'Under the US–Italy treaty, private pension distributions are generally taxed only in the country of residence (Italy), though the US Saving Clause preserves IRS taxation on US citizens with Form 1116 credit relief.',
      actionItem:
        'Ensure US investment accounts and properties are declared on Italy’s Quadro RW each year to avoid Italian IVAFE/IVIE penalties.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'Jan 1 – Dec 31' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'October 31 (Modello Redditi PF)' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'Tax payments due June 30 / July 31' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'Quadro RW (all foreign bank/investment/property)' },
    ],
    pficTraps: {
      title: 'Italian Fondi Comuni, Polizze Unit-Linked & SICAVs',
      examples: 'Italian bank Fondi Comuni, Poste Italiane investment products, and unit-linked insurance.',
      warning:
        'Italian bank-managed investment funds and unit-linked insurance wrappers routinely trigger Form 8621 PFIC reporting.',
    },
    relatedServiceSlugs: ['cross-border-tax-planning', 'feie-and-ftc', 'foreign-property', 'pfic-compliance'],
  },
  {
    slug: 'netherlands',
    name: 'Netherlands',
    iso: 'NL',
    region: 'Europe',
    currency: 'EUR',
    treatyStatus: 'Active US–Netherlands Income & Estate Tax Treaties',
    totalizationStatus: 'Active Totalization Agreement (SVB)',
    heroSummary:
      'Navigating the Dutch 30% Ruling (and its step-down reforms), Box 3 deemed-wealth taxation, BV corporate entities, and US–Dutch treaty synchronization.',
    treatyPosition: {
      headline: '30% Ruling & Box 3 Wealth Tax Creditability',
      details:
        'Under the 30% ruling, 30% of gross salary is tax-free in the Netherlands—often making a hybrid FEIE or blended FTC projection optimal. Crucially, Box 3 wealth tax is generally NOT creditable against US capital gains without careful treaty analysis.',
      savingClauseNote:
        'Once your 30% ruling expires (or under the transitional step-down), worldwide Box 3 reporting exposes US brokerage and real estate holdings to annual Dutch deemed-return taxation.',
    },
    pensionsExplainer: {
      title: 'AOW, Dutch Pillar 2 & Lijfrente',
      accountTypes: 'AOW State Pension · Bedrijfspensioen (Pillar 2) · Lijfrente (Pillar 3)',
      irsTreatment:
        'Employer-sponsored Pillar 2 pension funds are widely respected under treaty Article 19, while individual Lijfrente contracts require careful FBAR, Form 8938, and Form 3520 evaluation.',
      actionItem:
        'Beware of setting up a Dutch BV consulting entity without evaluating US Form 5471 and GILTI High-Tax Exclusion filings.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'Jan 1 – Dec 31' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'May 1 (Belastingdienst Aangifte)' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'Sept 1 (individual) or +12 mos (Belastingadviseur)' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'Box 3 worldwide assets on Jan 1 valuation' },
    ],
    pficTraps: {
      title: 'Dutch Beleggingsfondsen & Box 3 ETFs',
      examples: 'ABN AMRO / ING / DEGIRO UCITS ETFs and Dutch Beleggingsfondsen.',
      warning:
        'Holding European UCITS ETFs at Dutch brokers creates immediate Form 8621 PFIC burdens while Dutch Box 3 taxes deemed returns regardless of actual profit.',
    },
    relatedServiceSlugs: ['expat-tax-returns', 'foreign-corporate-filings', 'pfic-compliance', 'tax-treaties'],
  },
  {
    slug: 'switzerland',
    name: 'Switzerland',
    iso: 'CH',
    region: 'Europe',
    currency: 'CHF',
    treatyStatus: 'Active US–Switzerland Income & Estate Tax Treaties',
    totalizationStatus: 'Active Totalization Agreement (AHV / OASI)',
    heroSummary:
      'High-precision compliance for US citizens in Zurich, Geneva, and Zug—managing Swiss Pillar 2/3a pensions, Cantonal wealth taxes, CHF mortgage FX rules, and Swiss corporate entities.',
    treatyPosition: {
      headline: 'Low Cantonal Rates & Swiss Bank FATCA Strictness',
      details:
        'Low-tax cantons (Zug, Schwyz, Zurich) frequently create a gap where Swiss income tax is lower than US federal tax—requiring careful Form 2555 FEIE and Form 1116 layering.',
      savingClauseNote:
        'Swiss cantonal wealth taxes (Vermögenssteuer) are property-style wealth levies and generally do NOT qualify as creditable income taxes on IRS Form 1116.',
    },
    pensionsExplainer: {
      title: 'Swiss Pillar 1 (AHV), Pillar 2 (BVG) & Pillar 3a',
      accountTypes: '1st Pillar AHV · 2nd Pillar BVG/LPP · 3rd Pillar 3a',
      irsTreatment:
        'Swiss Pillar 2 employer contributions and investment growth are commonly taxable on Form 1040 because Swiss pensions do not qualify automatically as IRC §401(a) plans without narrow treaty interpretation.',
      actionItem:
        'Avoid Pillar 3a accounts invested in Swiss mutual funds—they trigger Form 8621 PFIC reporting on top of annual US income inclusion.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'Jan 1 – Dec 31' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'March 31 (varies by Canton)' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'Up to Sept / Nov by cantonal request' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'Worldwide Wertschriftenverzeichnis' },
    ],
    pficTraps: {
      title: 'Swiss Mandate Portfolios, Pillar 3a Funds & ETFs',
      examples: 'UBS/ZKB discretionary mandate funds, Viac/Finpension Pillar 3a funds, Swiss ETFs.',
      warning:
        'Swiss discretionary wealth mandates commonly allocate into Luxembourg or Swiss-domiciled pooled funds—triggering dozens of separate Form 8621 filings per year.',
    },
    relatedServiceSlugs: ['fbar-filing', 'foreign-pensions', 'pfic-compliance', 'renunciation-expatriation'],
  },
  {
    slug: 'ireland',
    name: 'Ireland',
    iso: 'IE',
    region: 'Europe',
    currency: 'EUR',
    treatyStatus: 'Active US–Ireland Income & Estate Tax Treaties',
    totalizationStatus: 'Active Totalization Agreement (PRSI)',
    heroSummary:
      'Tech executives and founders in Dublin and Cork face Ireland’s strict 8-year deemed disposal rule on ETFs, RSUs/stock option sourcing, and Irish remittance vs. domicile rules.',
    treatyPosition: {
      headline: 'PRSI, Tech Equity & Remittance Basis Nuances',
      details:
        'US citizens who are Irish-resident but non-domiciled may use Ireland’s remittance basis on non-Irish income—requiring strict bank account segregation so US dividends remitted to Ireland are not unexpectedly taxed at 33%–52%.',
      savingClauseNote:
        'Ireland’s 12.5%–15% corporate tax rate triggers GILTI analysis (High-Tax Exception testing vs. §962) for US founders of Irish Limited companies.',
    },
    pensionsExplainer: {
      title: 'PRSAs, Occupational Pensions & ARF Accounts',
      accountTypes: 'State Pension · Occupational DC Scheme · PRSA · Approved Retirement Fund (ARF)',
      irsTreatment:
        'Employer-sponsored Irish occupational pensions benefit from US–Ireland treaty Article 18 protections; PRSAs and post-retirement ARFs require FBAR, Form 8938, and careful treaty documentation.',
      actionItem:
        'Coordinate RSU grant-to-vest workday calendars across US and Irish payrolls so Irish PAYE withholding credits properly on Form 1116.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'Jan 1 – Dec 31' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'October 31 (Form 11)' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'Mid-November via ROS electronic filing' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'Irish Form 11 foreign asset & exit tax reporting' },
    ],
    pficTraps: {
      title: 'Irish UCITS ETFs & 8-Year Deemed Disposal',
      examples: 'Irish-domiciled iShares / Vanguard UCITS ETFs (CSPX, VWCE) and Irish unit-linked life funds.',
      warning:
        'Even US ETFs are taxed by Ireland at 41% every 8 years (Deemed Disposal), while Irish-domiciled UCITS ETFs are PFICs for the IRS—creating a classic dual regulatory trap.',
    },
    relatedServiceSlugs: ['equity-compensation', 'pfic-compliance', 'foreign-corporate-filings', 'expat-tax-returns'],
  },
  {
    slug: 'portugal',
    name: 'Portugal',
    iso: 'PT',
    region: 'Europe',
    currency: 'EUR',
    treatyStatus: 'Active US–Portugal Income Tax Treaty (1995)',
    totalizationStatus: 'Active Totalization Agreement (Segurança Social)',
    heroSummary:
      'Portugal’s NHR / IFICI (NHR 2.0) regimes, Golden Visa investment funds, and US pension taxation create unique cross-border dynamics for American retirees and entrepreneurs.',
    treatyPosition: {
      headline: 'NHR / IFICI 20% Flat Rate & US Pension Sourcing',
      details:
        'Under legacy NHR (10% foreign pension rate) or IFICI (NHR 2.0), lower Portuguese tax on foreign dividends or pensions means your US return typically carries the primary residual tax burden.',
      savingClauseNote:
        'Because Portugal has no wealth tax (only AIMI surcharge on high-value Portuguese real estate), US–Portugal tax efficiency hinges on clean Form 1116 credit timing.',
    },
    pensionsExplainer: {
      title: 'PPR Savings Plans, US IRAs & 401(k)s',
      accountTypes: 'Segurança Social · PPR (Plano Poupança Reforma) · US IRAs / 401(k)s',
      irsTreatment:
        'Portuguese PPR contracts are frequently treated by the IRS as non-qualified investment funds or PFICs rather than treaty-deferred pensions.',
      actionItem:
        'Coordinate Golden Visa fund distributions with Form 8621 PFIC QEF elections—many Portuguese Golden Visa private equity funds qualify as PFICs.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'Jan 1 – Dec 31' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'April 1 – June 30 (Modelo 3)' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'Strict June 30 cutoff (Dec 31 only for late foreign credits)' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'Anexo J foreign IBAN reporting' },
    ],
    pficTraps: {
      title: 'Golden Visa Funds, Portuguese PPRs & Unit-Linked Bonds',
      examples: 'Portuguese venture/PE Golden Visa funds, bank PPRs, and unit-linked investment bonds.',
      warning:
        'Verify before investing whether a Portuguese Golden Visa fund provides annual US PFIC QEF statements—without them, Section 1291 excess tax applies upon exit.',
    },
    relatedServiceSlugs: ['cross-border-tax-planning', 'pfic-compliance', 'foreign-property', 'feie-and-ftc'],
  },
  {
    slug: 'uae',
    name: 'United Arab Emirates',
    iso: 'AE',
    region: 'Middle East',
    currency: 'AED',
    treatyStatus: 'No US–UAE Income Tax Treaty',
    totalizationStatus: 'No Totalization Agreement',
    heroSummary:
      'Dubai and Abu Dhabi offer 0% personal income tax—making Form 2555 FEIE, Foreign Housing Exclusion, and Free Zone Company GILTI / §962 structuring essential for US expats.',
    treatyPosition: {
      headline: 'Maximizing FEIE & High-Cost Housing Limits',
      details:
        'Because the UAE levies 0% personal income tax, there are zero local income taxes to credit on Form 1116. Maximizing the FEIE (~$130,000+) and the special Dubai/Abu Dhabi Foreign Housing Exclusion is foundational.',
      savingClauseNote:
        'With the UAE introducing 9% Corporate Tax on mainland/non-qualifying Free Zone profits above AED 375,000, US founders of UAE LLCs/FZCOs face both Form 5471 and GILTI exposure without the 18.9% High-Tax Exception.',
    },
    pensionsExplainer: {
      title: 'End-of-Service Gratuity & DEWS Workplace Savings',
      accountTypes: 'UAE End-of-Service Gratuity · DIFC DEWS Plan · Offshore Savings Wrappers',
      irsTreatment:
        'Lump-sum statutory end-of-service gratuities are earned income eligible for Form 2555 (up to annual caps) in the year received; DIFC DEWS trust accounts and offshore savings plans require careful Form 3520/PFIC vetting.',
      actionItem:
        'Avoid offshore "insurance investment bonds" (Zurich, Friends Provident, Generali) pitched to Dubai expats—they are aggressive US PFIC traps.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'Calendar / Corporate Fiscal Year' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'No personal income tax return' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'UAE Corporate Tax due 9 months post-YE' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'FTA Corporate Tax registration & ESR' },
    ],
    pficTraps: {
      title: 'Offshore Investment Bonds & Isle of Man/Jersey Wrappers',
      examples: '25-year regular savings policies, offshore mirror funds, and UAE bank mutual funds.',
      warning:
        'Offshore insurance-wrapped savings plans marketed in Dubai typically fail US IRC §7702 life insurance tests, exposing all underlying funds to Form 8621 PFIC taxation.',
    },
    relatedServiceSlugs: ['feie-and-ftc', 'gilti-and-subpart-f', 'foreign-corporate-filings', 'pfic-compliance'],
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    iso: 'SG',
    region: 'Asia-Pacific',
    currency: 'SGD',
    treatyStatus: 'No Comprehensive US–Singapore Income Tax Treaty',
    totalizationStatus: 'No Totalization Agreement',
    heroSummary:
      'Low Singapore marginal tax rates, mandatory CPF accounts (for PRs), Singapore Pte Ltd founder structuring, and SRS accounts require strategic US federal tax planning.',
    treatyPosition: {
      headline: 'Low IRAS Rates Require Blended FEIE + FTC Architecture',
      details:
        'Because Singapore income tax rates (0%–24%) fall well below US marginal rates, Form 2555 FEIE plus the Singapore Foreign Housing Exclusion typically outperforms pure Foreign Tax Credits on base salary.',
      savingClauseNote:
        'Singapore has no bilateral tax treaty with the US—meaning US-source dividends paid to non-US spouses or Singapore entities face full 30% US statutory withholding.',
    },
    pensionsExplainer: {
      title: 'Central Provident Fund (CPF) & Supplementary Retirement Scheme (SRS)',
      accountTypes: 'CPF (OA / SA / MA) · SRS · US 401(k)',
      irsTreatment:
        'Because there is no US–Singapore tax treaty, employer CPF contributions and annual CPF interest are generally currently taxable on US Form 1040 (unless PR-specific exemptions or basis tracking apply), and CPF/SRS balances are FBAR/8938 reportable.',
      actionItem:
        'Maintain meticulous cost-basis tracking on taxed CPF contributions so you are not taxed a second time upon future CPF withdrawal.',
    },
    deadlinesComparison: [
      { metric: 'Tax Year', usRule: 'Jan 1 – Dec 31', localRule: 'Jan 1 – Dec 31 (Assessed in YA +1)' },
      { metric: 'Primary Filing Due', usRule: 'April 15 (June 15 abroad)', localRule: 'April 15 (paper) / April 18 (e-File IRAS)' },
      { metric: 'Extended Filing', usRule: 'Oct 15 (Form 4868)', localRule: 'Extensions granted selectively by IRAS' },
      { metric: 'Foreign Asset Reporting', usRule: 'FBAR ($10k) & Form 8938', localRule: 'Territorial remittance exemption on foreign passive income' },
    ],
    pficTraps: {
      title: 'Singapore Unit Trusts, STI ETFs & SRS Funds',
      examples: 'Nikko AM / LionGlobal unit trusts, SGX-listed STI ETFs, and Endowment policies.',
      warning:
        'Because Singapore does not tax capital gains locally, Singapore residents frequently invest in SGX unit trusts or SRS funds that become punitive PFICs on Form 8621.',
    },
    relatedServiceSlugs: ['feie-and-ftc', 'foreign-corporate-filings', 'gilti-and-subpart-f', 'foreign-pensions'],
  },
];
