import type { LocaleCode } from './locales';

export interface DeveloperTrack {
  id: string;
  name: string;
  category: 'language' | 'database';
  prerequisite: string;
  docsUrl: string;
  downloadUrl: string;
  install: string[];
  verify: string;
  example: string;
  code: string;
}

export interface DeveloperLabCopy {
  title: string;
  description: string;
  kicker: string;
  environmentsTitle: string;
  environmentsIntro: string;
  localTitle: string;
  localText: string;
  cloudTitle: string;
  cloudText: string;
  browserTitle: string;
  browserText: string;
  tracksTitle: string;
  tracksIntro: string;
  purposeLabel: string;
  installLabel: string;
  verifyLabel: string;
  exampleLabel: string;
  bankingLabel: string;
  officialDocsLabel: string;
  downloadLabel: string;
  setupTitle: string;
  setupText: string;
  setupLink: string;
  browserLimitsTitle: string;
  browserLimitsText: string;
  workflowTitle: string;
  workflowSteps: string[];
  securityTitle: string;
  securityText: string;
  trackSummaries: string[];
  bankingUses: string[];
  languageKind: string;
  databaseKind: string;
  trackPrerequisites: string[];
  installSteps: string[][];
}

export const developerTracks: DeveloperTrack[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'language',
    prerequisite: 'CPython interpreter and pip',
    docsUrl: 'https://docs.python.org/3/',
    downloadUrl: 'https://www.python.org/downloads/',
    install: ['Download the installer for your operating system from python.org.', 'On Windows, enable the option that adds Python to PATH when the installer offers it.', 'Create an isolated project environment with: python -m venv .venv'],
    verify: 'python --version',
    example: 'python -m pip install pandas numpy sqlalchemy',
    code: 'from decimal import Decimal\n\namount = Decimal("1250.00")\nfee = amount * Decimal("0.015")\nprint(amount - fee)',
  },
  {
    id: 'java',
    name: 'Java (JDK)',
    category: 'language',
    prerequisite: 'JDK (includes compiler and runtime); Maven or Gradle for project builds',
    docsUrl: 'https://dev.java/learn/',
    downloadUrl: 'https://dev.java/download/',
    install: ['Install a supported JDK distribution for your operating system.', 'Set JAVA_HOME if your installer does not configure it.', 'Install Maven or Gradle when the project requires a build tool.'],
    verify: 'java -version && javac -version',
    example: 'javac HelloBank.java && java HelloBank',
    code: 'import java.math.BigDecimal;\n\nclass HelloBank {\n  public static void main(String[] args) {\n    BigDecimal balance = new BigDecimal("1250.00");\n    System.out.println(balance);\n  }\n}',
  },
  {
    id: 'javascript',
    name: 'JavaScript (Node.js)',
    category: 'language',
    prerequisite: 'Node.js runtime and npm package manager',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    downloadUrl: 'https://nodejs.org/en/download',
    install: ['Install the current Node.js LTS release from nodejs.org or use a version manager.', 'npm is installed with the standard Node.js distribution.', 'Install project dependencies from the repository root with: npm ci'],
    verify: 'node --version && npm --version',
    example: 'node app.js',
    code: 'const payment = { amount: 1250, currency: "EUR" };\nconst formatted = new Intl.NumberFormat("en", {\n  style: "currency", currency: payment.currency\n}).format(payment.amount);\nconsole.log(formatted);',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'language',
    prerequisite: 'Node.js plus a project-local TypeScript compiler',
    docsUrl: 'https://www.typescriptlang.org/docs/',
    downloadUrl: 'https://www.typescriptlang.org/download/',
    install: ['Install Node.js first.', 'Add TypeScript to the project rather than relying on an uncontrolled global version: npm install --save-dev typescript.', 'Create a starter configuration with: npx tsc --init'],
    verify: 'npx tsc --version',
    example: 'npx tsc --noEmit',
    code: 'type Money = { amount: number; currency: string };\n\nfunction formatMoney(value: Money): string {\n  return new Intl.NumberFormat("en", {\n    style: "currency", currency: value.currency\n  }).format(value.amount);\n}',
  },
  {
    id: 'go',
    name: 'Go',
    category: 'language',
    prerequisite: 'Go toolchain (go command, compiler and module system)',
    docsUrl: 'https://go.dev/doc/',
    downloadUrl: 'https://go.dev/dl/',
    install: ['Download and install the package for Windows, macOS or Linux from go.dev.', 'Ensure the Go installation directory is available on PATH.', 'Create a module in a new project directory with: go mod init example.com/bank-service'],
    verify: 'go version',
    example: 'go run .',
    code: 'package main\n\nimport "fmt"\n\nfunc main() {\n  fmt.Println("banking service ready")\n}',
  },
  {
    id: 'rust',
    name: 'Rust',
    category: 'language',
    prerequisite: 'rustup toolchain manager, rustc compiler and Cargo',
    docsUrl: 'https://doc.rust-lang.org/book/',
    downloadUrl: 'https://rust-lang.org/tools/install',
    install: ['Use the official rustup installer for your operating system.', 'On Windows, install the required Visual Studio C++ Build Tools when prompted.', 'Create a project with: cargo new ledger-lab'],
    verify: 'rustc --version && cargo --version',
    example: 'cargo run',
    code: 'fn main() {\n    let amount_cents: i64 = 125_000;\n    println!("Balance: {} cents", amount_cents);\n}',
  },
  {
    id: 'sql',
    name: 'SQL (PostgreSQL / SQLite)',
    category: 'database',
    prerequisite: 'A database engine; SQL itself is a query language, not a standalone runtime',
    docsUrl: 'https://www.postgresql.org/docs/',
    downloadUrl: 'https://www.postgresql.org/download/',
    install: ['For a full local server, install PostgreSQL using the official platform-specific packages.', 'For lightweight local exercises, install SQLite from sqlite.org.', 'Use psql for PostgreSQL or sqlite3 for a local SQLite database.'],
    verify: 'psql --version\nsqlite3 --version',
    example: 'sqlite3 banking-lab.db',
    code: 'CREATE TABLE account (\n  account_id TEXT PRIMARY KEY,\n  balance NUMERIC(18, 2) NOT NULL CHECK (balance >= 0)\n);\n\nINSERT INTO account VALUES (\'A-100\', 1250.00);\nSELECT account_id, balance FROM account;',
  },
];

