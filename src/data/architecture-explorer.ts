import type { LocaleCode } from './locales';

export interface ArchitectureLayer {
  id: string;
  title: string;
  role: string;
  description: string;
}

export interface ArchitectureExplorerCopy {
  title: string;
  description: string;
  kicker: string;
  diagramTitle: string;
  diagramIntro: string;
  flowLabel: string;
  supportingLabel: string;
  noteTitle: string;
  note: string;
  sourcesTitle: string;
  sources: Array<{ label: string; url: string; scope: string }>;
  layers: ArchitectureLayer[];
}

const copy = {
  en: {
    title: 'Banking Architecture Explorer',
    description: 'Explore how customer channels, integration services, core ledgers, payment networks, controls and data platforms work together in a modern bank.',
    kicker: 'REFERENCE ARCHITECTURE / 01',
    diagramTitle: 'Core banking system — logical view',
    diagramIntro: 'Follow a typical customer transaction from the access channel through integration and the core platform to an external payment rail. The supporting control and data layers operate across the flow.',
    flowLabel: 'Primary transaction path',
    supportingLabel: 'Cross-cutting capabilities',
    noteTitle: 'How to read this model',
    note: 'This is an illustrative logical reference model, not a deployment blueprint or a description of any specific bank or vendor. Real institutions combine, split and distribute these responsibilities according to their products, legal entities, risk appetite and technology estate. A posting to the core ledger is not the same event as clearing or settlement on an external payment system.',
    sourcesTitle: 'Standards and institutional references',
    sources: [
      { label: 'CPMI — Harmonised ISO 20022 data requirements for enhancing cross-border payments (2026 updated report)', url: 'https://www.bis.org/publications/harmonised-iso-20022-data-requirements-enhancing-cross-border-payments-updated-report', scope: 'Payment-message data and cross-border interoperability context.' },
      { label: 'Basel Committee — Principles for operational resilience', url: 'https://www.bis.org/publications/202103-guidelines-principles-operational-resilience', scope: 'Operational resilience, critical operations and dependency management.' },
      { label: 'SWIFT — ISO 20022', url: 'https://www.swift.com/standards/iso-20022', scope: 'Financial messaging standards and migration context.' }
    ],
    layers: [
      { id: 'channels', title: 'Customer channels', role: 'Initiate and receive', description: 'Branches, web and mobile applications, contact centres, relationship managers and business portals capture customer instructions and return status, balances and confirmations.' },
      { id: 'integration', title: 'Integration and API layer', role: 'Authenticate and orchestrate', description: 'Identity checks, API gateways, service orchestration, validation, routing, throttling and event interfaces connect channels to internal banking services and approved external providers.' },
      { id: 'core', title: 'Core banking platform', role: 'Maintain the bank record', description: 'Customer and account records, product rules, transaction processing, limits, fees, interest accruals and the general-ledger posting capability maintain the bank’s authoritative books.' },
      { id: 'payments', title: 'Payment and external networks', role: 'Exchange and settle', description: 'Card processors, domestic payment systems, instant-payment schemes, correspondent banks and SWIFT messaging support payment instruction exchange, clearing and settlement processes.' },
      { id: 'controls', title: 'Risk and control plane', role: 'Constrain and evidence', description: 'Access control, segregation of duties, fraud monitoring, AML screening, sanctions controls, transaction limits, operational monitoring and audit trails apply across the transaction lifecycle.' },
      { id: 'data', title: 'Data and reporting', role: 'Observe and explain', description: 'Operational data stores, event streams, analytical platforms, reconciliation, management information and regulatory reporting turn controlled records into usable evidence and insight.' }
    ]
  },
  fa: {
    title: 'کاوشگر معماری بانکداری',
    description: 'ببینید کانال‌های مشتری، خدمات یکپارچه‌سازی، دفترکل مرکزی، شبکه‌های پرداخت، کنترل‌ها و زیرساخت داده چگونه در یک بانک مدرن با هم کار می‌کنند.',
    kicker: 'معماری مرجع / ۰۱',
    diagramTitle: 'سامانه بانکداری متمرکز، نمای منطقی',
    diagramIntro: 'مسیر یک تراکنش معمول را از کانال دسترسی مشتری تا لایه یکپارچه‌سازی و سامانه مرکزی و سپس شبکه پرداخت بیرونی دنبال کنید. لایه‌های کنترل و داده در سراسر این مسیر فعالیت می‌کنند.',
    flowLabel: 'مسیر اصلی تراکنش',
    supportingLabel: 'قابلیت‌های فراگیر',
    noteTitle: 'روش خواندن این مدل',
    note: 'این نمودار یک مدل منطقی و آموزشی است، نه نقشه استقرار یا توصیف معماری یک بانک یا فروشنده مشخص. هر مؤسسه با توجه به محصولات، شخصیت‌های حقوقی، ریسک‌پذیری و زیرساخت فناوری خود این مسئولیت‌ها را ترکیب یا تفکیک می‌کند. ثبت سند در دفترکل بانک با پایاپای یا تسویه در یک سامانه پرداخت بیرونی یک رویداد واحد نیست.',
    sourcesTitle: 'استانداردها و منابع نهادی',
    sources: [
      { label: 'کمیته پرداخت و زیرساخت بازار CPMI، گزارش به‌روزشده ۲۰۲۶ درباره الزامات داده ISO 20022 برای پرداخت‌های برون‌مرزی', url: 'https://www.bis.org/publications/harmonised-iso-20022-data-requirements-enhancing-cross-border-payments-updated-report', scope: 'زمینه داده پیام‌های پرداخت و تعامل‌پذیری برون‌مرزی.' },
      { label: 'کمیته بال، اصول تاب‌آوری عملیاتی', url: 'https://www.bis.org/publications/202103-guidelines-principles-operational-resilience', scope: 'تاب‌آوری عملیاتی، عملیات حیاتی و مدیریت وابستگی‌ها.' },
      { label: 'سوئیفت، استاندارد ISO 20022', url: 'https://www.swift.com/standards/iso-20022', scope: 'استانداردهای پیام‌رسانی مالی و زمینه مهاجرت.' }
    ],
    layers: [
      { id: 'channels', title: 'کانال‌های مشتری', role: 'ثبت و دریافت درخواست', description: 'شعب، وب‌سایت و برنامه‌های موبایل، مرکز تماس، مدیران ارتباط و درگاه‌های کسب‌وکار دستور مشتری را دریافت می‌کنند و وضعیت، مانده و تأییدیه را بازمی‌گردانند.' },
      { id: 'integration', title: 'لایه یکپارچه‌سازی و API', role: 'احراز هویت و هماهنگی', description: 'کنترل هویت، درگاه API، هماهنگی خدمات، اعتبارسنجی، مسیریابی، محدودسازی نرخ و رابط رویدادها، کانال‌ها را به خدمات داخلی بانک و ارائه‌دهندگان بیرونی مجاز متصل می‌کنند.' },
      { id: 'core', title: 'سامانه بانکداری متمرکز', role: 'نگهداری سوابق بانک', description: 'سوابق مشتری و حساب، قواعد محصول، پردازش تراکنش، حدود مجاز، کارمزد، محاسبه سود و امکان ثبت در دفترکل عمومی، دفاتر معتبر بانک را نگهداری می‌کنند.' },
      { id: 'payments', title: 'شبکه‌های پرداخت و بیرونی', role: 'مبادله و تسویه', description: 'پردازشگرهای کارت، سامانه‌های پرداخت داخلی، شبکه‌های پرداخت آنی، بانک‌های کارگزار و پیام‌رسانی سوئیفت از تبادل دستور پرداخت، پایاپای و تسویه پشتیبانی می‌کنند.' },
      { id: 'controls', title: 'لایه ریسک و کنترل', role: 'اعمال محدودیت و ثبت شواهد', description: 'کنترل دسترسی، تفکیک وظایف، پایش تقلب، غربالگری مبارزه با پول‌شویی، کنترل تحریم، سقف تراکنش، پایش عملیات و ردپای حسابرسی در کل چرخه تراکنش اعمال می‌شوند.' },
      { id: 'data', title: 'داده و گزارش‌دهی', role: 'پایش و تبیین', description: 'مخازن داده عملیاتی، جریان رویداد، بسترهای تحلیلی، تطبیق، گزارش مدیریتی و گزارش‌دهی نظارتی، سوابق کنترل‌شده را به شواهد و بینش قابل استفاده تبدیل می‌کنند.' }
    ]
  },
  ar: {
    title: 'مستكشف البنية المصرفية',
    description: 'تعرّف على كيفية عمل قنوات العملاء والتكامل والسجلات الأساسية وشبكات الدفع والضوابط ومنصات البيانات معاً في مصرف حديث.',
    kicker: 'البنية المرجعية / ٠١',
    diagramTitle: 'النظام المصرفي الأساسي، عرض منطقي',
    diagramIntro: 'اتبع معاملة نموذجية من قناة العميل عبر التكامل والمنصة الأساسية إلى شبكة دفع خارجية. تعمل طبقتا الضوابط والبيانات عبر المسار بأكمله.',
    flowLabel: 'مسار المعاملة الرئيسي',
    supportingLabel: 'قدرات مشتركة عبر الطبقات',
    noteTitle: 'كيفية قراءة النموذج',
    note: 'هذا نموذج منطقي توضيحي، وليس مخطط نشر أو وصفاً لمصرف أو مورّد بعينه. تجمع المؤسسات هذه المسؤوليات أو تفصلها وفق منتجاتها وكياناتها القانونية وشهية المخاطر والبنية التقنية لديها. إن قيد المعاملة في دفتر الأستاذ الأساسي ليس هو الحدث نفسه الذي يمثله المقاصة أو التسوية في نظام دفع خارجي.',
    sourcesTitle: 'المعايير والمراجع المؤسسية',
    sources: [
      { label: 'CPMI — التقرير المحدّث لعام 2026 لمتطلبات بيانات ISO 20022 للمدفوعات عبر الحدود', url: 'https://www.bis.org/publications/harmonised-iso-20022-data-requirements-enhancing-cross-border-payments-updated-report', scope: 'بيانات رسائل الدفع وسياق التشغيل البيني عبر الحدود.' },
      { label: 'لجنة بازل — مبادئ المرونة التشغيلية', url: 'https://www.bis.org/publications/202103-guidelines-principles-operational-resilience', scope: 'المرونة التشغيلية والعمليات الحرجة وإدارة الاعتماديات.' },
      { label: 'SWIFT — معيار ISO 20022', url: 'https://www.swift.com/standards/iso-20022', scope: 'معايير الرسائل المالية وسياق الانتقال.' }
    ],
    layers: [
      { id: 'channels', title: 'قنوات العملاء', role: 'بدء الطلب واستلامه', description: 'تستقبل الفروع والويب وتطبيقات الهاتف ومراكز الاتصال ومديرو العلاقات وبوابات الأعمال تعليمات العملاء وتعرض الحالة والأرصدة والتأكيدات.' },
      { id: 'integration', title: 'طبقة التكامل وواجهات API', role: 'المصادقة والتنسيق', description: 'تربط ضوابط الهوية وبوابات API وتنسيق الخدمات والتحقق والتوجيه وتحديد المعدل وواجهات الأحداث القنوات بالخدمات المصرفية الداخلية والمزودين الخارجيين المعتمدين.' },
      { id: 'core', title: 'المنصة المصرفية الأساسية', role: 'حفظ سجلات المصرف', description: 'تحافظ سجلات العملاء والحسابات وقواعد المنتجات ومعالجة المعاملات والحدود والرسوم واحتساب الفائدة وقدرات القيد في دفتر الأستاذ العام على الدفاتر المعتمدة للمصرف.' },
      { id: 'payments', title: 'شبكات الدفع والأنظمة الخارجية', role: 'التبادل والتسوية', description: 'تدعم معالجات البطاقات وأنظمة الدفع المحلية وشبكات الدفع الفوري والمصارف المراسلة ورسائل SWIFT تبادل تعليمات الدفع والمقاصة والتسوية.' },
      { id: 'controls', title: 'طبقة المخاطر والضوابط', role: 'التحكم وتوثيق الأدلة', description: 'تُطبّق ضوابط الوصول وفصل المهام ومراقبة الاحتيال وفحص مكافحة غسل الأموال والعقوبات وحدود المعاملات ومراقبة التشغيل ومسارات التدقيق عبر دورة المعاملة.' },
      { id: 'data', title: 'البيانات والتقارير', role: 'المراقبة والتفسير', description: 'تحوّل مخازن البيانات التشغيلية وتدفقات الأحداث والمنصات التحليلية والتسويات والمعلومات الإدارية والتقارير الرقابية السجلات المنضبطة إلى أدلة ورؤى قابلة للاستخدام.' }
    ]
  },
  'zh-cn': {
    title: '银行架构探索器',
    description: '了解客户渠道、集成服务、核心账簿、支付网络、控制机制和数据平台如何在现代银行中协同工作。',
    kicker: '参考架构 / 01',
    diagramTitle: '核心银行系统 — 逻辑视图',
    diagramIntro: '跟踪一笔典型客户交易如何从接入渠道经过集成层和核心平台到达外部支付网络。控制层和数据层贯穿整个流程。',
    flowLabel: '主要交易路径',
    supportingLabel: '跨层能力',
    noteTitle: '如何阅读此模型',
    note: '这是一个说明性的逻辑参考模型，并非部署蓝图，也不代表任何特定银行或供应商。各机构会根据产品、法律实体、风险偏好和技术环境组合或拆分这些职责。核心账簿中的记账与外部支付系统中的清算或结算并不是同一事件。',
    sourcesTitle: '标准与机构参考资料',
    sources: [
      { label: 'CPMI — 改善跨境支付的 ISO 20022 数据要求（2026 年更新报告）', url: 'https://www.bis.org/publications/harmonised-iso-20022-data-requirements-enhancing-cross-border-payments-updated-report', scope: '支付报文数据和跨境互操作背景。' },
      { label: '巴塞尔委员会 — 操作韧性原则', url: 'https://www.bis.org/publications/202103-guidelines-principles-operational-resilience', scope: '操作韧性、关键运营和依赖关系管理。' },
      { label: 'SWIFT — ISO 20022', url: 'https://www.swift.com/standards/iso-20022', scope: '金融报文标准及迁移背景。' }
    ],
    layers: [
      { id: 'channels', title: '客户渠道', role: '发起并接收请求', description: '分支机构、网站和移动应用、联络中心、客户经理及企业门户接收客户指令，并返回状态、余额和确认信息。' },
      { id: 'integration', title: '集成与 API 层', role: '认证与编排', description: '身份控制、API 网关、服务编排、校验、路由、限流和事件接口，将客户渠道连接到银行内部服务及获准的外部服务商。' },
      { id: 'core', title: '核心银行平台', role: '维护银行账簿', description: '客户与账户记录、产品规则、交易处理、限额、费用、利息计提及总账记账能力共同维护银行的权威账簿。' },
      { id: 'payments', title: '支付与外部网络', role: '交换与结算', description: '银行卡处理商、国内支付系统、即时支付网络、代理行和 SWIFT 报文支持支付指令交换、清算和结算流程。' },
      { id: 'controls', title: '风险与控制层', role: '约束并留存证据', description: '访问控制、职责分离、欺诈监测、反洗钱筛查、制裁控制、交易限额、运营监测和审计轨迹贯穿交易生命周期。' },
      { id: 'data', title: '数据与报告', role: '观察与解释', description: '运营数据存储、事件流、分析平台、对账、管理信息和监管报告，将受控记录转化为可用证据与洞察。' }
    ]
  },
  es: {
    title: 'Explorador de arquitectura bancaria',
    description: 'Explore cómo los canales de clientes, la integración, los libros centrales, las redes de pago, los controles y las plataformas de datos trabajan conjuntamente en un banco moderno.',
    kicker: 'ARQUITECTURA DE REFERENCIA / 01',
    diagramTitle: 'Sistema bancario central — vista lógica',
    diagramIntro: 'Siga una transacción típica desde el canal de acceso del cliente, a través de la integración y la plataforma central, hasta una red de pagos externa. Las capas de control y datos operan en todo el flujo.',
    flowLabel: 'Ruta principal de la transacción',
    supportingLabel: 'Capacidades transversales',
    noteTitle: 'Cómo leer este modelo',
    note: 'Este es un modelo lógico ilustrativo, no un plano de despliegue ni una descripción de un banco o proveedor específico. Las instituciones combinan o separan estas responsabilidades según sus productos, entidades jurídicas, apetito de riesgo y entorno tecnológico. Un asiento en el libro mayor central no es el mismo evento que la compensación o liquidación en un sistema de pagos externo.',
    sourcesTitle: 'Normas y referencias institucionales',
    sources: [
      { label: 'CPMI — Requisitos armonizados de datos ISO 20022 para pagos transfronterizos (informe actualizado de 2026)', url: 'https://www.bis.org/publications/harmonised-iso-20022-data-requirements-enhancing-cross-border-payments-updated-report', scope: 'Datos de mensajes de pago e interoperabilidad transfronteriza.' },
      { label: 'Comité de Basilea — Principios de resiliencia operativa', url: 'https://www.bis.org/publications/202103-guidelines-principles-operational-resilience', scope: 'Resiliencia operativa, operaciones críticas y gestión de dependencias.' },
      { label: 'SWIFT — ISO 20022', url: 'https://www.swift.com/standards/iso-20022', scope: 'Normas de mensajería financiera y contexto de migración.' }
    ],
    layers: [
      { id: 'channels', title: 'Canales de clientes', role: 'Iniciar y recibir', description: 'Sucursales, web y aplicaciones móviles, centros de contacto, gestores de relaciones y portales empresariales capturan instrucciones y devuelven estados, saldos y confirmaciones.' },
      { id: 'integration', title: 'Integración y capa API', role: 'Autenticar y orquestar', description: 'Los controles de identidad, pasarelas API, orquestación, validación, enrutamiento, limitación de tráfico e interfaces de eventos conectan los canales con servicios internos y proveedores externos autorizados.' },
      { id: 'core', title: 'Plataforma bancaria central', role: 'Mantener los registros del banco', description: 'Los registros de clientes y cuentas, reglas de productos, procesamiento de transacciones, límites, comisiones, devengo de intereses y capacidad de contabilización en el libro mayor mantienen los libros oficiales del banco.' },
      { id: 'payments', title: 'Pagos y redes externas', role: 'Intercambiar y liquidar', description: 'Procesadores de tarjetas, sistemas de pago nacionales, redes de pago inmediato, bancos corresponsales y mensajería SWIFT respaldan el intercambio de instrucciones, la compensación y la liquidación.' },
      { id: 'controls', title: 'Riesgo y controles', role: 'Limitar y aportar evidencia', description: 'El control de acceso, la segregación de funciones, la vigilancia del fraude, los controles AML y de sanciones, los límites transaccionales, la supervisión operativa y las pistas de auditoría se aplican durante todo el ciclo.' },
      { id: 'data', title: 'Datos e informes', role: 'Observar y explicar', description: 'Los almacenes operativos, flujos de eventos, plataformas analíticas, conciliación, información de gestión e informes regulatorios convierten registros controlados en evidencia e información útil.' }
    ]
  },
  hi: {
    title: 'बैंकिंग आर्किटेक्चर एक्सप्लोरर',
    description: 'जानें कि ग्राहक चैनल, एकीकरण सेवाएँ, मुख्य लेजर, भुगतान नेटवर्क, नियंत्रण और डेटा प्लेटफ़ॉर्म आधुनिक बैंक में कैसे मिलकर काम करते हैं।',
    kicker: 'संदर्भ आर्किटेक्चर / 01',
    diagramTitle: 'कोर बैंकिंग सिस्टम — तार्किक दृश्य',
    diagramIntro: 'ग्राहक चैनल से शुरू होकर एकीकरण और कोर प्लेटफ़ॉर्म के माध्यम से बाहरी भुगतान नेटवर्क तक जाने वाले सामान्य लेनदेन का अनुसरण करें। नियंत्रण और डेटा परतें पूरे प्रवाह में काम करती हैं।',
    flowLabel: 'मुख्य लेनदेन मार्ग',
    supportingLabel: 'सभी परतों में साझा क्षमताएँ',
    noteTitle: 'इस मॉडल को कैसे पढ़ें',
    note: 'यह एक उदाहरणात्मक तार्किक संदर्भ मॉडल है, तैनाती का खाका या किसी विशिष्ट बैंक अथवा विक्रेता का विवरण नहीं। संस्थाएँ अपने उत्पादों, कानूनी इकाइयों, जोखिम-रुचि और तकनीकी ढाँचे के अनुसार इन जिम्मेदारियों को जोड़ती या अलग करती हैं। कोर लेजर में प्रविष्टि बाहरी भुगतान प्रणाली में क्लियरिंग या सेटलमेंट जैसी घटना नहीं है।',
    sourcesTitle: 'मानक और संस्थागत संदर्भ',
    sources: [
      { label: 'CPMI — सीमा-पार भुगतान के लिए ISO 20022 डेटा आवश्यकताओं पर 2026 अद्यतन रिपोर्ट', url: 'https://www.bis.org/publications/harmonised-iso-20022-data-requirements-enhancing-cross-border-payments-updated-report', scope: 'भुगतान संदेश डेटा और सीमा-पार इंटरऑपरेबिलिटी का संदर्भ।' },
      { label: 'बेसल समिति — परिचालन लचीलेपन के सिद्धांत', url: 'https://www.bis.org/publications/202103-guidelines-principles-operational-resilience', scope: 'परिचालन लचीलापन, महत्वपूर्ण संचालन और निर्भरता प्रबंधन।' },
      { label: 'SWIFT — ISO 20022', url: 'https://www.swift.com/standards/iso-20022', scope: 'वित्तीय संदेश मानक और माइग्रेशन संदर्भ।' }
    ],
    layers: [
      { id: 'channels', title: 'ग्राहक चैनल', role: 'अनुरोध शुरू करना और प्राप्त करना', description: 'शाखाएँ, वेबसाइट और मोबाइल ऐप, संपर्क केंद्र, संबंध प्रबंधक और व्यावसायिक पोर्टल ग्राहक निर्देश लेते हैं और स्थिति, शेष तथा पुष्टि लौटाते हैं।' },
      { id: 'integration', title: 'एकीकरण और API परत', role: 'प्रमाणीकरण और समन्वय', description: 'पहचान नियंत्रण, API गेटवे, सेवा समन्वय, सत्यापन, रूटिंग, दर-सीमा और इवेंट इंटरफ़ेस चैनलों को आंतरिक बैंकिंग सेवाओं और स्वीकृत बाहरी प्रदाताओं से जोड़ते हैं।' },
      { id: 'core', title: 'कोर बैंकिंग प्लेटफ़ॉर्म', role: 'बैंक के अभिलेख बनाए रखना', description: 'ग्राहक और खाता रिकॉर्ड, उत्पाद नियम, लेनदेन प्रसंस्करण, सीमाएँ, शुल्क, ब्याज गणना और सामान्य लेजर पोस्टिंग बैंक की आधिकारिक पुस्तकों को बनाए रखते हैं।' },
      { id: 'payments', title: 'भुगतान और बाहरी नेटवर्क', role: 'आदान-प्रदान और निपटान', description: 'कार्ड प्रोसेसर, घरेलू भुगतान प्रणालियाँ, त्वरित भुगतान नेटवर्क, संवाददाता बैंक और SWIFT संदेश भुगतान निर्देशों के आदान-प्रदान, क्लियरिंग और सेटलमेंट में सहायता करते हैं।' },
      { id: 'controls', title: 'जोखिम और नियंत्रण परत', role: 'सीमा तय करना और प्रमाण रखना', description: 'पहुँच नियंत्रण, कर्तव्यों का पृथक्करण, धोखाधड़ी निगरानी, AML जाँच, प्रतिबंध नियंत्रण, लेनदेन सीमाएँ, परिचालन निगरानी और ऑडिट ट्रेल पूरे जीवनचक्र में लागू होते हैं।' },
      { id: 'data', title: 'डेटा और रिपोर्टिंग', role: 'अवलोकन और व्याख्या', description: 'परिचालन डेटा स्टोर, इवेंट स्ट्रीम, विश्लेषण प्लेटफ़ॉर्म, मिलान, प्रबंधन सूचना और नियामकीय रिपोर्ट नियंत्रित रिकॉर्ड को उपयोगी प्रमाण और अंतर्दृष्टि में बदलते हैं।' }
    ]
  },
  fr: {
    title: 'Explorateur d’architecture bancaire',
    description: 'Découvrez comment les canaux clients, les services d’intégration, les grands livres centraux, les réseaux de paiement, les contrôles et les plateformes de données fonctionnent ensemble dans une banque moderne.',
    kicker: 'ARCHITECTURE DE RÉFÉRENCE / 01',
    diagramTitle: 'Système bancaire central — vue logique',
    diagramIntro: 'Suivez une transaction type depuis le canal client, à travers l’intégration et la plateforme centrale, jusqu’à un réseau de paiement externe. Les couches de contrôle et de données interviennent sur l’ensemble du parcours.',
    flowLabel: 'Parcours principal de la transaction',
    supportingLabel: 'Capacités transversales',
    noteTitle: 'Comment lire ce modèle',
    note: 'Il s’agit d’un modèle logique illustratif, et non d’un plan de déploiement ou de la description d’une banque ou d’un fournisseur particulier. Les établissements regroupent ou séparent ces responsabilités selon leurs produits, entités juridiques, appétit pour le risque et systèmes technologiques. Une écriture dans le grand livre central n’est pas le même événement que la compensation ou le règlement dans un système de paiement externe.',
    sourcesTitle: 'Normes et références institutionnelles',
    sources: [
      { label: 'CPMI — Exigences harmonisées de données ISO 20022 pour les paiements transfrontières (rapport actualisé 2026)', url: 'https://www.bis.org/publications/harmonised-iso-20022-data-requirements-enhancing-cross-border-payments-updated-report', scope: 'Données des messages de paiement et interopérabilité transfrontière.' },
      { label: 'Comité de Bâle — Principes de résilience opérationnelle', url: 'https://www.bis.org/publications/202103-guidelines-principles-operational-resilience', scope: 'Résilience opérationnelle, opérations critiques et gestion des dépendances.' },
      { label: 'SWIFT — ISO 20022', url: 'https://www.swift.com/standards/iso-20022', scope: 'Normes de messagerie financière et contexte de migration.' }
    ],
    layers: [
      { id: 'channels', title: 'Canaux clients', role: 'Initier et recevoir', description: 'Les agences, le web et les applications mobiles, les centres de contact, les chargés de relation et les portails entreprises recueillent les instructions et renvoient statuts, soldes et confirmations.' },
      { id: 'integration', title: 'Intégration et couche API', role: 'Authentifier et orchestrer', description: 'Les contrôles d’identité, passerelles API, orchestrations de services, validations, routages, limitations de débit et interfaces événementielles relient les canaux aux services internes et aux prestataires externes autorisés.' },
      { id: 'core', title: 'Plateforme bancaire centrale', role: 'Tenir les comptes de la banque', description: 'Les dossiers clients et comptes, règles produits, traitements des transactions, limites, frais, calcul des intérêts et capacités de comptabilisation au grand livre maintiennent les livres de référence de la banque.' },
      { id: 'payments', title: 'Paiements et réseaux externes', role: 'Échanger et régler', description: 'Les processeurs de cartes, systèmes de paiement nationaux, réseaux de paiement instantané, banques correspondantes et messages SWIFT soutiennent l’échange des instructions, la compensation et le règlement.' },
      { id: 'controls', title: 'Risques et contrôles', role: 'Encadrer et documenter', description: 'Le contrôle d’accès, la séparation des tâches, la surveillance de la fraude, les contrôles LBC et sanctions, les limites de transaction, le suivi opérationnel et les pistes d’audit s’appliquent à tout le cycle.' },
      { id: 'data', title: 'Données et reporting', role: 'Observer et expliquer', description: 'Les magasins de données opérationnelles, flux d’événements, plateformes analytiques, rapprochements, informations de gestion et reportings réglementaires transforment les enregistrements contrôlés en preuves et analyses exploitables.' }
    ]
  }
} satisfies Record<LocaleCode, ArchitectureExplorerCopy>;

export function getArchitectureExplorerCopy(locale: string): ArchitectureExplorerCopy {
  return copy[locale as LocaleCode] ?? copy.en;
}
