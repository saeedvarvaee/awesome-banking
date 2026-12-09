import type { LocaleCode } from './locales';

export interface StandardsExplorerFramework {
  id: string;
  acronym: string;
  name: string;
  owner: string;
  role: string;
  scope: string;
  contribution: string;
  boundary: string;
  status: string;
  metrics?: string;
  sources: Array<{ label: string; url: string }>;
}

export interface StandardsExplorerCopy {
  title: string;
  description: string;
  kicker: string;
  frameworkHeading: string;
  frameworkIntro: string;
  mapHeading: string;
  mapIntro: string;
  sequenceHeading: string;
  sequenceIntro: string;
  caveatHeading: string;
  caveat: string;
  sourcesHeading: string;
  ownerLabel: string;
  roleLabel: string;
  concernLabel: string;
  referenceLabel: string;
  scopeLabel: string;
  contributionLabel: string;
  boundaryLabel: string;
  statusLabel: string;
  metricsLabel: string;
  rows: Array<{ concern: string; reference: string; contribution: string; boundary: string }>;
  steps: Array<{ title: string; detail: string }>;
}

export const standardsFrameworks: StandardsExplorerFramework[] = [
  {
    id: 'bian-14',
    acronym: 'BIAN 14.0',
    name: 'Banking Industry Architecture Network Service Landscape',
    owner: 'Banking Industry Architecture Network (BIAN)',
    role: 'Banking capability and service-domain reference architecture',
    scope: 'A structured model of banking business domains, capabilities, service domains, service operations, business objects and service relationships.',
    contribution: 'Helps banks name and decompose business responsibilities consistently, discuss target operating models, and map service boundaries to implementation interfaces.',
    boundary: 'BIAN is not a turnkey core-banking product, a universal enterprise architecture, or a regulator-issued compliance standard. Its service-domain model does not prescribe one deployment topology.',
    status: 'Version 14.0, published February 2026',
    metrics: '322 service domains · 586 business capabilities · 242 semantic APIs',
    sources: [
      { label: 'BIAN Service Landscape', url: 'https://bian.org/deliverables/service-landscape/' },
      { label: 'BIAN 14.0 release notes', url: 'https://bian.org/wp-content/uploads/2026/02/BIAN-v14.0-Release-Notes-v1.0_-Final-Version.pdf' },
    ],
  },
  {
    id: 'iso-20022',
    acronym: 'ISO 20022',
    name: 'Universal financial industry message scheme',
    owner: 'International Organization for Standardization (ISO)',
    role: 'Structured financial messaging and business-data semantics',
    scope: 'A methodology, modelling approach and repository for financial business messages and their data components across payments, securities, cards, foreign exchange and related domains.',
    contribution: 'Provides a common vocabulary and structured message definitions that support richer, more consistent exchange of financial information between institutions and market infrastructures.',
    boundary: 'ISO 20022 is not a bank service architecture, an API gateway specification, or a settlement system. Implementations still need market-practice rules, usage guidelines, validation and governance.',
    status: 'International standard with maintained message definitions and market implementations',
    sources: [
      { label: 'ISO 20022 official website', url: 'https://www.iso20022.org/' },
      { label: 'SWIFT ISO 20022 overview', url: 'https://www.swift.com/standards/iso-20022' },
    ],
  },
  {
    id: 'cpmi-api',
    acronym: 'CPMI API harmonisation',
    name: 'Recommendations and toolkit for cross-border payment APIs',
    owner: 'Committee on Payments and Market Infrastructures (BIS)',
    role: 'API design and interoperability guidance',
    scope: 'Ten recommendations covering harmonisation processes, API design principles, use of international data standards, developer experience and pre-validation APIs.',
    contribution: 'Offers a practical framework for reducing avoidable differences between cross-border payment APIs while preserving room for jurisdictional and scheme-specific implementation.',
    boundary: 'The recommendations do not prescribe one universal API standard, one mandatory technology stack, or a single global payment network.',
    status: 'CPMI recommendations and toolkit, published October 2024',
    sources: [
      { label: 'CPMI recommendations and toolkit', url: 'https://www.bis.org/publications/promoting-harmonisation-application-programming-interfaces-enhance-cross-border-payments-recommendations-and-toolkit' },
    ],
  },
  {
    id: 'project-aperta',
    acronym: 'Project Aperta',
    name: 'Cross-border open-finance interoperability prototype',
    owner: 'BIS Innovation Hub and participating authorities',
    role: 'Network-of-networks interoperability and trusted data exchange',
    scope: 'A prototype connecting existing domestic open-finance networks through a neutral interoperability layer, with SME banking and trade finance as test cases.',
    contribution: 'Demonstrates how domestic open-finance ecosystems may interconnect across borders without requiring every market to adopt one identical domestic framework.',
    boundary: 'Aperta is an experimental prototype and project report, not a live global utility, a production scheme, or a replacement for domestic legal, consent, identity and data-protection frameworks.',
    status: 'Prototype report published May 2026',
    sources: [
      { label: 'BIS Project Aperta report', url: 'https://www.bis.org/publications/project-aperta-enabling-cross-border-interconnectivity-through-open-finance-interoperability' },
      { label: 'BIS Project Aperta overview', url: 'https://www.bis.org/project/aperta' },
    ],
  },
];