const copy: Record<LocaleCode, Omit<DeveloperLabCopy, 'languageKind' | 'databaseKind' | 'trackPrerequisites' | 'installSteps'>> = {
  en: {
    title: 'Programming Languages & Developer Lab',
    description: 'Install, configure and use the core programming languages and database tools behind modern banking, fintech, financial data and software engineering.',
    kicker: 'DEVELOPER TOOLCHAIN / 01',
    environmentsTitle: 'Choose where code runs',
    environmentsIntro: 'A website cannot silently install native compilers or database servers on a visitor’s computer. Choose a real execution environment for each task.',
    localTitle: 'Local workstation',
    localText: 'Install official runtimes on Windows, macOS or Linux. You control versions, files, terminals and local databases.',
    cloudTitle: 'Cloud development container',
    cloudText: 'Open this repository in GitHub Codespaces or VS Code Dev Containers. The repository configuration installs the selected toolchains in an isolated cloud container.',
    browserTitle: 'Browser execution',
    browserText: 'JavaScript and TypeScript run in browser-compatible environments. Python can run through WebAssembly with Pyodide, subject to package and system-call limits. Native Java, Go, Rust and a full database server need a remote or local runtime.',
    tracksTitle: 'Seven language and database tracks',
    tracksIntro: 'Each track includes an official download or documentation source, setup steps, a verification command and a small finance-oriented example.',
    purposeLabel: 'Runtime / prerequisite',
    installLabel: 'Installation',
    verifyLabel: 'Verify installation',
    exampleLabel: 'First command',
    bankingLabel: 'Banking application',
    officialDocsLabel: 'Official documentation',
    downloadLabel: 'Official download',
    setupTitle: 'One reproducible development environment',
    setupText: 'The included Dev Container configuration provisions Python, Node.js, Java, Go and Rust, installs the project dependencies, and adds SQLite and PostgreSQL command-line clients. It does not expose a production database or banking API.',
    setupLink: 'Open this repository in GitHub Codespaces',
    browserLimitsTitle: 'Execution and security boundaries',
    browserLimitsText: 'Browser sandboxes are not equivalent to a full operating-system installation. Pyodide runs CPython compiled to WebAssembly and supports many pure-Python and selected binary packages. WebContainers focus on JavaScript, WebAssembly and Node.js-compatible workflows. Neither should be presented as a general native Java, Go, Rust or PostgreSQL server.',
    workflowTitle: 'A practical learning sequence',
    workflowSteps: ['Start with JavaScript or Python and learn variables, functions, data structures and testing.', 'Learn SQL with SQLite, then move to PostgreSQL and practise joins, constraints, transactions and indexes.', 'Add TypeScript for reliable API contracts and front-end applications.', 'Learn Java or Go for service-oriented back-end systems and integration services.', 'Explore Rust after understanding memory, concurrency and systems programming fundamentals.', 'Build a small synthetic banking ledger, add automated tests, and document its assumptions.'],
    securityTitle: 'Financial-data safety',
    securityText: 'Use synthetic records only. Never place real customer data, payment credentials, API secrets, private keys or production connection strings in code examples, browser sandboxes, public repositories or test logs. A local demo is not a regulated banking integration.',
    trackSummaries: [
      'General-purpose language for financial analysis, data engineering, automation, risk research and machine-learning prototypes.',
      'Strongly typed, mature runtime used across enterprise services, transaction processing, integration platforms and large banking systems.',
      'The native language of the web platform; used for interactive banking interfaces, dashboards and Node.js services.',
      'Adds static types to JavaScript and helps maintain safer API contracts, domain models and larger front-end codebases.',
      'Compiled language suited to network services, payment infrastructure, concurrent processing and operational tooling.',
      'Systems language for performance-sensitive components where memory safety, predictable execution and concurrency matter.',
      'Query language for relational data. PostgreSQL and SQLite provide the database engines that execute SQL statements.',
    ],
    bankingUses: ['Risk and portfolio analysis; synthetic transaction data; AML research prototypes.', 'Transaction services, integration layers, batch processing and enterprise banking platforms.', 'Customer-facing banking portals, financial dashboards and API clients.', 'Typed banking API clients, validated data models and robust web applications.', 'Payment APIs, event-driven services, reconciliation workers and infrastructure utilities.', 'Low-latency ledger components, parsers, cryptographic and data-intensive services.', 'Account records, reconciliation, reporting, audit queries and analytical datasets.'],
  },
  fa: {
    title: 'آزمایشگاه زبان‌های برنامه‌نویسی و توسعه‌دهندگان',
    description: 'راهنمای نصب، پیکربندی و استفاده از زبان‌های برنامه‌نویسی و ابزارهای پایگاه داده در بانکداری، فین‌تک و مهندسی نرم‌افزار.',
    kicker: 'ابزارهای توسعه / ۰۱',
    environmentsTitle: 'محل اجرای کد را انتخاب کنید',
    environmentsIntro: 'یک وب‌سایت نمی‌تواند بدون اجازه، کامپایلر یا سرور پایگاه داده را روی رایانه بازدیدکننده نصب کند. هر کار به محیط اجرای واقعی نیاز دارد.',
    localTitle: 'رایانه شخصی',
    localText: 'ابزارهای رسمی را روی ویندوز، مک یا لینوکس نصب کنید و نسخه‌ها، فایل‌ها، ترمینال و پایگاه داده محلی را در اختیار داشته باشید.',
    cloudTitle: 'محیط توسعه ابری',
    cloudText: 'مخزن را در GitHub Codespaces یا VS Code Dev Containers باز کنید. پیکربندی مخزن ابزارهای انتخاب‌شده را در یک محیط ابری جداگانه نصب می‌کند.',
    browserTitle: 'اجرای داخل مرورگر',
    browserText: 'JavaScript و TypeScript در محیط‌های سازگار با مرورگر اجرا می‌شوند. Python با Pyodide و WebAssembly و با محدودیت بسته‌ها و فراخوانی‌های سیستمی قابل اجراست. Java، Go، Rust و سرور کامل پایگاه داده به محیط محلی یا راه‌دور نیاز دارند.',
    tracksTitle: 'هفت مسیر زبان و پایگاه داده',
    tracksIntro: 'هر مسیر شامل منبع رسمی، مراحل راه‌اندازی، فرمان بررسی نصب و یک نمونه کوچک با کاربرد مالی است.',
    purposeLabel: 'محیط اجرا و پیش‌نیاز',
    installLabel: 'روش نصب',
    verifyLabel: 'بررسی نصب',
    exampleLabel: 'نخستین فرمان',
    bankingLabel: 'کاربرد بانکی',
    officialDocsLabel: 'مستندات رسمی',
    downloadLabel: 'دریافت رسمی',
    setupTitle: 'یک محیط توسعه بازتولیدپذیر',
    setupText: 'پیکربندی Dev Container این مخزن Python، Node.js، Java، Go و Rust را آماده می‌کند، وابستگی‌های پروژه را نصب می‌کند و ابزار خط فرمان SQLite و PostgreSQL را می‌افزاید. این محیط به پایگاه داده عملیاتی یا API بانکی متصل نیست.',
    setupLink: 'باز کردن مخزن در GitHub Codespaces',
    browserLimitsTitle: 'مرزهای اجرا و امنیت',
    browserLimitsText: 'محیط آزمایشی مرورگر معادل نصب کامل سیستم‌عامل نیست. Pyodide نسخه‌ای از CPython است که به WebAssembly کامپایل شده و بسیاری از بسته‌های خالص Python و تعدادی بسته باینری منتخب را پشتیبانی می‌کند. WebContainers بیشتر برای JavaScript، WebAssembly و Node.js طراحی شده‌اند. هیچ‌کدام جایگزین عمومی برای Java، Go، Rust یا سرور PostgreSQL بومی نیستند.',
    workflowTitle: 'مسیر یادگیری پیشنهادی',
    workflowSteps: ['با JavaScript یا Python شروع کنید و متغیر، تابع، ساختار داده و آزمون را یاد بگیرید.', 'SQL را با SQLite بیاموزید و سپس به PostgreSQL بروید و اتصال جدول‌ها، محدودیت‌ها، تراکنش و شاخص را تمرین کنید.', 'برای قراردادهای API و برنامه‌های وب قابل اتکا، TypeScript را اضافه کنید.', 'برای سرویس‌های سمت سرور و یکپارچه‌سازی، Java یا Go را یاد بگیرید.', 'پس از آشنایی با حافظه، هم‌زمانی و مبانی برنامه‌نویسی سیستمی، Rust را بررسی کنید.', 'یک دفترکل بانکی کوچک با داده ساختگی بسازید، آزمون خودکار اضافه کنید و فرض‌های آن را مستند کنید.'],
    securityTitle: 'ایمنی داده‌های مالی',
    securityText: 'فقط از داده ساختگی استفاده کنید. اطلاعات مشتری، اعتبارنامه پرداخت، کلید API، کلید خصوصی یا نشانی اتصال عملیاتی را در نمونه‌کد، محیط مرورگر، مخزن عمومی یا گزارش آزمون قرار ندهید. نمونه محلی، اتصال بانکی تحت نظارت نیست.',
    trackSummaries: ['زبان همه‌منظوره برای تحلیل مالی، مهندسی داده، خودکارسازی، پژوهش ریسک و نمونه‌سازی یادگیری ماشین.', 'محیط اجرایی بالغ و نوع‌دار برای سرویس‌های سازمانی، پردازش تراکنش و سامانه‌های بزرگ بانکی.', 'زبان اصلی وب برای رابط‌های تعاملی بانکی، داشبورد و سرویس‌های Node.js.', 'افزودن نوع ایستا به JavaScript برای قرارداد API مطمئن‌تر و پروژه‌های بزرگ‌تر.', 'زبان کامپایل‌شونده برای سرویس شبکه، زیرساخت پرداخت و پردازش هم‌زمان.', 'زبان سیستمی برای اجزای حساس به کارایی، ایمنی حافظه و هم‌زمانی.', 'زبان پرس‌وجوی داده رابطه‌ای. PostgreSQL و SQLite موتورهایی هستند که دستورهای SQL را اجرا می‌کنند.'],
    bankingUses: ['تحلیل ریسک و پرتفوی، داده تراکنش ساختگی و نمونه پژوهش AML.', 'سرویس تراکنش، یکپارچه‌سازی، پردازش دسته‌ای و سامانه بانکی سازمانی.', 'درگاه مشتری، داشبورد مالی و مصرف‌کننده API.', 'مدل داده نوع‌دار، کلاینت API بانکی و برنامه وب مطمئن.', 'API پرداخت، سرویس رویدادمحور و ابزار تطبیق تراکنش.', 'اجزای دفترکل کم‌تأخیر، پردازش رمزنگاری و سرویس داده‌محور.', 'اطلاعات حساب، تطبیق، گزارش‌گیری، ممیزی و تحلیل داده.'],
  },
  ar: {
    title: 'مختبر لغات البرمجة وأدوات المطورين',
    description: 'دليل تثبيت وتهيئة واستخدام لغات البرمجة وأدوات قواعد البيانات في الخدمات المصرفية والتقنية المالية وهندسة البرمجيات.',
    kicker: 'سلسلة أدوات المطور / 01',
    environmentsTitle: 'اختر بيئة تنفيذ الشيفرة',
    environmentsIntro: 'لا يستطيع موقع ويب تثبيت مترجمات أصلية أو خوادم قواعد بيانات على جهاز الزائر دون إذنه. لكل مهمة بيئة تنفيذ فعلية.',
    localTitle: 'الجهاز المحلي',
    localText: 'ثبّت الأدوات الرسمية على Windows أو macOS أو Linux وتحكم في الإصدارات والملفات والطرفية وقواعد البيانات المحلية.',
    cloudTitle: 'بيئة تطوير سحابية',
    cloudText: 'افتح المستودع في GitHub Codespaces أو VS Code Dev Containers. يثبت إعداد المستودع سلاسل الأدوات المحددة داخل حاوية سحابية معزولة.',
    browserTitle: 'التنفيذ في المتصفح',
    browserText: 'تعمل JavaScript وTypeScript في بيئات متوافقة مع المتصفح. ويمكن تشغيل Python عبر WebAssembly باستخدام Pyodide مع قيود على الحزم واستدعاءات النظام. تحتاج Java وGo وRust وخوادم قواعد البيانات الكاملة إلى بيئة محلية أو بعيدة.',
    tracksTitle: 'سبعة مسارات للغات وقواعد البيانات',
    tracksIntro: 'يتضمن كل مسار مصدراً رسمياً للتنزيل أو التوثيق وخطوات الإعداد وأمر التحقق ومثالاً مالياً صغيراً.',
    purposeLabel: 'بيئة التشغيل / المتطلبات',
    installLabel: 'التثبيت',
    verifyLabel: 'التحقق من التثبيت',
    exampleLabel: 'الأمر الأول',
    bankingLabel: 'الاستخدام المصرفي',
    officialDocsLabel: 'التوثيق الرسمي',
    downloadLabel: 'التنزيل الرسمي',
    setupTitle: 'بيئة تطوير قابلة لإعادة الإنشاء',
    setupText: 'يجهز إعداد Dev Container في هذا المستودع Python وNode.js وJava وGo وRust، ويثبت تبعيات المشروع ويضيف أدوات سطر الأوامر لـ SQLite وPostgreSQL. ولا يتيح قاعدة بيانات إنتاج أو واجهة مصرفية.',
    setupLink: 'افتح المستودع في GitHub Codespaces',
    browserLimitsTitle: 'حدود التنفيذ والأمان',
    browserLimitsText: 'بيئات المتصفح ليست بديلاً عن تثبيت نظام تشغيل كامل. يشغل Pyodide نسخة CPython محولة إلى WebAssembly ويدعم كثيراً من حزم Python الخالصة وبعض الحزم الثنائية المختارة. تركز WebContainers على JavaScript وWebAssembly وسير عمل Node.js. ولا يوفر أي منهما بديلاً عاماً عن Java أو Go أو Rust الأصلية أو خادم PostgreSQL.',
    workflowTitle: 'تسلسل تعلم عملي',
    workflowSteps: ['ابدأ بـ JavaScript أو Python وتعلم المتغيرات والدوال وهياكل البيانات والاختبارات.', 'تعلم SQL باستخدام SQLite ثم انتقل إلى PostgreSQL وتدرب على الربط والقيود والمعاملات والفهارس.', 'أضف TypeScript لبناء عقود API وتطبيقات واجهة أكثر موثوقية.', 'تعلم Java أو Go لخدمات الخلفية والتكامل.', 'استكشف Rust بعد فهم الذاكرة والتزامن وأساسيات برمجة الأنظمة.', 'أنشئ دفتر أستاذ مصرفياً صغيراً ببيانات اصطناعية وأضف اختبارات آلية ووثق الافتراضات.'],
    securityTitle: 'سلامة البيانات المالية',
    securityText: 'استخدم بيانات اصطناعية فقط. لا تضع بيانات العملاء أو بيانات الدفع أو أسرار API أو المفاتيح الخاصة أو عناوين اتصال الإنتاج في أمثلة الشيفرة أو بيئات المتصفح أو المستودعات العامة أو سجلات الاختبار. العرض المحلي ليس تكاملاً مصرفياً منظماً.',
    trackSummaries: ['لغة عامة للتحليل المالي وهندسة البيانات والأتمتة وأبحاث المخاطر ونماذج التعلم الآلي الأولية.', 'بيئة ناضجة ذات أنواع ثابتة للخدمات المؤسسية ومعالجة المعاملات والأنظمة المصرفية الكبيرة.', 'لغة الويب الأساسية للواجهات المصرفية التفاعلية ولوحات المعلومات وخدمات Node.js.', 'تضيف الأنواع الثابتة إلى JavaScript وتدعم عقود API أكثر أماناً وقواعد شيفرة أكبر.', 'لغة مترجمة لخدمات الشبكات والبنية التحتية للمدفوعات والمعالجة المتزامنة.', 'لغة أنظمة للمكونات الحساسة للأداء وسلامة الذاكرة والتزامن.', 'لغة استعلام للبيانات العلائقية. يوفر PostgreSQL وSQLite محركي قواعد البيانات لتنفيذ SQL.'],
    bankingUses: ['تحليل المخاطر والمحافظ وبيانات معاملات اصطناعية ونماذج بحث AML.', 'خدمات المعاملات والتكامل والمعالجة الدفعية والمنصات المصرفية المؤسسية.', 'بوابات العملاء ولوحات المعلومات المالية وعملاء API.', 'نماذج بيانات محددة الأنواع وعملاء API مصرفية وتطبيقات ويب موثوقة.', 'واجهات المدفوعات وخدمات الأحداث وأدوات المطابقة.', 'مكونات دفتر أستاذ منخفضة التأخير وخدمات التشفير والبيانات المكثفة.', 'سجلات الحسابات والمطابقة والتقارير والتدقيق والتحليلات.'],
  },
  'zh-cn': {
    title: '编程语言与开发者实验室',
    description: '学习安装、配置和使用现代银行、金融科技、金融数据及软件工程所需的编程语言与数据库工具。',
    kicker: '开发工具链 / 01',
    environmentsTitle: '选择代码运行环境',
    environmentsIntro: '网站不能在未经许可的情况下，直接在访客电脑上安装本地编译器或数据库服务器。不同任务需要真实的执行环境。',
    localTitle: '本地工作站',
    localText: '在 Windows、macOS 或 Linux 上安装官方运行时，并自行管理版本、文件、终端和本地数据库。',
    cloudTitle: '云开发容器',
    cloudText: '在 GitHub Codespaces 或 VS Code Dev Containers 中打开仓库。仓库配置会在隔离的云容器中安装所选工具链。',
    browserTitle: '浏览器执行',
    browserText: 'JavaScript 和 TypeScript 可在兼容浏览器的环境中运行。Python 可通过 Pyodide 和 WebAssembly 运行，但软件包和系统调用受到限制。Java、Go、Rust 以及完整数据库服务器需要本地或远程运行环境。',
    tracksTitle: '七种语言与数据库学习路径',
    tracksIntro: '每条路径都包含官方安装或文档来源、配置步骤、验证命令和一个金融领域示例。',
    purposeLabel: '运行环境 / 前置条件',
    installLabel: '安装步骤',
    verifyLabel: '验证安装',
    exampleLabel: '第一个命令',
    bankingLabel: '银行业应用',
    officialDocsLabel: '官方文档',
    downloadLabel: '官方下载',
    setupTitle: '可复现的开发环境',
    setupText: '本仓库的 Dev Container 配置会准备 Python、Node.js、Java、Go 和 Rust，安装项目依赖，并添加 SQLite 与 PostgreSQL 命令行客户端。它不会开放生产数据库或银行 API。',
    setupLink: '在 GitHub Codespaces 中打开此仓库',
    browserLimitsTitle: '执行与安全边界',
    browserLimitsText: '浏览器沙盒不等同于完整操作系统安装。Pyodide 将 CPython 编译为 WebAssembly，支持许多纯 Python 包及部分二进制包。WebContainers 主要面向 JavaScript、WebAssembly 和 Node.js 工作流。二者都不能被描述为通用原生 Java、Go、Rust 或 PostgreSQL 服务器。',
    workflowTitle: '实用学习顺序',
    workflowSteps: ['从 JavaScript 或 Python 开始，学习变量、函数、数据结构和测试。', '使用 SQLite 学习 SQL，再转向 PostgreSQL，练习连接、约束、事务和索引。', '使用 TypeScript 构建可靠的 API 契约和前端应用。', '学习 Java 或 Go，以开发后端服务和集成服务。', '掌握内存、并发和系统编程基础后，再学习 Rust。', '使用合成数据构建小型银行分类账，添加自动化测试并记录假设。'],
    securityTitle: '金融数据安全',
    securityText: '仅使用合成数据。不要将真实客户数据、支付凭据、API 密钥、私钥或生产连接字符串放入代码示例、浏览器沙盒、公共仓库或测试日志。本地演示不等于受监管的银行集成。',
    trackSummaries: ['用于金融分析、数据工程、自动化、风险研究和机器学习原型的通用语言。', '成熟的强类型运行时，广泛用于企业服务、交易处理和大型银行系统。', 'Web 平台的原生语言，用于交互式银行界面、仪表板和 Node.js 服务。', '为 JavaScript 添加静态类型，帮助维护可靠的 API 契约和大型前端代码库。', '适合网络服务、支付基础设施、并发处理和运维工具的编译型语言。', '适用于性能敏感组件，强调内存安全、可预测执行和并发。', '关系型数据查询语言。PostgreSQL 和 SQLite 提供执行 SQL 的数据库引擎。'],
    bankingUses: ['风险和投资组合分析、合成交易数据及 AML 研究原型。', '交易服务、集成层、批处理和企业银行平台。', '客户门户、金融仪表板和 API 客户端。', '类型化银行 API 客户端、数据模型和可靠 Web 应用。', '支付 API、事件驱动服务、对账工作进程和基础设施工具。', '低延迟分类账组件、解析器、加密及数据密集型服务。', '账户记录、对账、报告、审计查询和分析数据集。'],
  },
  es: {
    title: 'Laboratorio de lenguajes de programación y desarrollo',
    description: 'Guía para instalar, configurar y utilizar lenguajes de programación y bases de datos en banca, fintech, datos financieros e ingeniería de software.',
    kicker: 'HERRAMIENTAS DE DESARROLLO / 01',
    environmentsTitle: 'Elija dónde se ejecuta el código',
    environmentsIntro: 'Un sitio web no puede instalar silenciosamente compiladores nativos ni servidores de bases de datos en el equipo del visitante. Cada tarea necesita un entorno de ejecución real.',
    localTitle: 'Equipo local',
    localText: 'Instale los entornos oficiales en Windows, macOS o Linux y controle versiones, archivos, terminales y bases de datos locales.',
    cloudTitle: 'Contenedor de desarrollo en la nube',
    cloudText: 'Abra este repositorio en GitHub Codespaces o VS Code Dev Containers. La configuración instala las herramientas seleccionadas en un contenedor aislado.',
    browserTitle: 'Ejecución en el navegador',
    browserText: 'JavaScript y TypeScript funcionan en entornos compatibles con el navegador. Python puede ejecutarse mediante WebAssembly con Pyodide, sujeto a límites de paquetes y llamadas al sistema. Java, Go, Rust y un servidor de base de datos completo requieren un entorno local o remoto.',
    tracksTitle: 'Siete rutas de lenguajes y bases de datos',
    tracksIntro: 'Cada ruta incluye una fuente oficial, pasos de configuración, un comando de verificación y un pequeño ejemplo financiero.',
    purposeLabel: 'Entorno / requisito previo',
    installLabel: 'Instalación',
    verifyLabel: 'Verificar instalación',
    exampleLabel: 'Primer comando',
    bankingLabel: 'Aplicación bancaria',
    officialDocsLabel: 'Documentación oficial',
    downloadLabel: 'Descarga oficial',
    setupTitle: 'Un entorno de desarrollo reproducible',
    setupText: 'La configuración Dev Container prepara Python, Node.js, Java, Go y Rust, instala las dependencias del proyecto y añade clientes de línea de comandos para SQLite y PostgreSQL. No expone una base de datos de producción ni una API bancaria.',
    setupLink: 'Abrir este repositorio en GitHub Codespaces',
    browserLimitsTitle: 'Límites de ejecución y seguridad',
    browserLimitsText: 'Los entornos del navegador no equivalen a instalar un sistema operativo completo. Pyodide ejecuta CPython compilado a WebAssembly y admite muchos paquetes Python puros y algunos binarios seleccionados. WebContainers se centra en JavaScript, WebAssembly y flujos de trabajo compatibles con Node.js. Ninguno debe presentarse como un servidor nativo general de Java, Go, Rust o PostgreSQL.',
    workflowTitle: 'Secuencia práctica de aprendizaje',
    workflowSteps: ['Empiece con JavaScript o Python y aprenda variables, funciones, estructuras de datos y pruebas.', 'Aprenda SQL con SQLite y después pase a PostgreSQL para practicar uniones, restricciones, transacciones e índices.', 'Añada TypeScript para contratos API y aplicaciones web más fiables.', 'Aprenda Java o Go para servicios de backend e integración.', 'Explore Rust después de comprender memoria, concurrencia y fundamentos de programación de sistemas.', 'Construya un pequeño libro mayor bancario con datos sintéticos, pruebas automatizadas y supuestos documentados.'],
    securityTitle: 'Seguridad de los datos financieros',
    securityText: 'Utilice únicamente datos sintéticos. No incluya datos reales de clientes, credenciales de pago, secretos API, claves privadas ni cadenas de conexión de producción en ejemplos, sandboxes, repositorios públicos o registros de pruebas. Una demostración local no es una integración bancaria regulada.',
    trackSummaries: ['Lenguaje general para análisis financiero, ingeniería de datos, automatización, investigación de riesgos y prototipos de aprendizaje automático.', 'Entorno maduro y tipado para servicios empresariales, procesamiento de transacciones y grandes sistemas bancarios.', 'Lenguaje nativo de la web para interfaces bancarias interactivas, paneles y servicios Node.js.', 'Añade tipos estáticos a JavaScript y facilita contratos API y bases de código grandes más seguras.', 'Lenguaje compilado para servicios de red, infraestructura de pagos y procesamiento concurrente.', 'Lenguaje de sistemas para componentes sensibles al rendimiento, seguridad de memoria y concurrencia.', 'Lenguaje de consulta relacional. PostgreSQL y SQLite son motores de base de datos que ejecutan SQL.'],
    bankingUses: ['Análisis de riesgo y carteras, transacciones sintéticas y prototipos de investigación AML.', 'Servicios transaccionales, integración, procesos por lotes y plataformas bancarias empresariales.', 'Portales de clientes, paneles financieros y clientes API.', 'Clientes API bancarios tipados, modelos de datos y aplicaciones web fiables.', 'API de pagos, servicios orientados a eventos y herramientas de conciliación.', 'Componentes de libro mayor de baja latencia, criptografía y servicios intensivos en datos.', 'Registros de cuentas, conciliación, informes, auditoría y conjuntos de datos analíticos.'],
  },
  hi: {
    title: 'प्रोग्रामिंग भाषाएँ और डेवलपर प्रयोगशाला',
    description: 'बैंकिंग, फिनटेक, वित्तीय डेटा और सॉफ्टवेयर इंजीनियरिंग में प्रोग्रामिंग भाषाओं तथा डेटाबेस टूल्स को स्थापित और उपयोग करने की मार्गदर्शिका।',
    kicker: 'डेवलपर टूलचेन / 01',
    environmentsTitle: 'कोड चलाने का स्थान चुनें',
    environmentsIntro: 'वेबसाइट आगंतुक के कंप्यूटर पर बिना अनुमति स्थानीय कंपाइलर या डेटाबेस सर्वर स्थापित नहीं कर सकती। हर काम के लिए वास्तविक रनटाइम चाहिए।',
    localTitle: 'स्थानीय कंप्यूटर',
    localText: 'Windows, macOS या Linux पर आधिकारिक रनटाइम स्थापित करें और संस्करण, फाइलें, टर्मिनल तथा स्थानीय डेटाबेस नियंत्रित करें।',
    cloudTitle: 'क्लाउड डेवलपमेंट कंटेनर',
    cloudText: 'इस रिपॉजिटरी को GitHub Codespaces या VS Code Dev Containers में खोलें। रिपॉजिटरी कॉन्फ़िगरेशन अलग-थलग क्लाउड कंटेनर में चुने गए टूल इंस्टॉल करता है।',
    browserTitle: 'ब्राउज़र में निष्पादन',
    browserText: 'JavaScript और TypeScript ब्राउज़र-संगत वातावरण में चलते हैं। Python को Pyodide और WebAssembly से सीमित पैकेज तथा सिस्टम कॉल के साथ चलाया जा सकता है। Java, Go, Rust और पूर्ण डेटाबेस सर्वर के लिए स्थानीय या दूरस्थ रनटाइम चाहिए।',
    tracksTitle: 'भाषाओं और डेटाबेस के सात ट्रैक',
    tracksIntro: 'हर ट्रैक में आधिकारिक स्रोत, सेटअप चरण, इंस्टॉलेशन जाँच कमांड और वित्तीय क्षेत्र का छोटा उदाहरण है।',
    purposeLabel: 'रनटाइम / पूर्वापेक्षा',
    installLabel: 'इंस्टॉलेशन',
    verifyLabel: 'इंस्टॉलेशन जाँचें',
    exampleLabel: 'पहला कमांड',
    bankingLabel: 'बैंकिंग उपयोग',
    officialDocsLabel: 'आधिकारिक दस्तावेज़',
    downloadLabel: 'आधिकारिक डाउनलोड',
    setupTitle: 'दोहराने योग्य डेवलपमेंट वातावरण',
    setupText: 'इस रिपॉजिटरी का Dev Container Python, Node.js, Java, Go और Rust तैयार करता है, प्रोजेक्ट निर्भरताएँ इंस्टॉल करता है और SQLite तथा PostgreSQL कमांड-लाइन क्लाइंट जोड़ता है। यह उत्पादन डेटाबेस या बैंकिंग API उपलब्ध नहीं कराता।',
    setupLink: 'GitHub Codespaces में यह रिपॉजिटरी खोलें',
    browserLimitsTitle: 'निष्पादन और सुरक्षा सीमाएँ',
    browserLimitsText: 'ब्राउज़र सैंडबॉक्स पूर्ण ऑपरेटिंग सिस्टम इंस्टॉलेशन के बराबर नहीं हैं। Pyodide CPython को WebAssembly में चलाता है और कई शुद्ध Python पैकेज तथा कुछ चुने हुए बाइनरी पैकेज समर्थित करता है। WebContainers मुख्यतः JavaScript, WebAssembly और Node.js कार्यप्रवाह के लिए हैं। इनमें से कोई भी मूल Java, Go, Rust या PostgreSQL सर्वर का सामान्य विकल्प नहीं है।',
    workflowTitle: 'व्यावहारिक सीखने का क्रम',
    workflowSteps: ['JavaScript या Python से शुरू करें और वेरिएबल, फ़ंक्शन, डेटा संरचना तथा परीक्षण सीखें।', 'SQLite के साथ SQL सीखें, फिर PostgreSQL में जॉइन, बाधाएँ, ट्रांज़ैक्शन और इंडेक्स का अभ्यास करें।', 'विश्वसनीय API अनुबंध और वेब ऐप के लिए TypeScript जोड़ें।', 'बैकएंड और एकीकरण सेवाओं के लिए Java या Go सीखें।', 'मेमोरी, समवर्तीता और सिस्टम प्रोग्रामिंग समझने के बाद Rust सीखें।', 'कृत्रिम डेटा से छोटा बैंकिंग लेजर बनाएँ, स्वचालित परीक्षण जोड़ें और मान्यताएँ लिखें।'],
    securityTitle: 'वित्तीय डेटा सुरक्षा',
    securityText: 'केवल कृत्रिम डेटा का उपयोग करें। वास्तविक ग्राहक डेटा, भुगतान क्रेडेंशियल, API रहस्य, निजी कुंजी या उत्पादन कनेक्शन स्ट्रिंग को कोड उदाहरणों, ब्राउज़र सैंडबॉक्स, सार्वजनिक रिपॉजिटरी या परीक्षण लॉग में न रखें। स्थानीय डेमो विनियमित बैंकिंग एकीकरण नहीं है।',
    trackSummaries: ['वित्तीय विश्लेषण, डेटा इंजीनियरिंग, स्वचालन, जोखिम अनुसंधान और मशीन लर्निंग प्रोटोटाइप के लिए सामान्य भाषा।', 'एंटरप्राइज़ सेवाओं, लेनदेन प्रसंस्करण और बड़े बैंकिंग सिस्टम के लिए परिपक्व टाइप्ड रनटाइम।', 'इंटरैक्टिव बैंकिंग इंटरफेस, डैशबोर्ड और Node.js सेवाओं के लिए वेब की मूल भाषा।', 'JavaScript में स्थिर प्रकार जोड़ती है और सुरक्षित API अनुबंध तथा बड़े कोडबेस में मदद करती है।', 'नेटवर्क सेवाओं, भुगतान अवसंरचना और समवर्ती प्रसंस्करण के लिए कंपाइल्ड भाषा।', 'प्रदर्शन-संवेदनशील घटकों में मेमोरी सुरक्षा और समवर्तीता के लिए सिस्टम भाषा।', 'रिलेशनल डेटा की क्वेरी भाषा। PostgreSQL और SQLite SQL चलाने वाले डेटाबेस इंजन हैं।'],
    bankingUses: ['जोखिम और पोर्टफोलियो विश्लेषण, कृत्रिम लेनदेन डेटा और AML शोध प्रोटोटाइप।', 'लेनदेन सेवाएँ, एकीकरण, बैच प्रोसेसिंग और एंटरप्राइज़ बैंकिंग प्लेटफ़ॉर्म।', 'ग्राहक पोर्टल, वित्तीय डैशबोर्ड और API क्लाइंट।', 'टाइप्ड बैंकिंग API क्लाइंट, डेटा मॉडल और भरोसेमंद वेब ऐप।', 'भुगतान API, इवेंट-आधारित सेवाएँ और मिलान उपकरण।', 'कम विलंबता वाले लेजर घटक, क्रिप्टोग्राफी और डेटा-गहन सेवाएँ।', 'खाता रिकॉर्ड, मिलान, रिपोर्टिंग, ऑडिट और विश्लेषणात्मक डेटासेट।'],
  },
  fr: {
    title: 'Laboratoire des langages et outils de développement',
    description: 'Guide pour installer, configurer et utiliser les langages de programmation et les bases de données dans la banque, la fintech et l’ingénierie logicielle.',
    kicker: 'CHAÎNE D’OUTILS / 01',
    environmentsTitle: 'Choisir où le code s’exécute',
    environmentsIntro: 'Un site web ne peut pas installer silencieusement des compilateurs natifs ou des serveurs de base de données sur l’ordinateur du visiteur. Chaque tâche nécessite un environnement réel.',
    localTitle: 'Poste local',
    localText: 'Installez les environnements officiels sur Windows, macOS ou Linux et gérez les versions, fichiers, terminaux et bases locales.',
    cloudTitle: 'Conteneur de développement cloud',
    cloudText: 'Ouvrez ce dépôt dans GitHub Codespaces ou VS Code Dev Containers. La configuration installe les outils sélectionnés dans un conteneur cloud isolé.',
    browserTitle: 'Exécution dans le navigateur',
    browserText: 'JavaScript et TypeScript fonctionnent dans des environnements compatibles avec le navigateur. Python peut s’exécuter via WebAssembly avec Pyodide, sous réserve de limites de paquets et d’appels système. Java, Go, Rust et un serveur de base de données complet nécessitent un environnement local ou distant.',
    tracksTitle: 'Sept parcours de langages et bases de données',
    tracksIntro: 'Chaque parcours comprend une source officielle, des étapes de configuration, une commande de vérification et un petit exemple financier.',
    purposeLabel: 'Environnement / prérequis',
    installLabel: 'Installation',
    verifyLabel: 'Vérifier l’installation',
    exampleLabel: 'Première commande',
    bankingLabel: 'Application bancaire',
    officialDocsLabel: 'Documentation officielle',
    downloadLabel: 'Téléchargement officiel',
    setupTitle: 'Un environnement reproductible',
    setupText: 'La configuration Dev Container prépare Python, Node.js, Java, Go et Rust, installe les dépendances du projet et ajoute les clients en ligne de commande SQLite et PostgreSQL. Elle ne donne accès à aucune base de production ni API bancaire.',
    setupLink: 'Ouvrir ce dépôt dans GitHub Codespaces',
    browserLimitsTitle: 'Limites d’exécution et de sécurité',
    browserLimitsText: 'Les bacs à sable du navigateur ne remplacent pas une installation complète du système. Pyodide exécute CPython compilé en WebAssembly et prend en charge de nombreux paquets Python purs et certains paquets binaires. WebContainers cible JavaScript, WebAssembly et les flux Node.js. Aucun des deux ne constitue un serveur natif général pour Java, Go, Rust ou PostgreSQL.',
    workflowTitle: 'Parcours d’apprentissage pratique',
    workflowSteps: ['Commencez par JavaScript ou Python et apprenez variables, fonctions, structures de données et tests.', 'Apprenez SQL avec SQLite, puis passez à PostgreSQL pour pratiquer jointures, contraintes, transactions et index.', 'Ajoutez TypeScript pour des contrats API et des applications web plus fiables.', 'Apprenez Java ou Go pour les services backend et les intégrations.', 'Explorez Rust après avoir compris mémoire, concurrence et programmation système.', 'Construisez un petit grand livre bancaire avec des données synthétiques, des tests automatisés et des hypothèses documentées.'],
    securityTitle: 'Sécurité des données financières',
    securityText: 'Utilisez uniquement des données synthétiques. Ne placez jamais de données clients réelles, identifiants de paiement, secrets API, clés privées ou chaînes de connexion de production dans des exemples, bacs à sable, dépôts publics ou journaux de test. Une démonstration locale n’est pas une intégration bancaire réglementée.',
    trackSummaries: ['Langage généraliste pour analyse financière, ingénierie des données, automatisation, recherche sur les risques et prototypes ML.', 'Environnement mature et fortement typé pour services d’entreprise, traitement des transactions et grands systèmes bancaires.', 'Langage natif du Web pour interfaces bancaires interactives, tableaux de bord et services Node.js.', 'Ajoute des types statiques à JavaScript et facilite les contrats API et les grandes bases de code.', 'Langage compilé pour services réseau, infrastructure de paiement et traitement concurrent.', 'Langage système pour composants sensibles aux performances, sûreté mémoire et concurrence.', 'Langage de requête relationnel. PostgreSQL et SQLite sont les moteurs qui exécutent SQL.'],
    bankingUses: ['Analyse des risques et portefeuilles, transactions synthétiques et prototypes de recherche AML.', 'Services transactionnels, intégration, traitements par lots et plateformes bancaires.', 'Portails clients, tableaux de bord financiers et clients API.', 'Clients API bancaires typés, modèles de données et applications web fiables.', 'API de paiement, services événementiels et outils de rapprochement.', 'Composants de grand livre à faible latence, cryptographie et services intensifs en données.', 'Comptes, rapprochement, rapports, audit et jeux de données analytiques.'],
  },
};

