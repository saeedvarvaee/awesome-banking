import type { LocaleCode } from './locales';

export interface NavigationCopy {
  knowledge: string;
  architectureExplorer: string;
  standardsExplorer: string;
  developerLab: string;
  advancedLanguageEcosystem: string;
  community: string;
  directory: string;
  resources: string;
  research: string;
  institute: string;
  roadmap: string;
  comparisons: string;
  apiGuides: string;
  menu: string;
  more: string;
  search: string;
  primaryNavigation: string;
}

const navigationCopy = {
  en: {
    knowledge: 'Knowledge Hub',
    architectureExplorer: 'Architecture Explorer',
    standardsExplorer: 'Standards & Interoperability',
    developerLab: 'Developer Lab',
    advancedLanguageEcosystem: 'Advanced Languages',
    community: 'Community',
    directory: 'Directory',
    resources: 'Resources',
    research: 'Research & Data',
    institute: 'Global Banking Institute',
    roadmap: 'Roadmap',
    comparisons: 'Country Indicators Comparison',
    apiGuides: 'API Guides',
    menu: 'Menu',
    more: 'More',
    search: 'Search',
    primaryNavigation: 'Primary navigation',
  },
  fa: {
    knowledge: 'مرکز دانش',
    architectureExplorer: 'کاوشگر معماری بانکداری',
    standardsExplorer: 'استانداردها و تعامل‌پذیری',
    developerLab: 'آزمایشگاه توسعه‌دهندگان',
    advancedLanguageEcosystem: 'زبان‌های پیشرفته',
    community: 'جامعه جهانی',
    directory: 'فهرست جهانی بانکداری',
    resources: 'منابع',
    research: 'پژوهش و داده',
    institute: 'مؤسسه جهانی بانکداری',
    roadmap: 'نقشه راه',
    comparisons: 'مقایسه شاخص‌های کشورها',
    apiGuides: 'راهنمای API',
    menu: 'فهرست',
    more: 'بیشتر',
    search: 'جست‌وجو',
    primaryNavigation: 'پیمایش اصلی',
  },
  ar: {
    knowledge: 'مركز المعرفة',
    architectureExplorer: 'مستكشف البنية المصرفية',
    standardsExplorer: 'المعايير والتشغيل البيني',
    developerLab: 'مختبر المطورين',
    advancedLanguageEcosystem: 'اللغات المتقدمة',
    community: 'المجتمع العالمي',
    directory: 'الدليل المصرفي العالمي',
    resources: 'المصادر',
    research: 'البحث والبيانات',
    institute: 'المعهد العالمي للمصارف',
    roadmap: 'خارطة الطريق',
    comparisons: 'مقارنة مؤشرات الدول',
    apiGuides: 'أدلة API',
    menu: 'القائمة',
    more: 'المزيد',
    search: 'بحث',
    primaryNavigation: 'التنقل الرئيسي',
  },
  'zh-cn': {
    knowledge: '知识中心',
    architectureExplorer: '银行架构探索器',
    standardsExplorer: '银行标准与互操作性',
    developerLab: '开发者实验室',
    advancedLanguageEcosystem: '高级语言生态',
    community: '全球社区',
    directory: '全球银行业目录',
    resources: '资源',
    research: '研究与数据',
    institute: '全球银行业研究院',
    roadmap: '路线图',
    comparisons: '国家指标比较',
    apiGuides: 'API 指南',
    menu: '菜单',
    more: '更多',
    search: '搜索',
    primaryNavigation: '主导航',
  },
  es: {
    knowledge: 'Centro de conocimiento',
    architectureExplorer: 'Explorador de arquitectura bancaria',
    standardsExplorer: 'Estándares e interoperabilidad',
    developerLab: 'Laboratorio de desarrollo',
    advancedLanguageEcosystem: 'Lenguajes avanzados',
    community: 'Comunidad global',
    directory: 'Directorio bancario',
    resources: 'Recursos',
    research: 'Investigación y datos',
    institute: 'Instituto Global de Banca',
    roadmap: 'Hoja de ruta',
    comparisons: 'Comparación de indicadores por país',
    apiGuides: 'Guías API',
    menu: 'Menú',
    more: 'Más',
    search: 'Buscar',
    primaryNavigation: 'Navegación principal',
  },
  hi: {
    knowledge: 'ज्ञान केंद्र',
    architectureExplorer: 'बैंकिंग आर्किटेक्चर एक्सप्लोरर',
    standardsExplorer: 'बैंकिंग मानक और इंटरऑपरेबिलिटी',
    developerLab: 'डेवलपर प्रयोगशाला',
    advancedLanguageEcosystem: 'उन्नत भाषाएँ',
    community: 'वैश्विक समुदाय',
    directory: 'वैश्विक बैंकिंग निर्देशिका',
    resources: 'संसाधन',
    research: 'शोध और डेटा',
    institute: 'वैश्विक बैंकिंग संस्थान',
    roadmap: 'रोडमैप',
    comparisons: 'देशों के संकेतकों की तुलना',
    apiGuides: 'API मार्गदर्शिकाएँ',
    menu: 'मेनू',
    more: 'अधिक',
    search: 'खोजें',
    primaryNavigation: 'मुख्य नेविगेशन',
  },
  fr: {
    knowledge: 'Centre de connaissances',
    architectureExplorer: 'Explorateur d’architecture bancaire',
    standardsExplorer: 'Normes et interopérabilité',
    developerLab: 'Laboratoire développeur',
    advancedLanguageEcosystem: 'Langages avancés',
    community: 'Communauté mondiale',
    directory: 'Répertoire bancaire',
    resources: 'Ressources',
    research: 'Recherche et données',
    institute: 'Institut bancaire mondial',
    roadmap: 'Feuille de route',
    comparisons: 'Comparaison des indicateurs des pays',
    apiGuides: 'Guides API',
    menu: 'Menu',
    more: 'Plus',
    search: 'Rechercher',
    primaryNavigation: 'Navigation principale',
  },
} satisfies Record<LocaleCode, NavigationCopy>;

export function getNavigationCopy(locale: string): NavigationCopy {
  return navigationCopy[locale as LocaleCode] ?? navigationCopy.en;
}