const copy = {
  en: {
    title: 'Banking Standards & Interoperability Explorer',
    description: 'Understand how banking capability models, financial messages, API guidance and cross-border open-finance networks fit together without confusing their roles.',
    kicker: 'REFERENCE ARCHITECTURE / 02',
    frameworkHeading: 'Four complementary reference systems',
    frameworkIntro: 'These initiatives solve different problems. Their value comes from connecting the right layer to the right implementation decision, not from treating them as interchangeable standards.',
    mapHeading: 'A practical standards crosswalk',
    mapIntro: 'Use this map to identify which reference is relevant to a particular architecture concern.',
    sequenceHeading: 'From business need to interoperable service',
    sequenceIntro: 'A disciplined implementation sequence keeps business semantics, API contracts, message payloads and cross-border trust controls distinct.',
    caveatHeading: 'Interpretation and limits',
    caveat: 'This is an educational crosswalk based on the cited primary sources. It is not a formal BIAN conformance assessment, ISO certification, legal opinion or implementation blueprint. Verify current release versions, market practice, scheme rules and jurisdictional obligations before using a reference in a live programme.',
    sourcesHeading: 'Primary institutional sources',
    ownerLabel: 'Maintainer',
    roleLabel: 'Architectural role',
    concernLabel: 'Architecture concern',
    referenceLabel: 'Relevant reference',
    scopeLabel: 'What it covers',
    contributionLabel: 'Where it helps',
    boundaryLabel: 'What it does not define',
    statusLabel: 'Release / status',
    metricsLabel: 'Published model size',
    rows: [
      { concern: 'Business capability and service boundaries', reference: 'BIAN 14.0', contribution: 'Name business responsibilities and decompose the bank into service domains and capabilities.', boundary: 'Does not dictate microservices, vendor products or physical deployment.' },
      { concern: 'Financial message structure and semantics', reference: 'ISO 20022', contribution: 'Define structured business messages and reusable financial data components.', boundary: 'Does not define the bank’s internal service architecture or API security.' },
      { concern: 'API design across payment ecosystems', reference: 'CPMI API toolkit', contribution: 'Improve consistency, developer experience, data standards use and pre-validation.', boundary: 'Does not impose one global API specification.' },
      { concern: 'Cross-border open-finance connectivity', reference: 'Project Aperta', contribution: 'Explore a neutral interoperability layer between domestic open-finance networks.', boundary: 'Does not replace national consent, identity, privacy or licensing rules.' },
    ],
    steps: [
      { title: '1. Define the business capability', detail: 'Start with the customer or operational outcome, product boundary, accountable owner and jurisdiction.' },
      { title: '2. Map the service responsibility', detail: 'Use BIAN as a reference to identify candidate service domains and the relationships between them.' },
      { title: '3. Design the API contract', detail: 'Specify resource semantics, lifecycle, authentication, consent, error handling, versioning and operational limits.' },
      { title: '4. Map the financial data', detail: 'Use ISO 20022 where the business interaction requires standardised financial messages; define market-practice constraints.' },
      { title: '5. Establish trust and cross-network controls', detail: 'Assess identity, consent, legal basis, data minimisation, participant eligibility, liability and dispute handling across jurisdictions.' },
      { title: '6. Prove interoperability', detail: 'Run contract, schema, security, negative-case, resilience and end-to-end conformance tests with representative participants.' },
    ],
  },
  fa: {
    title: 'کاوشگر استانداردها و تعامل‌پذیری بانکداری',
    description: 'بفهمید مدل قابلیت‌های بانکی، پیام‌های مالی، راهنمای API و شبکه‌های مالی باز برون‌مرزی چگونه به هم متصل می‌شوند، بدون آنکه نقش‌هایشان با هم اشتباه گرفته شود.',
    kicker: 'معماری مرجع / ۰۲',
    frameworkHeading: 'چهار چارچوب مکمل',
    frameworkIntro: 'هرکدام مسئله متفاوتی را حل می‌کنند. ارزش آن‌ها در اتصال درست هر لایه به تصمیم اجرایی مناسب است، نه در یکسان فرض کردن آن‌ها.',
    mapHeading: 'نقشه تطبیقی استانداردها',
    mapIntro: 'برای تشخیص اینکه در هر مسئله معماری باید به کدام مرجع رجوع کرد، از این نقشه استفاده کنید.',
    sequenceHeading: 'از نیاز کسب‌وکار تا خدمت تعامل‌پذیر',
    sequenceIntro: 'ترتیب درست اجرا، معناشناسی کسب‌وکار، قرارداد API، محتوای پیام و کنترل اعتماد برون‌مرزی را از هم جدا نگه می‌دارد.',
    caveatHeading: 'دامنه و محدودیت تفسیر',
    caveat: 'این صفحه یک نقشه آموزشی بر پایه منابع اولیه ذکرشده است. ارزیابی انطباق رسمی BIAN، گواهی ISO، نظر حقوقی یا نقشه اجرایی نیست. پیش از استفاده در پروژه عملیاتی، نسخه جاری، رویه بازار، قواعد شبکه و تعهدات هر حوزه قضایی را بررسی کنید.',
    sourcesHeading: 'منابع اولیه و نهادی',
    ownerLabel: 'متولی',
    roleLabel: 'نقش معماری',
    concernLabel: 'مسئله معماری',
    referenceLabel: 'مرجع مرتبط',
    scopeLabel: 'چه چیزی را پوشش می‌دهد',
    contributionLabel: 'کاربرد',
    boundaryLabel: 'چه چیزی را تعیین نمی‌کند',
    statusLabel: 'نسخه یا وضعیت',
    metricsLabel: 'اندازه مدل منتشرشده',
    rows: [
      { concern: 'قابلیت‌های کسب‌وکار و مرز خدمات', reference: 'BIAN 14.0', contribution: 'نام‌گذاری مسئولیت‌های کسب‌وکار و تفکیک بانک به حوزه‌های خدمت و قابلیت‌ها.', boundary: 'ریزخدمت، محصول فروشنده یا استقرار فیزیکی را تجویز نمی‌کند.' },
      { concern: 'ساختار و معناشناسی پیام مالی', reference: 'ISO 20022', contribution: 'تعریف پیام‌های کسب‌وکار ساخت‌یافته و اجزای داده مالی قابل استفاده مجدد.', boundary: 'معماری خدمات داخلی بانک یا امنیت API را تعریف نمی‌کند.' },
      { concern: 'طراحی API میان شبکه‌های پرداخت', reference: 'راهنمای API کمیته CPMI', contribution: 'بهبود هماهنگی، تجربه توسعه‌دهنده، استفاده از استاندارد داده و پیش‌اعتبارسنجی.', boundary: 'یک مشخصات API جهانی و اجباری تحمیل نمی‌کند.' },
      { concern: 'اتصال مالی باز برون‌مرزی', reference: 'پروژه Aperta', contribution: 'آزمایش لایه تعامل‌پذیری بی‌طرف میان شبکه‌های مالی باز داخلی کشورها.', boundary: 'جایگزین قواعد ملی رضایت، هویت، حریم خصوصی یا مجوزدهی نیست.' },
    ],
    steps: [
      { title: '۱. تعریف قابلیت کسب‌وکار', detail: 'از نتیجه مورد انتظار مشتری یا عملیات، مرز محصول، مالک پاسخ‌گو و حوزه قضایی شروع کنید.' },
      { title: '۲. نگاشت مسئولیت خدمت', detail: 'از BIAN به‌عنوان مرجع برای شناسایی حوزه‌های خدمت و ارتباط میان آن‌ها استفاده کنید.' },
      { title: '۳. طراحی قرارداد API', detail: 'معنای منابع، چرخه عمر، احراز هویت، رضایت، مدیریت خطا، نسخه‌بندی و محدودیت‌های عملیاتی را مشخص کنید.' },
      { title: '۴. نگاشت داده مالی', detail: 'هرجا تعامل کسب‌وکار به پیام مالی استاندارد نیاز دارد از ISO 20022 استفاده کنید و قواعد بازار را تعیین کنید.' },
      { title: '۵. ایجاد اعتماد و کنترل شبکه‌ای', detail: 'هویت، رضایت، مبنای قانونی، حداقل‌سازی داده، صلاحیت مشارکت‌کننده، مسئولیت و حل اختلاف را میان کشورها بسنجید.' },
      { title: '۶. اثبات تعامل‌پذیری', detail: 'آزمون قرارداد، ساختار داده، امنیت، حالت‌های منفی، تاب‌آوری و انطباق سرتاسری را با مشارکت‌کنندگان نمونه اجرا کنید.' },
    ],
  },
  ar: {
    title: 'مستكشف المعايير وقابلية التشغيل البيني المصرفي',
    description: 'افهم كيف تتكامل نماذج القدرات المصرفية والرسائل المالية وإرشادات واجهات API وشبكات التمويل المفتوح عبر الحدود دون الخلط بين أدوارها.',
    kicker: 'البنية المرجعية / ٠٢',
    frameworkHeading: 'أربعة أطر مرجعية متكاملة',
    frameworkIntro: 'تعالج هذه المبادرات مشكلات مختلفة. وتأتي قيمتها من ربط كل طبقة بقرار التنفيذ المناسب، لا من اعتبارها معايير متبادلة.',
    mapHeading: 'خريطة مواءمة المعايير',
    mapIntro: 'استخدم هذه الخريطة لتحديد المرجع المناسب لكل مسألة معمارية.',
    sequenceHeading: 'من حاجة الأعمال إلى خدمة قابلة للتشغيل البيني',
    sequenceIntro: 'يحافظ تسلسل التنفيذ المنضبط على التمييز بين دلالات الأعمال وعقود API ومحتوى الرسائل وضوابط الثقة عبر الحدود.',
    caveatHeading: 'النطاق والحدود',
    caveat: 'هذه خريطة تعليمية تستند إلى المصادر الأولية المذكورة. وليست تقييماً رسمياً لمطابقة BIAN أو شهادة ISO أو رأياً قانونياً أو مخطط تنفيذ. تحقق من الإصدارات الحالية وممارسات السوق وقواعد الأنظمة والالتزامات القضائية قبل استخدامها في مشروع تشغيلي.',
    sourcesHeading: 'المصادر المؤسسية الأولية',
    ownerLabel: 'الجهة المسؤولة',
    roleLabel: 'الدور المعماري',
    concernLabel: 'المسألة المعمارية',
    referenceLabel: 'المرجع المناسب',
    scopeLabel: 'النطاق',
    contributionLabel: 'الفائدة',
    boundaryLabel: 'ما لا يحدده',
    statusLabel: 'الإصدار / الحالة',
    metricsLabel: 'حجم النموذج المنشور',
    rows: [
      { concern: 'قدرات الأعمال وحدود الخدمات', reference: 'BIAN 14.0', contribution: 'تسمية مسؤوليات الأعمال وتقسيم البنك إلى مجالات خدمة وقدرات.', boundary: 'لا يفرض الخدمات المصغرة أو منتجات الموردين أو النشر المادي.' },
      { concern: 'بنية الرسائل المالية ودلالاتها', reference: 'ISO 20022', contribution: 'تعريف رسائل أعمال منظمة ومكونات بيانات مالية قابلة لإعادة الاستخدام.', boundary: 'لا يحدد بنية الخدمات الداخلية للمصرف أو أمن API.' },
      { concern: 'تصميم API بين أنظمة الدفع', reference: 'أدوات CPMI لواجهات API', contribution: 'تحسين التنسيق وتجربة المطورين واستخدام معايير البيانات والتحقق المسبق.', boundary: 'لا يفرض مواصفة API عالمية واحدة.' },
      { concern: 'اتصال التمويل المفتوح عبر الحدود', reference: 'مشروع Aperta', contribution: 'اختبار طبقة تشغيل بيني محايدة بين شبكات التمويل المفتوح المحلية.', boundary: 'لا يحل محل قواعد الموافقة والهوية والخصوصية والترخيص الوطنية.' },
    ],
    steps: [
      { title: '١. تحديد قدرة الأعمال', detail: 'ابدأ بنتيجة العميل أو التشغيل وحدود المنتج والمالك المسؤول والاختصاص القضائي.' },
      { title: '٢. مواءمة مسؤولية الخدمة', detail: 'استخدم BIAN مرجعاً لتحديد مجالات الخدمة المحتملة والعلاقات بينها.' },
      { title: '٣. تصميم عقد API', detail: 'حدد دلالات الموارد ودورة الحياة والمصادقة والموافقة ومعالجة الأخطاء والإصدارات والحدود التشغيلية.' },
      { title: '٤. مواءمة البيانات المالية', detail: 'استخدم ISO 20022 عندما يتطلب التفاعل رسائل مالية موحدة وحدد قواعد السوق.' },
      { title: '٥. إنشاء الثقة وضوابط الشبكات', detail: 'قيّم الهوية والموافقة والأساس القانوني وتقليل البيانات وأهلية المشاركين والمسؤولية وتسوية النزاعات.' },
      { title: '٦. إثبات التشغيل البيني', detail: 'نفّذ اختبارات العقود والمخططات والأمن والحالات السلبية والمرونة والمطابقة الشاملة.' },
    ],
  },
  'zh-cn': {
    title: '银行标准与互操作性探索器',
    description: '了解银行能力模型、金融报文、API 指引和跨境开放金融网络如何衔接，并明确区分各自职责。',
    kicker: '参考架构 / 02',
    frameworkHeading: '四个互补的参考体系',
    frameworkIntro: '这些倡议解决不同问题。它们的价值在于把正确的层次连接到正确的实施决策，而不是将它们视为可互换的标准。',
    mapHeading: '标准交叉映射',
    mapIntro: '使用此映射确定特定架构问题应参考哪一项体系。',
    sequenceHeading: '从业务需求到互操作服务',
    sequenceIntro: '规范的实施顺序可区分业务语义、API 合约、报文载荷和跨境信任控制。',
    caveatHeading: '解释范围与限制',
    caveat: '本页是基于所列一手资料制作的教育性映射，不构成正式 BIAN 一致性评估、ISO 认证、法律意见或实施蓝图。用于实际项目之前，应核实当前版本、市场惯例、网络规则和司法辖区义务。',
    sourcesHeading: '机构一手资料',
    ownerLabel: '维护机构',
    roleLabel: '架构角色',
    concernLabel: '架构问题',
    referenceLabel: '相关参考',
    scopeLabel: '覆盖范围',
    contributionLabel: '用途',
    boundaryLabel: '不负责定义',
    statusLabel: '版本 / 状态',
    metricsLabel: '已发布模型规模',
    rows: [
      { concern: '业务能力与服务边界', reference: 'BIAN 14.0', contribution: '统一业务职责命名，并将银行拆分为服务域和能力。', boundary: '不规定微服务、供应商产品或物理部署。' },
      { concern: '金融报文结构与语义', reference: 'ISO 20022', contribution: '定义结构化业务报文和可复用金融数据组件。', boundary: '不定义银行内部服务架构或 API 安全。' },
      { concern: '支付生态系统间的 API 设计', reference: 'CPMI API 工具包', contribution: '改善协调、开发者体验、数据标准使用和预验证。', boundary: '不强制采用单一全球 API 规范。' },
      { concern: '跨境开放金融连接', reference: 'Aperta 项目', contribution: '探索连接各国内开放金融网络的中立互操作层。', boundary: '不取代国家层面的同意、身份、隐私或许可规则。' },
    ],
    steps: [
      { title: '1. 定义业务能力', detail: '从客户或运营结果、产品边界、责任主体和司法辖区开始。' },
      { title: '2. 映射服务职责', detail: '使用 BIAN 作为参考，识别候选服务域及其关系。' },
      { title: '3. 设计 API 合约', detail: '明确资源语义、生命周期、身份验证、授权、错误处理、版本和运营限制。' },
      { title: '4. 映射金融数据', detail: '在业务交互需要标准金融报文时采用 ISO 20022，并定义市场惯例约束。' },
      { title: '5. 建立信任与跨网络控制', detail: '评估身份、同意、法律依据、数据最小化、参与者资格、责任和跨境争议处理。' },
      { title: '6. 验证互操作性', detail: '与代表性参与方开展合约、模式、安全、负面场景、韧性和端到端一致性测试。' },
    ],
  },
  es: {
    title: 'Explorador de estándares e interoperabilidad bancaria',
    description: 'Comprenda cómo se conectan los modelos de capacidades bancarias, los mensajes financieros, las guías de API y las redes de finanzas abiertas transfronterizas sin confundir sus funciones.',
    kicker: 'ARQUITECTURA DE REFERENCIA / 02',
    frameworkHeading: 'Cuatro marcos complementarios',
    frameworkIntro: 'Estas iniciativas resuelven problemas distintos. Su valor consiste en conectar cada capa con la decisión de implementación adecuada, no en tratarlas como estándares intercambiables.',
    mapHeading: 'Mapa de correspondencia de estándares',
    mapIntro: 'Utilice este mapa para identificar la referencia pertinente para cada cuestión arquitectónica.',
    sequenceHeading: 'De la necesidad empresarial al servicio interoperable',
    sequenceIntro: 'Una secuencia disciplinada mantiene separadas la semántica empresarial, los contratos API, los mensajes y los controles de confianza transfronterizos.',
    caveatHeading: 'Alcance y límites',
    caveat: 'Este es un mapa educativo basado en las fuentes primarias citadas. No es una evaluación formal de conformidad BIAN, una certificación ISO, una opinión jurídica ni un plano de implementación. Verifique las versiones vigentes, prácticas de mercado, reglas de los sistemas y obligaciones jurisdiccionales antes de utilizarlo en un programa operativo.',
    sourcesHeading: 'Fuentes institucionales primarias',
    ownerLabel: 'Entidad responsable',
    roleLabel: 'Función arquitectónica',
    concernLabel: 'Cuestión arquitectónica',
    referenceLabel: 'Referencia pertinente',
    scopeLabel: 'Alcance',
    contributionLabel: 'Utilidad',
    boundaryLabel: 'Lo que no define',
    statusLabel: 'Versión / estado',
    metricsLabel: 'Tamaño del modelo publicado',
    rows: [
      { concern: 'Capacidades empresariales y límites de servicio', reference: 'BIAN 14.0', contribution: 'Nombrar responsabilidades y descomponer el banco en dominios de servicio y capacidades.', boundary: 'No prescribe microservicios, productos de proveedores ni despliegue físico.' },
      { concern: 'Estructura y semántica de mensajes financieros', reference: 'ISO 20022', contribution: 'Definir mensajes estructurados y componentes de datos financieros reutilizables.', boundary: 'No define la arquitectura interna de servicios ni la seguridad de API.' },
      { concern: 'Diseño de API entre ecosistemas de pago', reference: 'Herramientas API de CPMI', contribution: 'Mejorar la armonización, la experiencia del desarrollador, los estándares de datos y la prevalidación.', boundary: 'No impone una única especificación API mundial.' },
      { concern: 'Conectividad transfronteriza de finanzas abiertas', reference: 'Proyecto Aperta', contribution: 'Explorar una capa neutral de interoperabilidad entre redes nacionales de finanzas abiertas.', boundary: 'No sustituye las normas nacionales de consentimiento, identidad, privacidad o licencias.' },
    ],
    steps: [
      { title: '1. Definir la capacidad empresarial', detail: 'Comience por el resultado para el cliente u operación, el límite del producto, el responsable y la jurisdicción.' },
      { title: '2. Asignar la responsabilidad del servicio', detail: 'Utilice BIAN como referencia para identificar dominios de servicio candidatos y sus relaciones.' },
      { title: '3. Diseñar el contrato API', detail: 'Especifique semántica de recursos, ciclo de vida, autenticación, consentimiento, errores, versiones y límites operativos.' },
      { title: '4. Mapear los datos financieros', detail: 'Utilice ISO 20022 cuando la interacción requiera mensajes financieros normalizados y defina las prácticas de mercado.' },
      { title: '5. Establecer confianza y controles entre redes', detail: 'Evalúe identidad, consentimiento, base jurídica, minimización de datos, elegibilidad, responsabilidad y resolución de disputas.' },
      { title: '6. Probar la interoperabilidad', detail: 'Ejecute pruebas de contratos, esquemas, seguridad, casos negativos, resiliencia y conformidad integral.' },
    ],
  },
  hi: {
    title: 'बैंकिंग मानक और इंटरऑपरेबिलिटी एक्सप्लोरर',
    description: 'समझें कि बैंकिंग क्षमता मॉडल, वित्तीय संदेश, API मार्गदर्शन और सीमा-पार ओपन-फाइनेंस नेटवर्क कैसे जुड़ते हैं और उनकी भूमिकाएँ एक-दूसरे से अलग कैसे हैं।',
    kicker: 'संदर्भ वास्तुकला / 02',
    frameworkHeading: 'चार पूरक संदर्भ प्रणालियाँ',
    frameworkIntro: 'ये पहल अलग-अलग समस्याओं का समाधान करती हैं। इनका महत्व सही स्तर को सही कार्यान्वयन निर्णय से जोड़ने में है, न कि इन्हें परस्पर बदलने योग्य मानकों के रूप में देखने में।',
    mapHeading: 'मानक क्रॉसवॉक',
    mapIntro: 'किसी वास्तु संबंधी प्रश्न के लिए उपयुक्त संदर्भ पहचानने हेतु इस मानचित्र का उपयोग करें।',
    sequenceHeading: 'व्यावसायिक आवश्यकता से इंटरऑपरेबल सेवा तक',
    sequenceIntro: 'अनुशासित क्रम व्यावसायिक अर्थ, API अनुबंध, संदेश सामग्री और सीमा-पार विश्वास नियंत्रण को अलग रखता है।',
    caveatHeading: 'व्याख्या का दायरा और सीमाएँ',
    caveat: 'यह उद्धृत प्राथमिक स्रोतों पर आधारित शैक्षिक क्रॉसवॉक है। यह औपचारिक BIAN अनुरूपता मूल्यांकन, ISO प्रमाणन, कानूनी राय या कार्यान्वयन खाका नहीं है। किसी वास्तविक कार्यक्रम में उपयोग से पहले वर्तमान संस्करण, बाजार प्रथाएँ, नेटवर्क नियम और क्षेत्राधिकार संबंधी दायित्व जाँचें।',
    sourcesHeading: 'प्राथमिक संस्थागत स्रोत',
    ownerLabel: 'रखरखावकर्ता',
    roleLabel: 'वास्तु भूमिका',
    concernLabel: 'वास्तु संबंधी प्रश्न',
    referenceLabel: 'प्रासंगिक संदर्भ',
    scopeLabel: 'दायरा',
    contributionLabel: 'उपयोगिता',
    boundaryLabel: 'क्या परिभाषित नहीं करता',
    statusLabel: 'संस्करण / स्थिति',
    metricsLabel: 'प्रकाशित मॉडल का आकार',
    rows: [
      { concern: 'व्यावसायिक क्षमता और सेवा सीमाएँ', reference: 'BIAN 14.0', contribution: 'व्यावसायिक जिम्मेदारियों को नाम देना और बैंक को सेवा डोमेन तथा क्षमताओं में बाँटना।', boundary: 'माइक्रोसर्विस, विक्रेता उत्पाद या भौतिक तैनाती निर्धारित नहीं करता।' },
      { concern: 'वित्तीय संदेश संरचना और अर्थ', reference: 'ISO 20022', contribution: 'संरचित व्यावसायिक संदेश और पुन: उपयोग योग्य वित्तीय डेटा घटक परिभाषित करना।', boundary: 'आंतरिक सेवा वास्तुकला या API सुरक्षा परिभाषित नहीं करता।' },
      { concern: 'भुगतान पारिस्थितिकी तंत्रों में API डिजाइन', reference: 'CPMI API टूलकिट', contribution: 'समन्वय, डेवलपर अनुभव, डेटा मानकों और पूर्व-सत्यापन में सुधार।', boundary: 'एक वैश्विक API विनिर्देश अनिवार्य नहीं करता।' },
      { concern: 'सीमा-पार ओपन-फाइनेंस कनेक्टिविटी', reference: 'Project Aperta', contribution: 'घरेलू ओपन-फाइनेंस नेटवर्क के बीच तटस्थ इंटरऑपरेबिलिटी परत का परीक्षण।', boundary: 'राष्ट्रीय सहमति, पहचान, गोपनीयता या लाइसेंस नियमों का स्थान नहीं लेता।' },
    ],
    steps: [
      { title: '1. व्यावसायिक क्षमता परिभाषित करें', detail: 'ग्राहक या परिचालन परिणाम, उत्पाद सीमा, जवाबदेह स्वामी और क्षेत्राधिकार से शुरू करें।' },
      { title: '2. सेवा जिम्मेदारी मैप करें', detail: 'संभावित सेवा डोमेन और उनके संबंध पहचानने के लिए BIAN को संदर्भ के रूप में उपयोग करें।' },
      { title: '3. API अनुबंध डिजाइन करें', detail: 'संसाधन अर्थ, जीवनचक्र, प्रमाणीकरण, सहमति, त्रुटि प्रबंधन, संस्करण और परिचालन सीमाएँ निर्दिष्ट करें।' },
      { title: '4. वित्तीय डेटा मैप करें', detail: 'जहाँ मानकीकृत वित्तीय संदेश आवश्यक हों वहाँ ISO 20022 का उपयोग करें और बाजार प्रथाएँ निर्धारित करें।' },
      { title: '5. विश्वास और नेटवर्क नियंत्रण स्थापित करें', detail: 'पहचान, सहमति, कानूनी आधार, डेटा न्यूनतमकरण, पात्रता, दायित्व और विवाद समाधान का आकलन करें।' },
      { title: '6. इंटरऑपरेबिलिटी सिद्ध करें', detail: 'प्रतिनिधि प्रतिभागियों के साथ अनुबंध, स्कीमा, सुरक्षा, नकारात्मक स्थितियों, लचीलेपन और एंड-टू-एंड परीक्षण करें।' },
    ],
  },
  fr: {
    title: 'Explorateur des normes et de l’interopérabilité bancaires',
    description: 'Comprenez comment les modèles de capacités bancaires, les messages financiers, les guides API et les réseaux de finance ouverte transfrontaliers s’articulent sans confondre leurs rôles.',
    kicker: 'ARCHITECTURE DE RÉFÉRENCE / 02',
    frameworkHeading: 'Quatre référentiels complémentaires',
    frameworkIntro: 'Ces initiatives répondent à des problèmes différents. Leur valeur réside dans le lien entre chaque couche et la bonne décision de mise en œuvre, et non dans leur assimilation à des normes interchangeables.',
    mapHeading: 'Matrice de correspondance des normes',
    mapIntro: 'Utilisez cette matrice pour identifier la référence pertinente pour chaque question d’architecture.',
    sequenceHeading: 'Du besoin métier au service interopérable',
    sequenceIntro: 'Une séquence rigoureuse distingue la sémantique métier, les contrats API, les messages et les contrôles de confiance transfrontaliers.',
    caveatHeading: 'Portée et limites',
    caveat: 'Cette matrice pédagogique s’appuie sur les sources primaires citées. Elle ne constitue ni une évaluation formelle de conformité BIAN, ni une certification ISO, ni un avis juridique, ni un plan de mise en œuvre. Vérifiez les versions actuelles, les pratiques de marché, les règles des systèmes et les obligations juridictionnelles avant tout usage opérationnel.',
    sourcesHeading: 'Sources institutionnelles primaires',
    ownerLabel: 'Organisme responsable',
    roleLabel: 'Rôle architectural',
    concernLabel: 'Question d’architecture',
    referenceLabel: 'Référence pertinente',
    scopeLabel: 'Périmètre',
    contributionLabel: 'Apport',
    boundaryLabel: 'Ce qui n’est pas défini',
    statusLabel: 'Version / statut',
    metricsLabel: 'Taille du modèle publié',
    rows: [
      { concern: 'Capacités métier et frontières de services', reference: 'BIAN 14.0', contribution: 'Nommer les responsabilités métier et décomposer la banque en domaines de service et capacités.', boundary: 'Ne prescrit ni microservices, ni produits fournisseurs, ni déploiement physique.' },
      { concern: 'Structure et sémantique des messages financiers', reference: 'ISO 20022', contribution: 'Définir des messages métier structurés et des composants de données financières réutilisables.', boundary: 'Ne définit ni l’architecture interne des services ni la sécurité des API.' },
      { concern: 'Conception des API entre écosystèmes de paiement', reference: 'Boîte à outils API du CPMI', contribution: 'Améliorer l’harmonisation, l’expérience développeur, l’usage des normes de données et la prévalidation.', boundary: 'N’impose pas une spécification API mondiale unique.' },
      { concern: 'Connectivité transfrontalière de la finance ouverte', reference: 'Projet Aperta', contribution: 'Explorer une couche neutre d’interopérabilité entre réseaux nationaux de finance ouverte.', boundary: 'Ne remplace pas les règles nationales de consentement, d’identité, de confidentialité ou d’agrément.' },
    ],
    steps: [
      { title: '1. Définir la capacité métier', detail: 'Commencez par le résultat client ou opérationnel, le périmètre du produit, le responsable et la juridiction.' },
      { title: '2. Cartographier la responsabilité de service', detail: 'Utilisez BIAN comme référence pour identifier les domaines de service candidats et leurs relations.' },
      { title: '3. Concevoir le contrat API', detail: 'Précisez la sémantique des ressources, le cycle de vie, l’authentification, le consentement, les erreurs, les versions et les limites opérationnelles.' },
      { title: '4. Mapper les données financières', detail: 'Utilisez ISO 20022 lorsque l’interaction exige des messages financiers normalisés et définissez les pratiques de marché.' },
      { title: '5. Établir la confiance et les contrôles inter-réseaux', detail: 'Évaluez identité, consentement, base juridique, minimisation des données, admissibilité, responsabilité et résolution des litiges.' },
      { title: '6. Démontrer l’interopérabilité', detail: 'Exécutez des tests de contrats, schémas, sécurité, cas négatifs, résilience et conformité de bout en bout.' },
    ],
  },
} satisfies Record<LocaleCode, StandardsExplorerCopy>;

export function getStandardsExplorerCopy(locale: string): StandardsExplorerCopy {
  return copy[locale as LocaleCode] ?? copy.en;
}