const localizedSetup: Record<LocaleCode, Pick<DeveloperLabCopy, 'languageKind' | 'databaseKind' | 'trackPrerequisites' | 'installSteps'>> = {
  en: {
    languageKind: 'LANGUAGE', databaseKind: 'DATABASE',
    trackPrerequisites: ['Python interpreter and pip', 'JDK with compiler and runtime; Maven or Gradle when needed', 'Node.js runtime and npm', 'Node.js and a project-local TypeScript compiler', 'Go compiler and module toolchain', 'rustup, rustc compiler and Cargo', 'A database engine; SQL is a query language, not a standalone runtime'],
    installSteps: [
      ['Download the installer for your operating system from python.org.', 'On Windows, enable Add Python to PATH, then create a virtual environment with python -m venv .venv.'],
      ['Install a supported JDK distribution.', 'Set JAVA_HOME if needed; add Maven or Gradle when the project requires a build tool.'],
      ['Install the current Node.js LTS release or use a version manager.', 'Use npm ci to install the exact dependencies recorded in a project lockfile.'],
      ['Install Node.js first.', 'Add TypeScript to the project with npm install --save-dev typescript.'],
      ['Install the official package for Windows, macOS or Linux.', 'Ensure the Go installation directory is on PATH, then reopen the terminal.'],
      ['Run the official rustup installer for your operating system.', 'On Windows, install Visual Studio C++ Build Tools if the installer requests them.'],
      ['Install PostgreSQL for a full local database server.', 'For lightweight exercises, install SQLite and use a local database file.'],
    ],
  },
  fa: {
    languageKind: 'زبان برنامه‌نویسی', databaseKind: 'پایگاه داده',
    trackPrerequisites: ['مفسر Python و ابزار pip', 'کیت توسعه JDK شامل کامپایلر و محیط اجرا، به‌همراه Maven یا Gradle در صورت نیاز', 'محیط اجرای Node.js و ابزار npm', 'Node.js و کامپایلر TypeScript در سطح پروژه', 'کامپایلر Go و ابزار مدیریت ماژول‌ها', 'مدیر ابزار rustup، کامپایلر rustc و ابزار Cargo', 'موتور پایگاه داده. SQL زبان پرس‌وجو است و به‌تنهایی محیط اجرا ندارد'],
    installSteps: [
      ['نصب‌کننده متناسب با سیستم‌عامل را از وب‌سایت رسمی Python دریافت کنید.', 'در ویندوز گزینه افزودن Python به PATH را فعال کنید و محیط مجازی بسازید: python -m venv .venv'],
      ['یک نسخه پشتیبانی‌شده از JDK را نصب کنید.', 'در صورت نیاز JAVA_HOME را تنظیم و ابزار Maven یا Gradle را اضافه کنید.'],
      ['نسخه LTS از Node.js را نصب کنید یا از مدیر نسخه استفاده کنید.', 'برای نصب دقیق وابستگی‌های پروژه از npm ci استفاده کنید.'],
      ['ابتدا Node.js را نصب کنید.', 'TypeScript را به وابستگی‌های همان پروژه اضافه کنید: npm install --save-dev typescript'],
      ['بسته رسمی Go متناسب با ویندوز، مک یا لینوکس را نصب کنید.', 'مسیر نصب Go را به PATH اضافه کنید و ترمینال را دوباره باز کنید.'],
      ['نصب‌کننده رسمی rustup را برای سیستم‌عامل خود اجرا کنید.', 'در ویندوز، اگر نصب‌کننده درخواست کرد ابزارهای ساخت C++ ویژوال استودیو را نصب کنید.'],
      ['برای سرور محلی کامل، PostgreSQL را نصب کنید.', 'برای تمرین‌های سبک، SQLite را نصب و از یک فایل پایگاه داده محلی استفاده کنید.'],
    ],
  },
  ar: {
    languageKind: 'لغة برمجة', databaseKind: 'قاعدة بيانات',
    trackPrerequisites: ['مفسر Python ومدير الحزم pip', 'مجموعة JDK مع المترجم وبيئة التشغيل؛ وMaven أو Gradle عند الحاجة', 'بيئة Node.js ومدير الحزم npm', 'Node.js ومترجم TypeScript خاص بالمشروع', 'مترجم Go وأدوات الوحدات', 'مدير الأدوات rustup والمترجم rustc وCargo', 'محرك قاعدة بيانات؛ SQL لغة استعلام وليست بيئة تشغيل مستقلة'],
    installSteps: [
      ['نزّل أداة التثبيت المناسبة لنظام التشغيل من موقع Python الرسمي.', 'في Windows فعّل إضافة Python إلى PATH، ثم أنشئ بيئة افتراضية بالأمر python -m venv .venv.'],
      ['ثبّت إصداراً مدعوماً من JDK.', 'اضبط JAVA_HOME عند الحاجة وأضف Maven أو Gradle إذا تطلب المشروع أداة بناء.'],
      ['ثبّت إصدار Node.js LTS أو استخدم مدير إصدارات.', 'استخدم npm ci لتثبيت التبعيات المطابقة لملف القفل.'],
      ['ثبّت Node.js أولاً.', 'أضف TypeScript إلى تبعيات المشروع باستخدام npm install --save-dev typescript.'],
      ['ثبّت الحزمة الرسمية المناسبة لـ Windows أو macOS أو Linux.', 'أضف مجلد Go إلى PATH ثم أعد فتح الطرفية.'],
      ['شغّل مثبت rustup الرسمي لنظام التشغيل.', 'في Windows ثبّت أدوات Visual Studio C++ إذا طلبها المثبت.'],
      ['ثبّت PostgreSQL للحصول على خادم قاعدة بيانات محلي كامل.', 'للتدريبات الخفيفة ثبّت SQLite واستخدم ملف قاعدة بيانات محلياً.'],
    ],
  },
  'zh-cn': {
    languageKind: '编程语言', databaseKind: '数据库',
    trackPrerequisites: ['Python 解释器和 pip', '包含编译器与运行时的 JDK；按需使用 Maven 或 Gradle', 'Node.js 运行时和 npm', 'Node.js 以及项目本地 TypeScript 编译器', 'Go 编译器和模块工具链', 'rustup 工具链管理器、rustc 编译器和 Cargo', '数据库引擎；SQL 是查询语言，不是独立运行时'],
    installSteps: [
      ['从 Python 官网下载适用于操作系统的安装程序。', 'Windows 安装时启用添加到 PATH，并使用 python -m venv .venv 创建虚拟环境。'],
      ['安装受支持的 JDK 发行版。', '必要时设置 JAVA_HOME；项目需要时再安装 Maven 或 Gradle。'],
      ['安装当前 Node.js LTS 版本，或使用版本管理器。', '使用 npm ci 安装锁文件中记录的精确依赖。'],
      ['先安装 Node.js。', '使用 npm install --save-dev typescript 将 TypeScript 添加到项目。'],
      ['从 Go 官方网站安装适用于 Windows、macOS 或 Linux 的软件包。', '将 Go 安装目录加入 PATH，然后重新打开终端。'],
      ['运行适用于操作系统的官方 rustup 安装程序。', 'Windows 如有提示，请安装 Visual Studio C++ Build Tools。'],
      ['如需完整本地数据库服务器，请安装 PostgreSQL。', '轻量练习可安装 SQLite 并使用本地数据库文件。'],
    ],
  },
  es: {
    languageKind: 'LENGUAJE', databaseKind: 'BASE DE DATOS',
    trackPrerequisites: ['Intérprete de Python y pip', 'JDK con compilador y entorno de ejecución; Maven o Gradle cuando sea necesario', 'Entorno Node.js y npm', 'Node.js y compilador TypeScript instalado en el proyecto', 'Compilador Go y herramientas de módulos', 'rustup, compilador rustc y Cargo', 'Un motor de base de datos; SQL es un lenguaje de consulta, no un entorno autónomo'],
    installSteps: [
      ['Descargue el instalador de su sistema operativo desde el sitio oficial de Python.', 'En Windows active la opción para añadir Python a PATH y cree un entorno virtual con python -m venv .venv.'],
      ['Instale una distribución JDK compatible.', 'Configure JAVA_HOME si hace falta y añada Maven o Gradle cuando el proyecto lo requiera.'],
      ['Instale la versión LTS actual de Node.js o utilice un gestor de versiones.', 'Ejecute npm ci para instalar las dependencias exactas del archivo de bloqueo.'],
      ['Instale primero Node.js.', 'Añada TypeScript al proyecto con npm install --save-dev typescript.'],
      ['Instale el paquete oficial para Windows, macOS o Linux.', 'Añada el directorio de Go a PATH y vuelva a abrir el terminal.'],
      ['Ejecute el instalador oficial de rustup para su sistema operativo.', 'En Windows instale Visual Studio C++ Build Tools si el instalador lo solicita.'],
      ['Instale PostgreSQL para disponer de un servidor local completo.', 'Para ejercicios ligeros, instale SQLite y utilice un archivo de base de datos local.'],
    ],
  },
  hi: {
    languageKind: 'प्रोग्रामिंग भाषा', databaseKind: 'डेटाबेस',
    trackPrerequisites: ['Python इंटरप्रेटर और pip', 'कंपाइलर तथा रनटाइम वाला JDK; आवश्यकता पर Maven या Gradle', 'Node.js रनटाइम और npm', 'Node.js तथा प्रोजेक्ट-स्थानीय TypeScript कंपाइलर', 'Go कंपाइलर और मॉड्यूल टूलचेन', 'rustup, rustc कंपाइलर और Cargo', 'डेटाबेस इंजन; SQL क्वेरी भाषा है, स्वतंत्र रनटाइम नहीं'],
    installSteps: [
      ['Python की आधिकारिक वेबसाइट से अपने ऑपरेटिंग सिस्टम का इंस्टॉलर डाउनलोड करें।', 'Windows में Add Python to PATH सक्षम करें और python -m venv .venv से वर्चुअल वातावरण बनाएँ।'],
      ['समर्थित JDK संस्करण इंस्टॉल करें।', 'ज़रूरत होने पर JAVA_HOME सेट करें और प्रोजेक्ट के अनुसार Maven या Gradle जोड़ें।'],
      ['Node.js का वर्तमान LTS संस्करण इंस्टॉल करें या संस्करण प्रबंधक उपयोग करें।', 'लॉकफाइल के अनुसार निर्भरताएँ इंस्टॉल करने के लिए npm ci चलाएँ।'],
      ['पहले Node.js इंस्टॉल करें।', 'npm install --save-dev typescript से TypeScript को प्रोजेक्ट में जोड़ें।'],
      ['Windows, macOS या Linux के लिए आधिकारिक Go पैकेज इंस्टॉल करें।', 'Go इंस्टॉलेशन फ़ोल्डर को PATH में जोड़ें और टर्मिनल दोबारा खोलें।'],
      ['अपने ऑपरेटिंग सिस्टम के लिए आधिकारिक rustup इंस्टॉलर चलाएँ।', 'Windows पर माँगे जाने पर Visual Studio C++ Build Tools इंस्टॉल करें।'],
      ['पूर्ण स्थानीय डेटाबेस सर्वर के लिए PostgreSQL इंस्टॉल करें।', 'हल्के अभ्यास के लिए SQLite इंस्टॉल करें और स्थानीय डेटाबेस फ़ाइल उपयोग करें।'],
    ],
  },
  fr: {
    languageKind: 'LANGAGE', databaseKind: 'BASE DE DONNÉES',
    trackPrerequisites: ['Interpréteur Python et pip', 'JDK avec compilateur et environnement d’exécution ; Maven ou Gradle si nécessaire', 'Environnement Node.js et npm', 'Node.js et compilateur TypeScript installé dans le projet', 'Compilateur Go et outils de modules', 'rustup, compilateur rustc et Cargo', 'Un moteur de base de données ; SQL est un langage de requête, pas un environnement autonome'],
    installSteps: [
      ['Téléchargez l’installateur adapté à votre système depuis le site officiel de Python.', 'Sous Windows, activez l’ajout de Python au PATH et créez un environnement virtuel avec python -m venv .venv.'],
      ['Installez une distribution JDK prise en charge.', 'Configurez JAVA_HOME si nécessaire et ajoutez Maven ou Gradle selon les besoins du projet.'],
      ['Installez la version LTS actuelle de Node.js ou utilisez un gestionnaire de versions.', 'Lancez npm ci pour installer les dépendances exactes du fichier de verrouillage.'],
      ['Installez d’abord Node.js.', 'Ajoutez TypeScript au projet avec npm install --save-dev typescript.'],
      ['Installez le paquet officiel adapté à Windows, macOS ou Linux.', 'Ajoutez le répertoire Go au PATH puis rouvrez le terminal.'],
      ['Exécutez l’installateur officiel rustup pour votre système.', 'Sous Windows, installez les outils Visual Studio C++ si l’installateur le demande.'],
      ['Installez PostgreSQL pour disposer d’un serveur local complet.', 'Pour des exercices légers, installez SQLite et utilisez un fichier de base de données local.'],
    ],
  },
};

export function getDeveloperLabCopy(locale: string): DeveloperLabCopy {
  const key = locale as LocaleCode;
  const pageCopy = copy[key] ?? copy.en;
  const setupCopy = localizedSetup[key] ?? localizedSetup.en;
  return { ...pageCopy, ...setupCopy };
}
