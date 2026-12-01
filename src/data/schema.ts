/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Canonical Schema Structure for US Tax Expats (ustaxexpats.com)
 * ---------------------------------------------------------------------------
 * Defines all domain entities, media assets, navigation routes, legal types,
 * and relational cross-link definitions across the application.
 */

/* ============================================================================
 * 1. CORE TAX PRACTICE & DIRECTORY ENTITIES
 * ========================================================================== */

export interface DivisionSituation {
  title: string;
  detail: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface Division {
  slug: string;
  index: string;
  title: string;
  eyebrow: string;
  shortDesc: string;
  heroSummary: string;
  situations: DivisionSituation[];
  serviceSlugs: string[];
  faqs: FaqEntry[];
}

export type ServiceGroupImageKey =
  | 'business'
  | 'plate_compliance'
  | 'plate_amnesty'
  | 'plate_treaty'
  | 'plate_assets'
  | 'plate_wealth'
  | 'plate_advisory';

export interface ServiceGroup {
  index: string;
  title: string;
  eyebrow: string;
  summary: string;
  imageKey: ServiceGroupImageKey;
  serviceSlugs: string[];
}

export interface ServiceTimelineStage {
  step: string;
  title: string;
  detail: string;
}

export interface ServicePenaltyCallout {
  title: string;
  riskSummary: string;
  statutoryRange: string;
}

export interface ServiceItem {
  slug: string;
  groupIndex: string;
  groupTitle: string;
  title: string;
  shortDesc: string;
  heroSummary: string;
  whoNeedsThis: string[];
  timeline: ServiceTimelineStage[];
  penaltyCallout: ServicePenaltyCallout;
  relatedFormSlugs: string[];
  relatedCountrySlugs: string[];
  faqs: FaqEntry[];
}

export interface FormGroup {
  id: string;
  title: string;
  description: string;
  formSlugs: string[];
}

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
  faqs: FaqEntry[];
}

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

/* ============================================================================
 * 2. EDITORIAL, OPERATIONAL & CONVERSION ENTITIES
 * ========================================================================== */

export interface Testimonial {
  id: string;
  quote: string;
  outcome: string;
  name: string;
  role: string;
  location: string;
  division: string;
}

export type ArticleCategory =
  | 'Compliance'
  | 'Investments & PFIC'
  | 'Business Owners'
  | 'Life Events';

export interface ArticleSection {
  heading: string;
  body: string;
}

export interface Article {
  slug: string;
  title: string;
  category: ArticleCategory;
  publishedDate: string;
  readTime: string;
  author: string;
  summary: string;
  sections: ArticleSection[];
  relatedServiceSlug: string;
}

export type FaqCategory =
  | 'General Filing'
  | 'FEIE & Credits'
  | 'FBAR & FATCA'
  | 'Amnesty & Catch-Up'
  | 'Business & Entities';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export interface DeadlineEvent {
  id: string;
  monthIndex: number; // 0..11
  monthLabel: string;
  day: string;
  title: string;
  countrySlug: string; // 'us-federal' or CountryGuide.slug
  countryLabel: string;
  appliesTo: string;
  formReference: string;
  detail: string;
}

export type PricingAudience = 'individual' | 'business';

