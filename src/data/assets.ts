export const IMAGES = {
  hero: '/src/assets/images/hero_expat_advisory_1796059297928.jpg',
  compliance: '/src/assets/images/service_annual_compliance_1796059298502.jpg',
  business: '/src/assets/images/service_business_entities_1796059299310.jpg',
  wealth: '/src/assets/images/service_wealth_estates_1796059299500.jpg',
  about: '/src/assets/images/about_leadership_firm_1796059300692.jpg',
  horizon: '/src/assets/images/country_global_horizon_1796059300978.jpg',
  divFamilies: '/src/assets/images/division_families_1796099548302.jpg',
  divFounders: '/src/assets/images/division_founders_1796099549134.jpg',
  divAmnesty: '/src/assets/images/division_amnesty_1796099549866.jpg',
  divGreencard: '/src/assets/images/division_greencard_1796099550585.jpg',
  workflowScoping: '/src/assets/images/workflow_scoping_1796099550921.jpg',
  workflowPortal: '/src/assets/images/workflow_portal_1796099551720.jpg',
} as const;

export const DIVISION_MEDIA: Record<
  string,
  { src: string; objectPos: string; alt: string }
> = {
  'individuals-and-families': {
    src: IMAGES.divFamilies,
    objectPos: 'object-center',
    alt: 'European penthouse residential study for expatriate individuals and families',
  },
  'business-owners-and-entrepreneurs': {
    src: IMAGES.divFounders,
    objectPos: 'object-center',
    alt: 'Modern international executive boardroom for cross-border business owners',
  },
  'accidental-americans-and-catch-up': {
    src: IMAGES.divAmnesty,
    objectPos: 'object-center',
    alt: 'Archival legal portfolio and fiduciary documents on dark slate desk',
  },
  'moving-abroad-and-returning': {
    src: IMAGES.horizon,
    objectPos: 'object-center',
    alt: 'Global metropolitan horizon representing international relocation and repatriation',
  },
  'green-card-holders-abroad': {
    src: IMAGES.divGreencard,
    objectPos: 'object-center',
    alt: 'Neoclassical international consulate architecture representing permanent resident compliance',
  },
  'high-net-worth-trusts-estates': {
    src: IMAGES.wealth,
    objectPos: 'object-center',
    alt: 'Private wealth library and cross-border trust and estate advisory suite',
  },
};
