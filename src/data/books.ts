export interface BankingBook {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  year: number;
  publisher: string;
  isbn: string;
  cover: string;
  description: string;
  descriptionFa: string;
  themes: string[];
  readingLevel: 'introductory' | 'intermediate' | 'advanced';
  format: 'memoir' | 'biography' | 'history' | 'crisis' | 'practice';
  sourceUrl: string;
  sourceLabel: string;
  pdfUrl?: string;
  pdfLabel?: string;
  freeReadUrl?: string;
}

export const bankingBooks: BankingBook[] = [
  {
    id: 'random-reminiscences-rockefeller', title: 'Random Reminiscences of Men and Events', author: 'John D. Rockefeller', year: 1909, publisher: 'Doubleday, Page & Company', isbn: '9781406500181',
    cover: 'https://covers.openlibrary.org/b/isbn/9781406500181-M.jpg',
    description: 'Rockefeller’s own account of business partners, Standard Oil, negotiation, operating discipline and philanthropy. Read it as a primary source and compare his self-presentation with independent histories.',
    descriptionFa: 'روایت دست‌اول راکفلر از شرکای تجاری، استاندارد اویل، مذاکره، انضباط مدیریتی و فعالیت‌های خیریه. این کتاب را به‌عنوان منبع اولیه بخوانید و روایت او را با تاریخ‌نگاری مستقل مقایسه کنید.',
    themes: ['Rockefeller', 'Standard Oil', 'Memoir', 'Business history'], readingLevel: 'intermediate', format: 'memoir',
    sourceUrl: 'https://www.gutenberg.org/ebooks/17090', sourceLabel: 'Project Gutenberg · Read free',
    pdfUrl: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Random_reminiscences_of_men_and_events_%28IA_randomreminiscen00rock%29.pdf', pdfLabel: 'Public-domain PDF',
    freeReadUrl: 'https://www.gutenberg.org/cache/epub/17090/pg17090-images.html'
  },
  {
    id: 'titan-rockefeller', title: 'Titan: The Life of John D. Rockefeller, Sr.', author: 'Ron Chernow', year: 1998, publisher: 'Random House', isbn: '9781400077304',
    cover: 'https://covers.openlibrary.org/b/isbn/9781400077304-M.jpg',
    description: 'A major archival biography of Rockefeller, Standard Oil and the construction of industrial-scale corporate power. Particularly useful for understanding monopoly strategy, vertical integration, governance and philanthropy.',
    descriptionFa: 'زندگی‌نامه‌ای مستند بر پایه آرشیوهای شخصی راکفلر و تاریخ استاندارد اویل. برای فهم انحصار، یکپارچگی عمودی، قدرت بنگاه و نسبت ثروت با فعالیت خیریه اهمیت دارد.',
    themes: ['Rockefeller', 'Standard Oil', 'Monopoly', 'Corporate strategy'], readingLevel: 'advanced', format: 'biography',
    sourceUrl: 'https://ronchernow.com/titan/', sourceLabel: 'Author’s official book page'
  },
  {
    id: 'house-of-rothschild-vol1', title: 'The House of Rothschild, Volume I', subtitle: 'Money’s Prophets, 1798–1848', author: 'Niall Ferguson', year: 1998, publisher: 'Penguin', isbn: '9780140240849',
    cover: 'https://covers.openlibrary.org/b/isbn/9780140240849-M.jpg',
    description: 'A deeply researched history of the Rothschild family’s rise, cross-border information networks, sovereign finance, political relationships and the early architecture of international banking.',
    descriptionFa: 'پژوهشی تاریخی درباره صعود خاندان روتشیلد، شبکه اطلاعات فرامرزی، تأمین مالی دولت‌ها، روابط سیاسی و شکل‌گیری بانکداری بین‌المللی.',
    themes: ['Rothschild', 'Private banking', 'Sovereign finance', 'European history'], readingLevel: 'advanced', format: 'history',
    sourceUrl: 'https://www.niallferguson.com/the-house-of-rothschild-vol-1', sourceLabel: 'Author’s official book page'
  },
  {
    id: 'house-of-rothschild-vol2', title: 'The House of Rothschild, Volume II', subtitle: 'The World’s Banker, 1849–1999', author: 'Niall Ferguson', year: 1999, publisher: 'Penguin', isbn: '9780140286625',
    cover: 'https://covers.openlibrary.org/b/isbn/9780140286625-M.jpg',
    description: 'The second volume follows the dynasty through wars, sovereign lending, industrial change and the shift of financial influence from London toward New York.',
    descriptionFa: 'جلد دوم سرگذشت خاندان را در جنگ‌ها، وام‌دهی حاکمیتی، تحولات صنعتی و انتقال مرکز ثقل مالی از لندن به نیویورک دنبال می‌کند.',
    themes: ['Rothschild', 'International banking', 'Sovereign debt', 'Financial power'], readingLevel: 'advanced', format: 'history',
    sourceUrl: 'https://www.niallferguson.com/the-house-of-rothschild-vol-2', sourceLabel: 'Author’s official book page'
  },
  {
    id: 'house-of-morgan', title: 'The House of Morgan', subtitle: 'An American Banking Dynasty and the Rise of Modern Finance', author: 'Ron Chernow', year: 1990, publisher: 'Grove Atlantic', isbn: '9780802144652',
    cover: 'https://covers.openlibrary.org/b/isbn/9780802144652-M.jpg',
    description: 'A landmark history of the Morgan banking network, from private partnership and merchant banking to securities underwriting, crisis intervention and the modern financial system.',
    descriptionFa: 'تاریخ شاخص شبکه بانکی مورگان، از مشارکت خصوصی و بانکداری تجاری تا پذیره‌نویسی اوراق بهادار، مداخله در بحران و شکل‌گیری نظام مالی مدرن.',
    themes: ['J.P. Morgan', 'Investment banking', 'Wall Street', 'Financial crises'], readingLevel: 'advanced', format: 'history',
    sourceUrl: 'https://groveatlantic.com/book/the-house-of-morgan/', sourceLabel: 'Publisher’s official book page'
  },
  {
    id: 'the-warburgs', title: 'The Warburgs', subtitle: 'The Twentieth-Century Banking Dynasty', author: 'Ron Chernow', year: 1993, publisher: 'Vintage', isbn: '9780525431831',
    cover: 'https://covers.openlibrary.org/b/isbn/9780525431831-M.jpg',
    description: 'A family history spanning German and American finance, merchant banking, central banking, philanthropy and the political shocks of twentieth-century Europe.',
    descriptionFa: 'تاریخ یک خاندان بانکدار آلمانی-آمریکایی و پیوندهای آن با بانکداری تجاری، بانکداری مرکزی، امور خیریه و دگرگونی‌های سیاسی اروپا در قرن بیستم.',
    themes: ['Warburg family', 'Merchant banking', 'Central banking', 'European finance'], readingLevel: 'advanced', format: 'biography',
    sourceUrl: 'https://ronchernow.com/the-warburgs/', sourceLabel: 'Author’s official book page'
  },
  {
    id: 'lords-of-finance', title: 'Lords of Finance', subtitle: 'The Bankers Who Broke the World', author: 'Liaquat Ahamed', year: 2009, publisher: 'Penguin Press', isbn: '9780143116806',
    cover: 'https://covers.openlibrary.org/b/isbn/9780143116806-M.jpg',
    description: 'Pulitzer-winning account of four central bankers and the policy decisions, gold-standard constraints and international tensions surrounding the Great Depression.',
    descriptionFa: 'روایت برنده پولیتزر از چهار رئیس بانک مرکزی و تصمیم‌های سیاستی، محدودیت‌های پایه طلا و تنش‌های بین‌المللی منتهی به رکود بزرگ.',
    themes: ['Central bankers', 'Great Depression', 'Gold standard', 'Monetary policy'], readingLevel: 'advanced', format: 'history',
    sourceUrl: 'https://www.penguinrandomhouse.com/books/297027/lords-of-finance-by-liaquat-ahamed/', sourceLabel: 'Publisher’s official book page'
  },
  {
    id: 'the-ascent-of-money', title: 'The Ascent of Money', subtitle: 'A Financial History of the World', author: 'Niall Ferguson', year: 2008, publisher: 'Penguin', isbn: '9780143116172',
    cover: 'https://covers.openlibrary.org/b/isbn/9780143116172-M.jpg',
    description: 'A narrative introduction to the evolution of credit, bonds, banking, insurance, equities, housing finance and financial crises across centuries.',
    descriptionFa: 'مقدمه‌ای روایی بر تحول اعتبار، اوراق قرضه، بانکداری، بیمه، سهام، تأمین مالی مسکن و بحران‌های مالی در طول چند قرن.',
    themes: ['Financial history', 'Banking', 'Credit', 'Capital markets'], readingLevel: 'intermediate', format: 'history',
    sourceUrl: 'https://www.penguinrandomhouse.com/', sourceLabel: 'Publisher catalogue'
  },
  {
    id: 'the-cash-nexus', title: 'The Cash Nexus', subtitle: 'Money and Power in the Modern World, 1700–2000', author: 'Niall Ferguson', year: 2001, publisher: 'Penguin', isbn: '9780465023264',
    cover: 'https://covers.openlibrary.org/b/isbn/9780465023264-M.jpg',
    description: 'An argument-driven history of the relationship between state power, taxation, public debt, war and the development of financial institutions.',
    descriptionFa: 'تحلیلی تاریخی از رابطه قدرت دولت، مالیات، بدهی عمومی، جنگ و تحول نهادهای مالی.',
    themes: ['Public finance', 'Sovereign debt', 'Political economy', 'Financial history'], readingLevel: 'advanced', format: 'history',
    sourceUrl: 'https://www.rothschildarchive.org/materials/ar2001.pdf', sourceLabel: 'Related author lecture hosted by Rothschild Archive'
  },
  {
    id: 'the-great-crash-1929', title: 'The Great Crash 1929', author: 'John Kenneth Galbraith', year: 1955, publisher: 'Houghton Mifflin', isbn: '9780395924958',
    cover: 'https://covers.openlibrary.org/b/isbn/9780395924958-M.jpg',
    description: 'A concise classic on leverage, speculation, market psychology, financial institutions and the mechanisms that amplified the 1929 crash.',
    descriptionFa: 'کتابی کلاسیک و نسبتاً موجز درباره اهرم مالی، سفته‌بازی، روان‌شناسی بازار، نهادهای مالی و سازوکارهای تشدید سقوط ۱۹۲۹.',
    themes: ['1929 crash', 'Market bubbles', 'Leverage', 'Financial regulation'], readingLevel: 'intermediate', format: 'crisis',
    sourceUrl: 'https://www.penguinrandomhouse.com/', sourceLabel: 'Publisher catalogue'
  },
  {
    id: 'manias-panics-crashes', title: 'Manias, Panics, and Crashes', subtitle: 'A History of Financial Crises', author: 'Charles P. Kindleberger and Robert Z. Aliber', year: 1978, publisher: 'Palgrave Macmillan', isbn: '9781137525758',
    cover: 'https://covers.openlibrary.org/b/isbn/9781137525758-M.jpg',
    description: 'A comparative framework for understanding credit booms, speculative manias, distress, lender-of-last-resort responses and crisis transmission.',
    descriptionFa: 'چارچوبی تطبیقی برای فهم رونق اعتباری، حباب‌های سفته‌بازانه، هراس مالی، نقش وام‌دهنده نهایی و سرایت بحران.',
    themes: ['Financial crises', 'Credit cycles', 'Lender of last resort', 'Systemic risk'], readingLevel: 'advanced', format: 'crisis',
    sourceUrl: 'https://link.springer.com/book/10.1007/978-1-137-52576-7', sourceLabel: 'Publisher’s official book page'
  },
  {
    id: 'too-big-to-fail', title: 'Too Big to Fail', subtitle: 'The Inside Story of How Wall Street and Washington Fought to Save the Financial System', author: 'Andrew Ross Sorkin', year: 2009, publisher: 'Viking', isbn: '9780143118245',
    cover: 'https://covers.openlibrary.org/b/isbn/9780143118245-M.jpg',
    description: 'A detailed narrative of the 2008 crisis response, institutional interdependence, emergency decision-making and the political economy of bailouts.',
    descriptionFa: 'روایتی جزئی از واکنش به بحران ۲۰۰۸، وابستگی متقابل نهادها، تصمیم‌گیری اضطراری و اقتصاد سیاسی نجات بانک‌ها.',
    themes: ['2008 crisis', 'Systemic banks', 'Bank bailouts', 'Crisis management'], readingLevel: 'intermediate', format: 'crisis',
    sourceUrl: 'https://books.google.com/books?q=Too+Big+to+Fail+Andrew+Ross+Sorkin', sourceLabel: 'Bibliographic record and editions'
  },
  {
    id: 'when-genius-failed', title: 'When Genius Failed', subtitle: 'The Rise and Fall of Long-Term Capital Management', author: 'Roger Lowenstein', year: 2000, publisher: 'Random House', isbn: '9781588367670',
    cover: 'https://covers.openlibrary.org/b/isbn/9781588367670-M.jpg',
    description: 'A case study in leverage, derivatives, model risk, liquidity spirals and the limits of sophisticated quantitative finance.',
    descriptionFa: 'مطالعه موردی درباره اهرم مالی، مشتقات، ریسک مدل، مارپیچ نقدشوندگی و محدودیت‌های مالی کمی پیچیده.',
    themes: ['LTCM', 'Model risk', 'Derivatives', 'Liquidity risk'], readingLevel: 'intermediate', format: 'crisis',
    sourceUrl: 'https://books.google.com/books?q=When+Genius+Failed+Roger+Lowenstein', sourceLabel: 'Bibliographic record and editions'
  },
  {
    id: 'liars-poker', title: 'Liar’s Poker', subtitle: 'Rising Through the Wreckage on Wall Street', author: 'Michael Lewis', year: 1989, publisher: 'W. W. Norton', isbn: '9780393338690',
    cover: 'https://covers.openlibrary.org/b/isbn/9780393338690-M.jpg',
    description: 'An insider account of Salomon Brothers and the incentives, sales culture, securitization and risk-taking that shaped Wall Street in the 1980s.',
    descriptionFa: 'روایت درون‌سازمانی از سالومون برادرز و مشوق‌ها، فرهنگ فروش، اوراق بهادارسازی و ریسک‌پذیری وال‌استریت در دهه ۱۹۸۰.',
    themes: ['Investment banking', 'Wall Street culture', 'Securitization', 'Sales and trading'], readingLevel: 'intermediate', format: 'memoir',
    sourceUrl: 'https://wwnorton.com/books/9780393338690', sourceLabel: 'Publisher’s official book page'
  },
  {
    id: 'the-partnership-goldman', title: 'The Partnership', subtitle: 'The Making of Goldman Sachs', author: 'Charles D. Ellis', year: 2008, publisher: 'Penguin Press', isbn: '9781591840717',
    cover: 'https://covers.openlibrary.org/b/isbn/9781591840717-M.jpg',
    description: 'A corporate history of Goldman Sachs, partnership governance, client relationships, talent systems and the evolution of a leading investment bank.',
    descriptionFa: 'تاریخ شرکتی گلدمن ساکس با تمرکز بر حاکمیت مشارکتی، روابط مشتری، نظام جذب و نگهداشت استعداد و تحول یک بانک سرمایه‌گذاری بزرگ.',
    themes: ['Goldman Sachs', 'Investment banking', 'Partnership model', 'Corporate governance'], readingLevel: 'advanced', format: 'history',
    sourceUrl: 'https://books.google.com/books?q=The+Partnership+Charles+D+Ellis', sourceLabel: 'Bibliographic record and editions'
  },
  {
    id: 'the-custodian-of-trust', title: 'The Custodian of Trust', subtitle: 'A Banker’s Memoir', author: 'Rajnish Kumar', year: 2021, publisher: 'Penguin Random House India', isbn: '9780670095773',
    cover: 'https://covers.openlibrary.org/b/isbn/9780670095773-M.jpg',
    description: 'Memoir of the former State Bank of India chairman, covering public-sector banking, non-performing assets, governance, resolution work and leadership under pressure.',
    descriptionFa: 'خاطرات رئیس پیشین بانک دولتی هند درباره بانکداری دولتی، مطالبات غیرجاری، حاکمیت، حل‌وفصل بحران و رهبری در شرایط فشار.',
    themes: ['Bank CEO memoir', 'SBI', 'NPL resolution', 'Bank leadership'], readingLevel: 'intermediate', format: 'memoir',
    sourceUrl: 'https://www.penguin.co.in/book/the-custodian-of-trust/', sourceLabel: 'Publisher’s official book page'
  },
  {
    id: 'courage-to-act', title: 'The Courage to Act', subtitle: 'A Memoir of a Crisis and Its Aftermath', author: 'Ben S. Bernanke', year: 2015, publisher: 'W. W. Norton', isbn: '9780393353990',
    cover: 'https://covers.openlibrary.org/b/isbn/9780393353990-M.jpg',
    description: 'Firsthand account by the former Federal Reserve chair of the 2008 crisis, emergency lending, monetary policy and the institutional trade-offs of crisis response.',
    descriptionFa: 'روایت دست‌اول رئیس پیشین فدرال رزرو از بحران ۲۰۰۸، وام‌دهی اضطراری، سیاست پولی و ملاحظات نهادی مدیریت بحران.',
    themes: ['Central bank leadership', 'Federal Reserve', '2008 crisis', 'Monetary policy'], readingLevel: 'advanced', format: 'memoir',
    sourceUrl: 'https://wwnorton.com/books/9780393353990', sourceLabel: 'Publisher’s official book page'
  },
  {
    id: 'stress-test', title: 'Stress Test', subtitle: 'Reflections on Financial Crises', author: 'Timothy F. Geithner', year: 2014, publisher: 'Crown', isbn: '9780804138598',
    cover: 'https://covers.openlibrary.org/b/isbn/9780804138598-M.jpg',
    description: 'Memoir of the former US Treasury secretary on the 2008–09 response, financial stability interventions, institutional coordination and crisis trade-offs.',
    descriptionFa: 'خاطرات وزیر خزانه‌داری پیشین آمریکا درباره واکنش به بحران ۲۰۰۸ و ۲۰۰۹، مداخلات ثبات مالی، هماهنگی نهادی و انتخاب‌های دشوار سیاست‌گذار.',
    themes: ['Treasury leadership', 'Crisis response', 'Financial stability', 'Policy coordination'], readingLevel: 'advanced', format: 'memoir',
    sourceUrl: 'https://books.google.com/books?q=Stress+Test+Timothy+Geithner', sourceLabel: 'Bibliographic record and editions'
  },
  {
    id: 'on-the-brink', title: 'On the Brink', subtitle: 'Inside the Race to Stop the Collapse of the Global Financial System', author: 'Henry M. Paulson Jr.', year: 2010, publisher: 'Business Plus', isbn: '9780446556076',
    cover: 'https://covers.openlibrary.org/b/isbn/9780446556076-M.jpg',
    description: 'A former US Treasury secretary’s account of the Lehman collapse, TARP, systemic risk and the decisions made at the center of the 2008 crisis.',
    descriptionFa: 'روایت وزیر خزانه‌داری پیشین آمریکا از سقوط لمان، برنامه TARP، ریسک سیستمی و تصمیم‌های گرفته‌شده در مرکز بحران ۲۰۰۸.',
    themes: ['Treasury leadership', 'Lehman Brothers', 'TARP', 'Systemic risk'], readingLevel: 'intermediate', format: 'memoir',
    sourceUrl: 'https://books.google.com/books?q=On+the+Brink+Henry+Paulson', sourceLabel: 'Bibliographic record and editions'
  },
  {
    id: 'the-mellons', title: 'Mellon', subtitle: 'An American Life', author: 'David Cannadine', year: 2006, publisher: 'Knopf', isbn: '9780375704922',
    cover: 'https://covers.openlibrary.org/b/isbn/9780375704922-M.jpg',
    description: 'Biography of Andrew Mellon and the banking-industrial dynasty, linking private wealth, banking, public office, taxation and American economic policy.',
    descriptionFa: 'زندگی‌نامه اندرو ملون و خاندان بانکدار-صنعتگر او، با پیوند میان ثروت خصوصی، بانکداری، مناصب عمومی، مالیات و سیاست اقتصادی آمریکا.',
    themes: ['Mellon family', 'Banking dynasty', 'Industrial capitalism', 'Public finance'], readingLevel: 'advanced', format: 'biography',
    sourceUrl: 'https://books.google.com/books?q=Mellon+An+American+Life+David+Cannadine', sourceLabel: 'Bibliographic record and editions'
  },
  {
    id: 'the-money-kings', title: 'The Money Kings', subtitle: 'The Epic Story of the Jewish Immigrants Who Transformed Wall Street and Shaped Modern America', author: 'Daniel Schulman', year: 2023, publisher: 'Knopf', isbn: '9780805243445',
    cover: 'https://covers.openlibrary.org/b/isbn/9780805243445-M.jpg',
    description: 'A modern history of immigrant financiers and the networks, institutions and social barriers that shaped the development of Wall Street. Useful alongside broader, multi-family histories.',
    descriptionFa: 'تاریخی معاصر از سرمایه‌داران مهاجر و شبکه‌ها، نهادها و موانع اجتماعی مؤثر بر شکل‌گیری وال‌استریت. بهتر است در کنار تاریخ‌های گسترده‌تر و چندخاندانی خوانده شود.',
    themes: ['Wall Street', 'Financial families', 'Immigration', 'Financial history'], readingLevel: 'intermediate', format: 'history',
    sourceUrl: 'https://www.penguinrandomhouse.com/', sourceLabel: 'Publisher catalogue'
  },
  {
    id: 'historical-beginnings-fed', title: 'Historical Beginnings…The Federal Reserve', author: 'Roger T. Johnson', year: 2010, publisher: 'Federal Reserve Bank of Boston', isbn: '',
    cover: 'https://www.bostonfed.org/-/media/Documents/education/pubs/history.pdf',
    description: 'A free institutional teaching book on the history of US banking, early central banking experiments, the Federal Reserve Act and the development of the Federal Reserve System.',
    descriptionFa: 'کتاب آموزشی رایگان فدرال رزرو بوستون درباره تاریخ بانکداری آمریکا، تجربه‌های اولیه بانکداری مرکزی، قانون فدرال رزرو و شکل‌گیری این نهاد.',
    themes: ['Federal Reserve', 'US banking history', 'Central banking', 'Open access'], readingLevel: 'introductory', format: 'history',
    sourceUrl: 'https://www.bostonfed.org/publications/economic-education/historical-beginnings.aspx', sourceLabel: 'Federal Reserve Bank of Boston · Free book',
    pdfUrl: 'https://www.bostonfed.org/-/media/Documents/education/pubs/history.pdf', pdfLabel: 'Official free PDF'
  },
  {
    id: 'highways-of-commerce', title: 'Highways of Commerce', subtitle: 'Central Banking and the U.S. Payments System', author: 'Federal Reserve Bank of Kansas City', year: 2020, publisher: 'Federal Reserve Bank of Kansas City', isbn: '',
    cover: 'https://covers.openlibrary.org/b/title/Highways%20of%20Commerce-M.jpg',
    description: 'An illustrated institutional history of the US payments system and the Federal Reserve’s role as overseer and participant in payment infrastructure.',
    descriptionFa: 'تاریخی مصور از نظام پرداخت آمریکا و نقش فدرال رزرو به‌عنوان ناظر و بازیگر زیرساخت پرداخت.',
    themes: ['Payments', 'Central banking', 'Financial infrastructure', 'Open access'], readingLevel: 'introductory', format: 'history',
    sourceUrl: 'https://www.kansascityfed.org/about-us/highways-commerce-central-banking-and-us-payments-system/', sourceLabel: 'Federal Reserve Bank of Kansas City · Free publication',
    pdfUrl: 'https://www.kansascityfed.org/AboutUs/documents/5647/highwaysofcommerce.pdf', pdfLabel: 'Official free PDF'
  }
];