export interface PricingTier {
  id: string;
  name: string;
  audience: PricingAudience;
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

export type LegalType = 'privacy' | 'terms' | 'cookies';

export interface LegalDocument {
  eyebrow: string;
  title: string;
  updated: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

/* ============================================================================
 * 3. VISUAL ASSET & INTERACTIVE INTAKE ENTITIES
 * ========================================================================== */

export type ImageAssetKey =
  | 'hero'
  | 'compliance'
  | 'business'
  | 'wealth'
  | 'about'
  | 'horizon'
  | 'divFamilies'
  | 'divFounders'
  | 'divAmnesty'
  | 'divGreencard'
  | 'workflowScoping'
  | 'workflowPortal';

export interface DivisionMediaItem {
  src: string;
  objectPos: string;
  alt: string;
}

export interface ConsultationBookingPayload {
  desk: 'individual' | 'business';
  selectedDate: string;
  selectedSlot: string;
  fullName: string;
  email: string;
  country: string;
  notes?: string;
}

export interface QuoteRequestPayload {
  fullName: string;
  email: string;
  country: string;
  taxYearsNeeded: string;
  entityTypes: string[];
  foreignAccountBracket: string;
  notes?: string;
}

/* ============================================================================
 * 4. APPLICATION ROUTE & RELATIONAL SCHEMA MAP
 * ========================================================================== */

export interface RouteSchemaEntry {
  path: string;
  pageComponent: string;
  entitySource: string | null;
  dynamicParam?: string;
}

export const WEBSITE_ROUTES_SCHEMA: RouteSchemaEntry[] = [
  { path: '/', pageComponent: 'HomePage', entitySource: 'DIVISIONS, SERVICE_GROUPS, COUNTRIES, TAX_FORMS, ARTICLES, HOME_FAQS, TESTIMONIALS' },
  { path: '/about', pageComponent: 'AboutPage', entitySource: 'TEAM_MEMBERS' },
  { path: '/divisions', pageComponent: 'DivisionsPage', entitySource: 'DIVISIONS' },
  { path: '/divisions/:slug', pageComponent: 'DivisionsPage', entitySource: 'DIVISIONS', dynamicParam: 'slug' },
  { path: '/services', pageComponent: 'ServicesPage', entitySource: 'SERVICE_GROUPS, SERVICES' },
  { path: '/services/:slug', pageComponent: 'ServicesPage', entitySource: 'SERVICES', dynamicParam: 'slug' },
  { path: '/forms', pageComponent: 'FormsPage', entitySource: 'FORM_GROUPS, TAX_FORMS' },
  { path: '/forms/:slug', pageComponent: 'FormsPage', entitySource: 'TAX_FORMS', dynamicParam: 'slug' },
  { path: '/countries', pageComponent: 'CountriesPage', entitySource: 'COUNTRIES' },
  { path: '/countries/:slug', pageComponent: 'CountriesPage', entitySource: 'COUNTRIES', dynamicParam: 'slug' },
  { path: '/contact', pageComponent: 'ContactPage', entitySource: null },
  { path: '/pricing', pageComponent: 'PricingPage', entitySource: 'PRICING_TIERS' },
  { path: '/faqs', pageComponent: 'FaqsPage', entitySource: 'ALL_FAQS' },
  { path: '/resources', pageComponent: 'ResourcesPage', entitySource: 'ARTICLES' },
  { path: '/deadlines', pageComponent: 'DeadlinesPage', entitySource: 'DEADLINE_EVENTS' },
  { path: '/portal', pageComponent: 'PortalPage', entitySource: null },
  { path: '/privacy', pageComponent: 'LegalPage', entitySource: 'LEGAL_DOCS.privacy' },
  { path: '/terms', pageComponent: 'LegalPage', entitySource: 'LEGAL_DOCS.terms' },
  { path: '/cookies', pageComponent: 'LegalPage', entitySource: 'LEGAL_DOCS.cookies' },
];

export const ENTITY_RELATIONS_SCHEMA = {
  Division: {
    primaryKey: 'slug',
    foreignKeys: {
      serviceSlugs: 'ServiceItem.slug[]',
    },
  },
  ServiceGroup: {
    primaryKey: 'index',
    foreignKeys: {
      serviceSlugs: 'ServiceItem.slug[]',
    },
  },
  ServiceItem: {
    primaryKey: 'slug',
    foreignKeys: {
      groupIndex: 'ServiceGroup.index',
      relatedFormSlugs: 'TaxFormItem.slug[]',
      relatedCountrySlugs: 'CountryGuide.slug[]',
    },
  },
  FormGroup: {
    primaryKey: 'id',
    foreignKeys: {
      formSlugs: 'TaxFormItem.slug[]',
    },
  },
  TaxFormItem: {
    primaryKey: 'slug',
    foreignKeys: {
      relatedServiceSlugs: 'ServiceItem.slug[]',
      relatedFormSlugs: 'TaxFormItem.slug[]',
    },
  },
  CountryGuide: {
    primaryKey: 'slug',
    foreignKeys: {
      relatedServiceSlugs: 'ServiceItem.slug[]',
    },
  },
  Article: {
    primaryKey: 'slug',
    foreignKeys: {
      relatedServiceSlug: 'ServiceItem.slug',
    },
  },
  DeadlineEvent: {
    primaryKey: 'id',
    foreignKeys: {
      countrySlug: "'us-federal' | CountryGuide.slug",
    },
  },
} as const;
