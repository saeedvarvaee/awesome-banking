import { categories } from './knowledge';
import {
  localizedCategoryDescription,
  localizedCategoryTitle,
  localizedCategoryTopics,
} from './category-locales';

/**
 * A Community view over the canonical banking taxonomy.
 * Domain IDs and ordering are owned by src/data/knowledge.ts, not this module.
 */
export interface CommunityDomain {
  id: string;
  domain: string;
  name: string;
  description: string;
  topics: string[];
  topicCount: number;
  index: number;
}

export function getCommunityDomains(locale: string): CommunityDomain[] {
  return categories.map((category, index) => {
    const topics = localizedCategoryTopics(category, locale);
    return {
      id: category.id,
      domain: category.id,
      name: localizedCategoryTitle(category, locale),
      description: localizedCategoryDescription(category, locale),
      topics,
      topicCount: topics.length,
      index: index + 1,
    };
  });
}

/** Research themes intentionally share the same canonical 35-domain identity. */
export const getCommunityResearchThemes = getCommunityDomains;

export const communityRegions = [
  { id: 'africa', names: { en: 'Africa', fa: 'آفریقا', ar: 'أفريقيا', 'zh-cn': '非洲', es: 'África', hi: 'अफ्रीका', fr: 'Afrique' } },
  { id: 'east-asia-pacific', names: { en: 'East Asia & Pacific', fa: 'شرق آسیا و اقیانوسیه', ar: 'شرق آسيا والمحيط الهادئ', 'zh-cn': '东亚和太平洋地区', es: 'Asia Oriental y el Pacífico', hi: 'पूर्वी एशिया और प्रशांत', fr: 'Asie de l’Est et Pacifique' } },
  { id: 'europe-central-asia', names: { en: 'Europe & Central Asia', fa: 'اروپا و آسیای مرکزی', ar: 'أوروبا وآسيا الوسطى', 'zh-cn': '欧洲和中亚', es: 'Europa y Asia Central', hi: 'यूरोप और मध्य एशिया', fr: 'Europe et Asie centrale' } },
  { id: 'latin-america-caribbean', names: { en: 'Latin America & Caribbean', fa: 'آمریکای لاتین و کارائیب', ar: 'أمريكا اللاتينية والكاريبي', 'zh-cn': '拉丁美洲和加勒比地区', es: 'América Latina y el Caribe', hi: 'लैटिन अमेरिका और कैरिबियन', fr: 'Amérique latine et Caraïbes' } },
  { id: 'middle-east-north-africa', names: { en: 'Middle East & North Africa', fa: 'خاورمیانه و شمال آفریقا', ar: 'الشرق الأوسط وشمال أفريقيا', 'zh-cn': '中东和北非', es: 'Oriente Medio y Norte de África', hi: 'मध्य पूर्व और उत्तरी अफ्रीका', fr: 'Moyen-Orient et Afrique du Nord' } },
  { id: 'north-america', names: { en: 'North America', fa: 'آمریکای شمالی', ar: 'أمريكا الشمالية', 'zh-cn': '北美洲', es: 'América del Norte', hi: 'उत्तरी अमेरिका', fr: 'Amérique du Nord' } },
  { id: 'south-asia', names: { en: 'South Asia', fa: 'آسیای جنوبی', ar: 'جنوب آسيا', 'zh-cn': '南亚', es: 'Asia Meridional', hi: 'दक्षिण एशिया', fr: 'Asie du Sud' } },
] as const;


export type CommunityRole = 'visitor' | 'member' | 'verified-professional' | 'contributor' | 'moderator' | 'research-editor' | 'country-ambassador' | 'administrator';
export type ProfileFieldVisibility = 'public' | 'private' | 'hidden';
export type VerificationKind = 'email' | 'professional-affiliation' | 'academic-affiliation' | 'organization-representative';
export type CommunityLifecycle = 'proposed' | 'accepting-contributors' | 'active' | 'under-review' | 'published' | 'completed' | 'paused' | 'withdrawn';

export interface CommunityProfile {
  id: string;
  memberId: string;
  displayName: string;
  headline?: string;
  countryCode?: string;
  professionalRole?: string;
  canonicalOrganizationId?: string;
  expertise: string[];
  biography?: string;
  researchInterests: string[];
  publicPublicationUrls: string[];
  professionalWebsite?: string;
  linkedInUrl?: string;
  languages: string[];
  visibility: Record<string, ProfileFieldVisibility>;
  verification: Array<{ kind: VerificationKind; status: 'unverified' | 'pending' | 'verified' | 'expired' | 'revoked'; reviewedAt?: string; expiresAt?: string }>;
}

export interface CommunityEvent {
  id: string;
  title: string;
  description: string;
  organizer: string;
  startsAtUtc: string;
  endsAtUtc?: string;
  timeZone: string;
  format: 'online' | 'in-person' | 'hybrid';
  location?: string;
  language: string;
  topicId: string;
  registrationUrl?: string;
  status: 'draft' | 'published' | 'cancelled' | 'completed';
  sourceUrl: string;
}

export interface CommunityResearchProject {
  id: string;
  title: string;
  researchQuestion: string;
  scope: string;
  leadMemberId?: string;
  contributorMemberIds: string[];
  methodology: string;
  expectedOutput: string;
  sourceUrls: string[];
  attributionPolicy: string;
  status: CommunityLifecycle;
}

export const communityCapabilities = {
  static: ['Public overview','Topic taxonomy','Regional chapter framework','Governance policies','Proposed research themes'],
  backendRequired: ['Authentication','Member profiles and privacy controls','Role enforcement','Private groups and messaging','Event registration','Research submissions','Moderation and appeals','Mentorship matching']
} as const;



/**
 * Official event discovery entry points reviewed on 2026-12-08.
 * These are source links, not imported event records or endorsements.
 */
export const communityEventSources = [
  { id: 'bis', name: 'Bank for International Settlements', scope: 'mixed', url: 'https://www.bis.org/media/events' },
  { id: 'imf-live', name: 'International Monetary Fund — IMF Live', scope: 'public', url: 'https://www.imf.org/en/live' },
  { id: 'world-bank', name: 'World Bank Group — Events', scope: 'public', url: 'https://www.worldbank.org/en/events/all' },
  { id: 'ecb', name: 'European Central Bank — Conferences & Seminars', scope: 'public', url: 'https://www.ecb.europa.eu/press/conferences/html/index.en.html' },
  { id: 'bank-of-england', name: 'Bank of England — Upcoming Events', scope: 'public', url: 'https://www.bankofengland.co.uk/events/upcoming-events' },
  { id: 'federal-reserve', name: 'Federal Reserve — Calendar', scope: 'public', url: 'https://www.federalreserve.gov/newsevents/calendar.htm' },
  { id: 'fatf', name: 'Financial Action Task Force — Event Calendar', scope: 'mixed', url: 'https://www.fatf-gafi.org/en/calendars/events.html' },
  { id: 'oecd', name: 'OECD — Events', scope: 'public', url: 'https://www.oecd.org/en/events.html' },
] as const;
