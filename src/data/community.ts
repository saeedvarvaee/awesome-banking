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

export const communityRegions = [{"id":"europe","names":{"en":"Europe","fa":"اروپا","ar":"أوروبا","zh-cn":"欧洲","es":"Europa","hi":"यूरोप","fr":"Europe"}},{"id":"north-america","names":{"en":"North America","fa":"آمریکای شمالی","ar":"أمريكا الشمالية","zh-cn":"北美洲","es":"América del Norte","hi":"उत्तरी अमेरिका","fr":"Amérique du Nord"}},{"id":"asia-pacific","names":{"en":"Asia-Pacific","fa":"آسیا-اقیانوسیه","ar":"آسيا والمحيط الهادئ","zh-cn":"亚太地区","es":"Asia-Pacífico","hi":"एशिया-प्रशांत","fr":"Asie-Pacifique"}},{"id":"middle-east","names":{"en":"Middle East","fa":"خاورمیانه","ar":"الشرق الأوسط","zh-cn":"中东","es":"Oriente Medio","hi":"मध्य पूर्व","fr":"Moyen-Orient"}},{"id":"africa","names":{"en":"Africa","fa":"آفریقا","ar":"أفريقيا","zh-cn":"非洲","es":"África","hi":"अफ्रीका","fr":"Afrique"}},{"id":"latin-america","names":{"en":"Latin America","fa":"آمریکای لاتین","ar":"أمريكا اللاتينية","zh-cn":"拉丁美洲","es":"América Latina","hi":"लैटिन अमेरिका","fr":"Amérique latine"}}] as const;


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

