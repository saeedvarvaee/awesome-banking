export interface ResearcherPublication {
  title: string;
  year: number;
  kind: 'journal-article' | 'working-paper' | 'institutional-publication' | 'book' | 'speech';
  url: string;
}

export interface ResearcherSource {
  name: string;
  url: string;
  verifiedAt: string;
  fields: string[];
}

export interface ResearcherProfile {
  id: string;
  name: string;
  role: string;
  roleType: 'academic' | 'institutional' | 'industry' | 'communicator';
  org: string;
  country: string | null;
  region: string | null;
  focus: string;
  domains: string[];
  bio: string;
  selectedPublications: ResearcherPublication[];
  identifiers: {
    googleScholar?: string;
    orcid?: string;
    openAlex?: string;
    repec?: string;
    institutional?: string;
    personalWebsite?: string;
    linkedin?: string;
  };
  url: string;
  initials: string;
  portrait?: {
    url: string;
    sourceUrl: string;
    attribution: string;
    licence: string;
  };
  verificationStatus: 'verified' | 'partial' | 'candidate';
  lastVerified: string;
  sources: ResearcherSource[];
}

/**
 * Evidence-gated seed dataset. Missing identifiers and portraits are omitted,
 * not guessed. RePEc rankings are used for discovery, never treated as an
 * objective quality score or as a substitute for first-party identity checks.
 */
export const researchers: ResearcherProfile[] = [
  {
    id: 'claudio-borio',
    name: 'Claudio Borio',
    role: 'Former Head of the Monetary and Economic Department',
    roleType: 'institutional',
    org: 'Bank for International Settlements (former affiliation)',
    country: null,
    region: null,
    focus: 'Financial cycles · Monetary policy · Macroprudential policy · Bank capital and regulation',
    domains: ['central-banking', 'risk-management', 'regulation-supervision', 'financial-markets'],
    bio: 'The BIS biography records Claudio Borio’s long service in its Monetary and Economic Department, including roles as Deputy Head, Director of Research and Statistics, and Head of Department. It also records earlier work at the OECD and Oxford University. No current institutional appointment or country is asserted in this profile.',
    selectedPublications: [
      {
        title: 'Revisiting the regulatory capital stack',
        year: 2025,
        kind: 'institutional-publication',
        url: 'https://www.bis.org/publications/fsi-brief-28-revisiting-regulatory-capital-stack'
      }
    ],
    identifiers: {},
    url: 'https://www.bis.org/author/claudio-borio',
    initials: 'CB',
    verificationStatus: 'verified',
    lastVerified: '2026-12-08',
    sources: [
      {
        name: 'Bank for International Settlements — author biography',
        url: 'https://www.bis.org/author/claudio-borio',
        verifiedAt: '2026-12-08',
        fields: ['name', 'former role', 'career history', 'research focus']
      },
      {
        name: 'Bank for International Settlements — FSI Brief 28',
        url: 'https://www.bis.org/publications/fsi-brief-28-revisiting-regulatory-capital-stack',
        verifiedAt: '2026-12-08',
        fields: ['selected publication', 'publication year', 'co-author attribution']
      }
    ]
  },
  {
    id: 'hyun-song-shin',
    name: 'Hyun Song Shin',
    role: 'Governor',
    roleType: 'institutional',
    org: 'Bank of Korea',
    country: 'Republic of Korea',
    region: 'Asia-Pacific',
    focus: 'Banking · International finance · Monetary economics · Digital innovation · Payment systems',
    domains: ['banking-fundamentals', 'central-banking', 'payments-infrastructure', 'digital-banking', 'financial-markets'],
    bio: 'Hyun Song Shin is Governor of the Bank of Korea. His official biography records earlier academic appointments at Oxford, Southampton, the London School of Economics and Princeton, followed by senior research leadership at the BIS. His published work spans banking, international finance and monetary economics, with recent contributions on digital innovation and financial infrastructure.',
    selectedPublications: [
      {
        title: 'Putting AI agents through their paces on general tasks',
        year: 2025,
        kind: 'working-paper',
        url: 'https://www.bis.org/publications/working-paper-1245-putting-ai-agents-through-their-paces-general-tasks'
      },
      {
        title: 'Which exchange rate matters to global investors?',
        year: 2024,
        kind: 'working-paper',
        url: 'https://www.bis.org/publ/work1210.htm'
      }
    ],
    identifiers: {},
    url: 'https://www.bok.or.kr/eng/main/contents.do?menuNo=400472',
    initials: 'HS',
    verificationStatus: 'verified',
    lastVerified: '2026-12-08',
    sources: [
      {
        name: 'Bank of Korea — Governor profile',
        url: 'https://www.bok.or.kr/eng/main/contents.do?menuNo=400472',
        verifiedAt: '2026-12-08',
        fields: ['name', 'current role', 'institution', 'tenure', 'education', 'career history']
      },
      {
        name: 'Bank for International Settlements — author biography',
        url: 'https://www.bis.org/author/hyun-song-shin',
        verifiedAt: '2026-12-08',
        fields: ['research focus', 'career history', 'professional biography']
      },
      {
        name: 'Bank for International Settlements — Working Paper 1245',
        url: 'https://www.bis.org/publications/working-paper-1245-putting-ai-agents-through-their-paces-general-tasks',
        verifiedAt: '2026-12-08',
        fields: ['selected publication', 'publication year', 'co-author attribution']
      },
      {
        name: 'Bank for International Settlements — Working Paper 1210',
        url: 'https://www.bis.org/publ/work1210.htm',
        verifiedAt: '2026-12-08',
        fields: ['selected publication', 'publication year', 'co-author attribution']
      }
    ]
  }
];
