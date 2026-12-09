import type { BankingResource } from './knowledge';

/**
 * Individually identified employer simulations. These are kept separate from
 * broad provider catalogues so the course directory can distinguish a real
 * programme from a discovery platform.
 */
export const additionalCourses: BankingResource[] = [
  {
    id: 'forage-citi-investment-banking',
    title: 'Investment Banking — Citi Virtual Experience',
    publisher: 'Citi via Forage',
    url: 'https://www.theforage.com/simulations/citi/investment-banking-9wcw',
    type: 'learning',
    description: 'Free, self-paced investment-banking simulation covering company analysis, comparable-company analysis, enterprise valuation, financial modelling, forecasting and client recommendations. Forage issues a completion certificate after the required tasks and policy acknowledgement.',
    categories: ['courses'],
    language: 'en',
    access: 'open',
    imageUrl: 'https://cdn.theforage.com/vinternships/companyassets/8eNRcRqBZM9HLvwGw/Eofm5t6uMHFSGLtuW/1684978966368/MicrosoftTeams-image%20%2818%29.png',
    lastEditorialReview: '2026-12-09',
    lastVerified: '2026-12-09',
    maintenanceStatus: 'active',
  },
  {
    id: 'forage-white-case-banking-finance',
    title: 'Banking & Finance — White & Case Virtual Learning Programme',
    publisher: 'White & Case via Forage',
    url: 'https://www.theforage.com/simulations/white-case/banking-finance-qmbm',
    type: 'learning',
    description: 'Free, self-paced 1–2 hour virtual experience for students and career changers. Covers bond issuances, debt programmes, equity-linked transactions, credit analysis and securities documentation. A completion certificate is available.',
    categories: ['courses'],
    language: 'en',
    access: 'open',
    imageUrl: 'https://cdn.theforage.com/vinternships/companyassets/9hK4eiXfvszdvjn3j/hLwACtLF9vzXFpvrc/1791178640209/White_Case_Logo_Blue.png',
    lastEditorialReview: '2026-12-09',
    lastVerified: '2026-12-09',
    maintenanceStatus: 'active',
  },
  {
    id: 'forage-weil-private-equity-finance',
    title: 'Private Equity and Finance — Weil Virtual Experience Programme',
    publisher: 'Weil via Forage',
    url: 'https://www.theforage.com/simulations/weil-uk/private-equity-finance-iekl',
    type: 'learning',
    description: 'Free, self-paced virtual experience of legal and financial work across private equity, banking and finance, and restructuring. Includes transaction analysis, legal research and written work. A completion certificate is available.',
    categories: ['courses'],
    language: 'en',
    access: 'open',
    imageUrl: 'https://cdn.theforage.com/vinternships/companyassets/XTAc9sksuXvoqbPTp/3TSpykPo9WYB5kFGd/Weil%20RGB%20300dpi.jpg',
    lastEditorialReview: '2026-12-09',
    lastVerified: '2026-12-09',
    maintenanceStatus: 'active',
  },
];
