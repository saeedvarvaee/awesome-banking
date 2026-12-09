import type { LocaleCode } from './locales';

export type AdvancedLanguageGroup = 'enterprise' | 'quantitative' | 'digital-assets';

export interface AdvancedLanguageTrack {
  id: string;
  name: string;
  group: AdvancedLanguageGroup;
  role: string;
  bankingFit: string;
  prerequisites: string;
  documentationUrl: string;
  installationUrl: string;
  additionalInstallationUrl?: string;
  verifyCommand: string;
  starterCommand: string;
  example: string;
  ecosystemNote: string;
}

export const advancedLanguageTracks: AdvancedLanguageTrack[] = [
  {
    id: 'kotlin',
    name: 'Kotlin',
    group: 'enterprise',
    role: 'JVM application and service development',
    bankingFit: 'Concise JVM services, payment orchestration, API layers and Android banking applications. Kotlin interoperates with Java and existing JVM libraries; it does not replace the Java track.',
    prerequisites: 'A supported JDK and Kotlin compiler or an IDE with Kotlin support.',
    documentationUrl: 'https://kotlinlang.org/docs/home.html',
    installationUrl: 'https://kotlinlang.org/docs/command-line.html',
    verifyCommand: 'kotlinc -version',
    starterCommand: 'kotlinc Ledger.kt -include-runtime -d ledger.jar && java -jar ledger.jar',
    example: 'import java.math.BigDecimal\n\nfun main() {\n    val balance = BigDecimal("1250.00")\n    println("Synthetic balance: $balance")\n}',
    ecosystemNote: 'Kotlin/JVM shares the Java Virtual Machine ecosystem. Android, Kotlin/Native and Kotlin Multiplatform are separate deployment targets with different toolchain requirements.',
  },
  {
    id: 'csharp',
    name: 'C# / .NET',
    group: 'enterprise',
    role: 'Enterprise application and integration platform',
    bankingFit: 'Enterprise APIs, internal banking systems, payment integrations, reporting services and Windows-heavy financial operations. The .NET SDK includes the compiler, runtime tooling and project system.',
    prerequisites: '.NET SDK. The SDK is required for building; the runtime alone is not sufficient.',
    documentationUrl: 'https://learn.microsoft.com/dotnet/csharp/',
    installationUrl: 'https://dotnet.microsoft.com/download',
    verifyCommand: 'dotnet --info',
    starterCommand: 'dotnet new console -n BankingLab && dotnet run --project BankingLab',
    example: 'using System;\n\nvar amount = 1250.00m;\nConsole.WriteLine($"Synthetic balance: {amount:C}");',
    ecosystemNote: 'C# is the language; .NET is its application platform and SDK. ASP.NET Core, Entity Framework Core and Microsoft SQL Server are distinct ecosystem components.',
  },
  {
    id: 'scala',
    name: 'Scala',
    group: 'enterprise',
    role: 'JVM, distributed computing and data pipelines',
    bankingFit: 'Large-scale data processing, streaming pipelines, event-driven services and analytics built on JVM infrastructure. Scala is also a first-class language option in Apache Spark.',
    prerequisites: 'A supported JDK and Scala CLI or another Scala build tool.',
    documentationUrl: 'https://docs.scala-lang.org/',
    installationUrl: 'https://scala-cli.virtuslab.org/install/',
    verifyCommand: 'scala-cli version',
    starterCommand: 'scala-cli run BankingLab.scala',
    example: 'object BankingLab {\n  def main(args: Array[String]): Unit = {\n    val amount = BigDecimal("1250.00")\n    println(s"Synthetic balance: $amount")\n  }\n}',
    ecosystemNote: 'Scala runs on the JVM and has a strong relationship with Apache Spark. Spark is a distributed data-processing engine, not a programming language.',
  },
  {
    id: 'cobol',
    name: 'COBOL',
    group: 'enterprise',
    role: 'Mainframe and legacy transaction processing',
    bankingFit: 'Understanding and modernizing long-lived mainframe workloads, batch processing, record-oriented systems and transaction-processing estates. This is a specialist modernization skill, not a default choice for new web services.',
    prerequisites: 'A COBOL compiler such as GnuCOBOL. Enterprise mainframe environments may use vendor-specific compilers and runtime systems.',
    documentationUrl: 'https://gnucobol.sourceforge.io/',
    installationUrl: 'https://gnucobol.sourceforge.io/',
    verifyCommand: 'cobc --version',
    starterCommand: 'cobc -x -o banking-lab banking-lab.cob && ./banking-lab',
    example: 'IDENTIFICATION DIVISION.\nPROGRAM-ID. BANKING-LAB.\nDATA DIVISION.\nWORKING-STORAGE SECTION.\n01 BALANCE-AMOUNT PIC 9(7)V99 VALUE 1250.00.\nPROCEDURE DIVISION.\n    DISPLAY "SYNTHETIC BALANCE: " BALANCE-AMOUNT.\n    STOP RUN.',
    ecosystemNote: 'GnuCOBOL is an open-source compiler. IBM Enterprise COBOL and mainframe transaction monitors are separate commercial products and are not installed by this guide.',
  },
  {
    id: 'r',
    name: 'R',
    group: 'quantitative',
    role: 'Statistical computing and research',
    bankingFit: 'Econometrics, time-series analysis, credit-risk research, portfolio statistics, model validation and reproducible statistical reporting.',
    prerequisites: 'The R interpreter and, when needed, RStudio or another editor. Packages are installed separately from CRAN.',
    documentationUrl: 'https://www.r-project.org/other-docs.html',
    installationUrl: 'https://cran.r-project.org/',
    verifyCommand: 'R --version',
    starterCommand: 'Rscript analysis.R',
    example: 'balances <- c(1200, 1250, 1190, 1310)\nreturns <- diff(log(balances))\nprint(summary(returns))',
    ecosystemNote: 'R is a statistical language and environment. CRAN is its package repository; RStudio is an IDE, not the language runtime.',
  },
  {
    id: 'julia',
    name: 'Julia',
    group: 'quantitative',
    role: 'Numerical computing and scientific modelling',
    bankingFit: 'Numerical optimization, simulation, portfolio construction, quantitative research and computationally intensive risk experiments.',
    prerequisites: 'Julia, preferably managed through the official Juliaup version manager. Project environments should pin package dependencies.',
    documentationUrl: 'https://docs.julialang.org/',
    installationUrl: 'https://julialang.org/downloads/',
    verifyCommand: 'julia --version',
    starterCommand: 'julia analysis.jl',
    example: 'using Statistics\n\nreturns = [0.012, -0.004, 0.008, 0.003]\nprintln("Mean return: ", mean(returns))\nprintln("Volatility: ", std(returns))',
    ecosystemNote: 'Julia targets technical and numerical computing. Packages such as JuMP support optimization; package availability and model suitability must be assessed separately.',
  },
  {
    id: 'solidity',
    name: 'Solidity',
    group: 'digital-assets',
    role: 'Ethereum Virtual Machine smart contracts',
    bankingFit: 'Tokenized asset logic, on-chain settlement prototypes, permissioning patterns and smart-contract interfaces for digital-asset experiments.',
    prerequisites: 'A Solidity compiler and a local development framework such as Foundry. Use a local test chain and synthetic assets during learning.',
    documentationUrl: 'https://docs.solidity.org/',
    installationUrl: 'https://book.getfoundry.sh/getting-started/installation',
    verifyCommand: 'forge --version',
    starterCommand: 'forge init tokenization-lab && cd tokenization-lab && forge test',
    example: 'pragma solidity ^0.8.20;\n\ncontract SyntheticAsset {\n    uint256 public totalUnits;\n    function issueForTest(uint256 units) external {\n        totalUnits += units;\n    }\n}',
    ecosystemNote: 'Solidity compiles to EVM bytecode. A contract language is not a custody system, legal ownership record, compliance framework or production banking integration.',
  },
  {
    id: 'vyper',
    name: 'Vyper',
    group: 'digital-assets',
    role: 'Security-oriented EVM smart contracts',
    bankingFit: 'Readable, deliberately constrained EVM contracts for experiments where auditability, bounded execution and a smaller language surface are useful design considerations.',
    prerequisites: 'Python tooling and the Vyper compiler. Pin compiler versions and test the exact version used for compilation.',
    documentationUrl: 'https://docs.vyperlang.org/en/stable/',
    installationUrl: 'https://docs.vyperlang.org/en/stable/installing-vyper.html',
    verifyCommand: 'vyper --version',
    starterCommand: 'vyper -f abi SyntheticAsset.vy',
    example: '# @version 0.4.3\n\ntotal_units: public(uint256)\n\n@external\ndef issue_for_test(units: uint256):\n    self.total_units += units',
    ecosystemNote: 'Vyper also targets the EVM but has different syntax and design constraints from Solidity. It is not a drop-in replacement for Solidity tooling or contracts.',
  },
  {
    id: 'move',
    name: 'Move',
    group: 'digital-assets',
    role: 'Resource-oriented digital-asset programming',
    bankingFit: 'Asset-centric smart-contract experiments, explicit resource ownership, token standards and transaction logic on Move-based networks.',
    prerequisites: 'Choose a network-specific toolchain. Aptos CLI and Sui CLI are distinct implementations with different frameworks and package conventions.',
    documentationUrl: 'https://aptos.dev/build/smart-contracts',
    installationUrl: 'https://aptos.dev/build/cli',
    additionalInstallationUrl: 'https://docs.sui.io/getting-started/onboarding/sui-install',
    verifyCommand: 'aptos --version',
    starterCommand: 'aptos move compile',
    example: 'module banking_lab::synthetic_asset {\n    struct Units has key { value: u64 }\n}',
    ecosystemNote: 'Move is not one interchangeable deployment target. Aptos Move and Sui Move have evolved network-specific frameworks, object/resource models and CLI workflows. For Sui, verify with `sui --version` and build with `sui move build`. Follow the selected network documentation.',
  },
  {
    id: 'cairo',
    name: 'Cairo',
    group: 'digital-assets',
    role: 'Provable computation and Starknet contracts',
    bankingFit: 'Smart-contract development on Starknet and applications that use validity proofs. Relevant to research into scalable settlement and verifiable computation, not a general-purpose bank ledger.',
    prerequisites: 'Cairo toolchain managed with asdf or the official installation path, plus Scarb for package management.',
    documentationUrl: 'https://book.cairo-lang.org/',
    installationUrl: 'https://docs.swmansion.com/scarb/download',
    verifyCommand: 'scarb --version',
    starterCommand: 'scarb new banking_lab && cd banking_lab && scarb build',
    example: 'fn synthetic_balance() -> u64 {\n    1250\n}\n\n#[cfg(test)]\nmod tests {\n    use super::synthetic_balance;\n    #[test]\n    fn returns_test_value() {\n        assert(synthetic_balance() == 1250, \'unexpected value\');\n    }\n}',
    ecosystemNote: 'Cairo is designed for provable computation and is the smart-contract language of Starknet. Scarb is its package manager and build tool.',
  },
];

const copy: Record<LocaleCode, {
  title: string;
  description: string;
  eyebrow: string;
  groups: Record<AdvancedLanguageGroup, string>;
  role: string;
  trackCount: string;
  bankingFit: string;
  prerequisites: string;
  docs: string;
  install: string;
  alternativeInstall: string;
  verify: string;
  starter: string;
  ecosystem: string;
  noticeTitle: string;
  notice: string;
  developerLab: string;
}> = {
  en: {
    title: 'Advanced Language Ecosystem',
    description: 'Specialist programming languages and toolchains for enterprise banking, quantitative finance, mainframe modernization and digital-asset infrastructure.',
    eyebrow: 'DEVELOPER LAB / SPECIALIST TRACKS',
    groups: { enterprise: 'Enterprise & Mainframe Systems', quantitative: 'Quantitative & Statistical Computing', 'digital-assets': 'Smart Contracts & Digital Assets' },
    role: 'Technical role', trackCount: 'tracks', bankingFit: 'Banking and finance applications', prerequisites: 'Prerequisites', docs: 'Official documentation', install: 'Installation guide', alternativeInstall: 'Sui installation guide', verify: 'Verify the toolchain', starter: 'Starter command', ecosystem: 'Ecosystem boundary',
    noticeTitle: 'Scope and production boundaries',
    notice: 'These are learning and research toolchains, not approved banking production stacks. Examples use synthetic values only. Smart-contract examples are not audited, do not implement custody or compliance, and must not be deployed with real assets. Select network-specific Move tooling deliberately. SQL, Python, Java, JavaScript, TypeScript, Go and Rust remain in the original Developer Lab and are not duplicated here.',
    developerLab: 'Return to the core Developer Lab',
  },
  fa: {
    title: 'اکوسیستم پیشرفته زبان‌های برنامه‌نویسی',
    description: 'زبان‌ها و ابزارهای تخصصی برای بانکداری سازمانی، مالی کمی، نوسازی سامانه‌های مین‌فریم و زیرساخت دارایی‌های دیجیتال.',
    eyebrow: 'آزمایشگاه توسعه‌دهندگان / مسیرهای تخصصی',
    groups: { enterprise: 'سامانه‌های سازمانی و مین‌فریم', quantitative: 'محاسبات کمی و آماری', 'digital-assets': 'قرارداد هوشمند و دارایی دیجیتال' },
    role: 'نقش فنی', trackCount: 'مسیر', bankingFit: 'کاربرد در بانکداری و مالی', prerequisites: 'پیش‌نیازها', docs: 'مستندات رسمی', install: 'راهنمای نصب', alternativeInstall: 'راهنمای نصب Sui', verify: 'بررسی ابزارها', starter: 'فرمان شروع', ecosystem: 'مرزهای اکوسیستم',
    noticeTitle: 'محدوده استفاده و مرزهای عملیاتی',
    notice: 'این ابزارها برای یادگیری و پژوهش هستند و به معنای تأیید برای استفاده عملیاتی در بانک نیستند. نمونه‌ها فقط از مقادیر ساختگی استفاده می‌کنند. نمونه قراردادهای هوشمند ممیزی نشده‌اند و سازوکار نگه‌داری دارایی یا رعایت مقررات را پیاده نمی‌کنند. ابزار Move باید متناسب با شبکه انتخاب شود. زبان‌های موجود در آزمایشگاه اصلی دوباره فهرست نشده‌اند.',
    developerLab: 'بازگشت به آزمایشگاه اصلی توسعه‌دهندگان',
  },
  ar: {
    title: 'النظام المتقدم للغات البرمجة',
    description: 'لغات وأدوات متخصصة للخدمات المصرفية المؤسسية والتمويل الكمي وتحديث الأنظمة المركزية والبنية التحتية للأصول الرقمية.',
    eyebrow: 'مختبر المطورين / المسارات المتخصصة',
    groups: { enterprise: 'أنظمة المؤسسات والحواسيب المركزية', quantitative: 'الحوسبة الكمية والإحصائية', 'digital-assets': 'العقود الذكية والأصول الرقمية' },
    role: 'الدور التقني', trackCount: 'مسارات', bankingFit: 'تطبيقات مصرفية ومالية', prerequisites: 'المتطلبات السابقة', docs: 'الوثائق الرسمية', install: 'دليل التثبيت', alternativeInstall: 'دليل تثبيت Sui', verify: 'التحقق من الأدوات', starter: 'أمر البداية', ecosystem: 'حدود المنظومة',
    noticeTitle: 'النطاق وحدود الإنتاج',
    notice: 'هذه أدوات للتعلم والبحث وليست اعتماداً لمنصات مصرفية إنتاجية. تستخدم الأمثلة قيماً اصطناعية فقط. أمثلة العقود الذكية غير مدققة ولا تنفذ الحفظ أو الامتثال. اختر أدوات Move وفق الشبكة المستهدفة. لا نكرر اللغات الموجودة في مختبر المطورين الأساسي.',
    developerLab: 'العودة إلى مختبر المطورين الأساسي',
  },
  'zh-cn': {
    title: '高级编程语言生态',
    description: '面向企业银行、量化金融、主机系统现代化及数字资产基础设施的专业语言与工具链。',
    eyebrow: '开发者实验室 / 专业方向',
    groups: { enterprise: '企业与大型机系统', quantitative: '量化与统计计算', 'digital-assets': '智能合约与数字资产' },
    role: '技术定位', trackCount: '项', bankingFit: '银行与金融应用', prerequisites: '前置要求', docs: '官方文档', install: '安装指南', alternativeInstall: 'Sui 安装指南', verify: '验证工具链', starter: '入门命令', ecosystem: '生态边界',
    noticeTitle: '范围与生产环境边界',
    notice: '这些工具链用于学习和研究，并不代表获准用于银行生产系统。示例仅使用合成数据。智能合约示例未经审计，不实现托管或合规功能。Move 工具链必须按目标网络选择。核心开发者实验室中的语言不会在此重复。',
    developerLab: '返回核心开发者实验室',
  },
  es: {
    title: 'Ecosistema avanzado de lenguajes',
    description: 'Lenguajes y herramientas especializados para banca empresarial, finanzas cuantitativas, modernización de mainframes e infraestructura de activos digitales.',
    eyebrow: 'LABORATORIO DE DESARROLLO / RUTAS ESPECIALIZADAS',
    groups: { enterprise: 'Sistemas empresariales y mainframe', quantitative: 'Computación cuantitativa y estadística', 'digital-assets': 'Contratos inteligentes y activos digitales' },
    role: 'Función técnica', trackCount: 'rutas', bankingFit: 'Aplicaciones bancarias y financieras', prerequisites: 'Requisitos previos', docs: 'Documentación oficial', install: 'Guía de instalación', alternativeInstall: 'Guía de instalación de Sui', verify: 'Verificar herramientas', starter: 'Comando inicial', ecosystem: 'Límites del ecosistema',
    noticeTitle: 'Alcance y límites de producción',
    notice: 'Estas herramientas son para aprendizaje e investigación, no una aprobación para sistemas bancarios de producción. Los ejemplos usan solo valores sintéticos. Los contratos inteligentes no están auditados ni implementan custodia o cumplimiento. Elija las herramientas Move según la red. No se repiten los lenguajes del laboratorio principal.',
    developerLab: 'Volver al laboratorio principal',
  },
  hi: {
    title: 'उन्नत प्रोग्रामिंग भाषा इकोसिस्टम',
    description: 'एंटरप्राइज़ बैंकिंग, क्वांटिटेटिव फाइनेंस, मेनफ्रेम आधुनिकीकरण और डिजिटल एसेट इन्फ्रास्ट्रक्चर के लिए विशेषज्ञ भाषाएँ और टूलचेन।',
    eyebrow: 'डेवलपर लैब / विशेषज्ञ ट्रैक',
    groups: { enterprise: 'एंटरप्राइज़ और मेनफ्रेम सिस्टम', quantitative: 'क्वांटिटेटिव और सांख्यिकीय कंप्यूटिंग', 'digital-assets': 'स्मार्ट कॉन्ट्रैक्ट और डिजिटल एसेट' },
    role: 'तकनीकी भूमिका', trackCount: 'ट्रैक', bankingFit: 'बैंकिंग और वित्तीय उपयोग', prerequisites: 'पूर्वापेक्षाएँ', docs: 'आधिकारिक दस्तावेज़', install: 'इंस्टॉलेशन गाइड', alternativeInstall: 'Sui इंस्टॉलेशन गाइड', verify: 'टूलचेन सत्यापन', starter: 'शुरुआती कमांड', ecosystem: 'इकोसिस्टम की सीमाएँ',
    noticeTitle: 'दायरा और उत्पादन सीमाएँ',
    notice: 'ये टूलचेन सीखने और शोध के लिए हैं, बैंकिंग उत्पादन उपयोग की स्वीकृति नहीं। उदाहरणों में केवल कृत्रिम मान हैं। स्मार्ट कॉन्ट्रैक्ट उदाहरण ऑडिटेड नहीं हैं और कस्टडी या अनुपालन लागू नहीं करते। Move टूलिंग नेटवर्क के अनुसार चुनें। मुख्य डेवलपर लैब की भाषाएँ यहाँ दोहराई नहीं गई हैं।',
    developerLab: 'मुख्य डेवलपर लैब पर लौटें',
  },
  fr: {
    title: 'Écosystème avancé des langages',
    description: 'Langages et chaînes d’outils spécialisés pour la banque d’entreprise, la finance quantitative, la modernisation des mainframes et les actifs numériques.',
    eyebrow: 'LABORATOIRE DÉVELOPPEUR / PARCOURS SPÉCIALISÉS',
    groups: { enterprise: 'Systèmes d’entreprise et mainframe', quantitative: 'Calcul quantitatif et statistique', 'digital-assets': 'Contrats intelligents et actifs numériques' },
    role: 'Rôle technique', trackCount: 'parcours', bankingFit: 'Applications bancaires et financières', prerequisites: 'Prérequis', docs: 'Documentation officielle', install: 'Guide d’installation', alternativeInstall: 'Guide d’installation de Sui', verify: 'Vérifier la chaîne d’outils', starter: 'Commande de démarrage', ecosystem: 'Limites de l’écosystème',
    noticeTitle: 'Périmètre et limites de production',
    notice: 'Ces outils sont destinés à l’apprentissage et à la recherche, et ne constituent pas une approbation pour la production bancaire. Les exemples utilisent uniquement des valeurs synthétiques. Les contrats intelligents ne sont pas audités et ne mettent en œuvre ni conservation ni conformité. Choisissez Move selon le réseau. Les langages du laboratoire principal ne sont pas répétés.',
    developerLab: 'Retour au laboratoire développeur principal',
  },
};

export function getAdvancedLanguageCopy(locale: string) {
  return copy[locale as LocaleCode] ?? copy.en;
}
