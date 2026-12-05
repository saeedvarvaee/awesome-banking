export type InstitutionDirectoryRegion = 'global' | 'europe' | 'north-america' | 'asia-pacific' | 'middle-east' | 'africa' | 'latin-america-caribbean';
export type InstitutionRegisterType = 'licensed-entity-register' | 'supervised-entity-list' | 'authority-directory' | 'systemic-classification';

export interface InstitutionDirectoryEntry {
  id: string;
  region: InstitutionDirectoryRegion;
  jurisdictions: string[];
  authority: string;
  title: string;
  url: string;
  registerType: InstitutionRegisterType;
  institutionTypes: string[];
  coverage: string;
  limitations: string;
  lastChecked: string;
  sourceDate?: string;
}

/**
 * Curated index of first-party institutional registers and directories.
 * This is a discovery layer, not a consolidated licence database. The source
 * authority remains responsible for its own register and legal interpretation.
 */
export const institutionDirectories: InstitutionDirectoryEntry[] = [
  {
    id: 'bis-central-bank-members',
    region: 'global',
    jurisdictions: ['Global'],
    authority: 'Bank for International Settlements',
    title: 'BIS member central banks and monetary authorities',
    url: 'https://www.bis.org/about/organisation/members',
    registerType: 'authority-directory',
    institutionTypes: ['Central banks', 'Monetary authorities'],
    coverage: 'BIS member central banks and monetary authorities. The BIS states that membership comprises 63 institutions.',
    limitations: 'Membership is not a census of all central banks and is not a register of licensed commercial banks.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'fsb-gsib-list',
    region: 'global',
    jurisdictions: ['Global'],
    authority: 'Financial Stability Board',
    title: 'Global systemically important banks (G-SIBs)',
    url: 'https://www.fsb.org/work-of-the-fsb/market-and-institutional-resilience/global-systemically-important-financial-institutions-g-sifis/',
    registerType: 'systemic-classification',
    institutionTypes: ['Global systemically important banks'],
    coverage: 'Annual G-SIB identification and historical lists, including jurisdiction and bucket information.',
    limitations: 'A systemic classification list, not a complete list of banks or a licence register. Use the relevant national supervisor for authorisation status.',
    lastChecked: '2026-12-05',
    sourceDate: '2026-11-25'
  },
  {
    id: 'eba-national-authorities',
    region: 'europe',
    jurisdictions: ['European Union', 'European Economic Area'],
    authority: 'European Banking Authority',
    title: 'National competent authorities',
    url: 'https://www.eba.europa.eu/about-us/organisation/national-competent-authorities',
    registerType: 'authority-directory',
    institutionTypes: ['Banking supervisors', 'National competent authorities'],
    coverage: 'Competent authorities responsible for banking and financial supervision across the EBA framework.',
    limitations: 'Authority directory only. It does not list every institution authorised by each authority.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'eba-credit-institutions',
    region: 'europe',
    jurisdictions: ['European Union', 'European Economic Area'],
    authority: 'European Banking Authority',
    title: 'Credit Institution Register',
    url: 'https://www.eba.europa.eu/risk-and-data-analysis/data/registers-and-other-list-institutions/credit-institutions-register',
    registerType: 'licensed-entity-register',
    institutionTypes: ['CRD credit institutions', 'EEA branches', 'Non-EEA branches'],
    coverage: 'Credit institutions and specified branch categories across EU and EEA jurisdictions, based on information supplied by competent authorities.',
    limitations: 'The EBA states that national registers may be more detailed or current and retain legal significance. Verify authorisation with the national competent authority.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'eba-payment-institutions',
    region: 'europe',
    jurisdictions: ['European Union', 'European Economic Area'],
    authority: 'European Banking Authority',
    title: 'Payment and electronic-money institutions register',
    url: 'https://www.eba.europa.eu/risk-and-data-analysis/data/registers/payment-institutions-register',
    registerType: 'licensed-entity-register',
    institutionTypes: ['Payment institutions', 'Electronic-money institutions', 'Related agents where included'],
    coverage: 'Central register of payment and electronic-money institutions authorised or registered in EU and EEA countries.',
    limitations: 'Data is supplied by national competent authorities. A register entry and the scope of each permission must be checked against the national source.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'ecb-supervised-banks',
    region: 'europe',
    jurisdictions: ['Euro area', 'Single Supervisory Mechanism'],
    authority: 'European Central Bank',
    title: 'List of supervised banks',
    url: 'https://www.bankingsupervision.europa.eu/framework/supervised-banks/html/index.en.html',
    registerType: 'supervised-entity-list',
    institutionTypes: ['Significant institutions', 'Less significant institutions'],
    coverage: 'Banks under direct ECB supervision and less significant institutions under indirect ECB supervision.',
    limitations: 'The list is based on significance decisions and a stated cut-off date. It is not a list of every financial firm or every EU/EEA credit institution.',
    lastChecked: '2026-12-05',
    sourceDate: '2026-09-01'
  },
  {
    id: 'czech-cnb-jerrs',
    region: 'europe',
    jurisdictions: ['Czechia'],
    authority: 'Czech National Bank',
    title: 'Regulated institutions and registered financial market entities (JERRS)',
    url: 'https://jerrs.cnb.cz/apljerrsdad/JERRS.WEB07.INTRO_PAGE?p_lang=en',
    registerType: 'licensed-entity-register',
    institutionTypes: ['Banks', 'Regulated financial institutions', 'Registered market participants'],
    coverage: 'Searchable records of supervised, regulated and registered financial-market participants in the Czech Republic.',
    limitations: 'The database includes multiple financial-sector classes, not only banks. Check the selected activity, permission and effective date.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'fdic-bankfind',
    region: 'north-america',
    jurisdictions: ['United States'],
    authority: 'Federal Deposit Insurance Corporation',
    title: 'FDIC BankFind Suite',
    url: 'https://banks.data.fdic.gov/bankfind-suite/bankfind.html',
    registerType: 'licensed-entity-register',
    institutionTypes: ['Current FDIC-insured institutions', 'Former FDIC-insured institutions', 'Branches'],
    coverage: 'Searches current and former FDIC-insured banking institutions by name, certificate number, website and location, with historical data and API/bulk-data access.',
    limitations: 'FDIC insurance status is not a complete register of every US financial institution. Check charter and primary federal or state regulator as relevant.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'occ-institution-lists',
    region: 'north-america',
    jurisdictions: ['United States'],
    authority: 'Office of the Comptroller of the Currency',
    title: 'OCC financial institution lists',
    url: 'https://www.occ.treas.gov/topics/charters-and-licensing/financial-institution-lists/index-financial-institution-lists.html',
    registerType: 'supervised-entity-list',
    institutionTypes: ['National banks', 'Federal savings associations', 'Federal branches and agencies', 'Trust banks'],
    coverage: 'OCC-chartered and supervised institution lists, with downloadable state/city and name-sorted files.',
    limitations: 'Does not cover all state-chartered banks, credit unions or institutions supervised by other federal agencies.',
    lastChecked: '2026-12-05',
    sourceDate: '2026-10-31'
  },
  {
    id: 'ffiec-national-information-center',
    region: 'north-america',
    jurisdictions: ['United States'],
    authority: 'Federal Financial Institutions Examination Council',
    title: 'National Information Center (NIC)',
    url: 'https://www.ffiec.gov/npw/',
    registerType: 'supervised-entity-list',
    institutionTypes: ['Commercial banks', 'Bank holding companies', 'Credit unions', 'Savings associations', 'Foreign banking organisations and other financial entities'],
    coverage: 'Institution profiles, identifiers, institution types and historical attributes across multiple US financial-sector classes.',
    limitations: 'The population includes non-bank and holding-company categories. Filter by institution type and active status before using results as a bank population.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'apra-adi-register',
    region: 'asia-pacific',
    jurisdictions: ['Australia'],
    authority: 'Australian Prudential Regulation Authority',
    title: 'Register of authorised deposit-taking institutions',
    url: 'https://www.apra.gov.au/registers/list-registered-authorised-deposit-taking-institutions',
    registerType: 'licensed-entity-register',
    institutionTypes: ['Australian-owned ADIs', 'Foreign subsidiary banks', 'Branches of foreign banks'],
    coverage: 'Institutions authorised by APRA to operate as authorised deposit-taking institutions under the Banking Act 1959.',
    limitations: 'An ADI register is not a list of every financial services licensee. Distinguish ADIs from payment providers and other regulated entities.',
    lastChecked: '2026-12-05',
    sourceDate: '2026-10-15'
  },
  {
    id: 'mas-financial-institutions-directory',
    region: 'asia-pacific',
    jurisdictions: ['Singapore'],
    authority: 'Monetary Authority of Singapore',
    title: 'Financial Institutions Directory',
    url: 'https://eservices.mas.gov.sg/fid/institution',
    registerType: 'licensed-entity-register',
    institutionTypes: ['Banks', 'Merchant banks', 'Payment institutions', 'Capital-markets firms', 'Insurers and other MAS-regulated entities'],
    coverage: 'Searchable directory by institution, sector, licence type and regulated activity. Banking categories distinguish local, full, qualifying full, wholesale and merchant banks.',
    limitations: 'One institution may hold multiple licences, so licence counts are not institution counts. Confirm the exact activity and status.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'hkma-authorised-institutions',
    region: 'asia-pacific',
    jurisdictions: ['Hong Kong SAR'],
    authority: 'Hong Kong Monetary Authority',
    title: 'Register of authorised institutions and local representative offices',
    url: 'https://www.hkma.gov.hk/eng/regulatory-resources/registers/register-of-authorised-institutions-and-local-representative-offices/',
    registerType: 'licensed-entity-register',
    institutionTypes: ['Licensed banks', 'Restricted licence banks', 'Deposit-taking companies', 'Local representative offices'],
    coverage: 'HKMA register of authorised institutions and local representative offices under the Hong Kong banking framework.',
    limitations: 'Representative offices are not equivalent to deposit-taking authorised institutions. Check the exact class of authorisation.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'cbuae-register',
    region: 'middle-east',
    jurisdictions: ['United Arab Emirates'],
    authority: 'Central Bank of the United Arab Emirates',
    title: 'CBUAE register of licensed financial institutions',
    url: 'https://centralbank.ae/en/licensing/',
    registerType: 'licensed-entity-register',
    institutionTypes: ['National banks', 'Foreign bank branches', 'Wholesale banks', 'Finance companies', 'Money changers and other licensed entities'],
    coverage: 'CBUAE licensing page provides a searchable register and downloadable register material for institutions licensed by the federal central bank.',
    limitations: 'DIFC and ADGM firms are subject to separate financial-services regulators. Confirm licence category and head-office jurisdiction.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'south-africa-registered-banks',
    region: 'africa',
    jurisdictions: ['South Africa'],
    authority: 'South African Reserve Bank — Prudential Authority',
    title: 'Registered banks and representative offices',
    url: 'https://www.resbank.co.za/en/home/what-we-do/Prudentialregulation/sa-registered-banks-and-representative-offices',
    registerType: 'licensed-entity-register',
    institutionTypes: ['Registered banks', 'Mutual banks', 'Branches of foreign banks', 'Co-operative banks', 'Representative offices'],
    coverage: 'Official Prudential Authority list of registered banks and representative offices, with institution classes separated by legal status.',
    limitations: 'The authority notes that the list reflects the latest information available to it and may differ from institution disclosures where legal name changes have not yet been completed.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'egypt-cbe-banking-affairs',
    region: 'africa',
    jurisdictions: ['Egypt'],
    authority: 'Central Bank of Egypt',
    title: 'Banking Affairs — licensing and registration authority',
    url: 'https://www.cbe.org.eg/en/financial-stability/licensing/banking-affairs',
    registerType: 'authority-directory',
    institutionTypes: ['Banks', 'Branches of foreign banks'],
    coverage: 'Describes the CBE Banking Affairs function and its statutory responsibility for licensing banks and registering entities conducting banking business.',
    limitations: 'This is an authority and licensing-function page, not a public searchable register of institution names. Obtain the current registered-entity list directly from CBE before using it as a population.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'cbk-kenya-bank-directory',
    region: 'africa',
    jurisdictions: ['Kenya'],
    authority: 'Central Bank of Kenya',
    title: 'Directory of licensed commercial banks and mortgage finance institutions',
    url: 'https://www.centralbank.go.ke/wp-content/uploads/2026/07/Directory-of-Licenced-Commercial-Banks-Mortgage-Finance-Institutions-and-Authorised-Non-Operating-Bank-Holding-Companies.pdf',
    registerType: 'supervised-entity-list',
    institutionTypes: ['Licensed commercial banks', 'Mortgage finance institutions', 'Authorised non-operating bank holding companies'],
    coverage: 'Official CBK directory with institution names, contacts, licence dates and other identifying details.',
    limitations: 'A dated PDF rather than a continuously searchable live register. Check for a newer CBK directory before relying on an entry.',
    lastChecked: '2026-12-05',
    sourceDate: '2026-07'
  },
  {
    id: 'central-bank-oman-licensed-banks',
    region: 'middle-east',
    jurisdictions: ['Oman'],
    authority: 'Central Bank of Oman',
    title: 'Licensed banks',
    url: 'https://cbo.gov.om/pages/licensedbanks.aspx',
    registerType: 'licensed-entity-register',
    institutionTypes: ['Local banks', 'Foreign bank branches', 'Specialised banks', 'Islamic banks and windows'],
    coverage: 'Official CBO list of banks operating in Oman, including domestic, foreign, specialised and Islamic banking categories.',
    limitations: 'The page is focused on banks and does not constitute a complete register of every non-bank financial institution supervised by CBO. Confirm current authorisation and branch status directly.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'central-bank-bahamas-supervised-list',
    region: 'latin-america-caribbean',
    jurisdictions: ['The Bahamas'],
    authority: 'Central Bank of The Bahamas',
    title: 'Supervised financial institutions list',
    url: 'https://www.centralbankbahamas.com/bank-supervision/supervised-financial-institutions',
    registerType: 'supervised-entity-list',
    institutionTypes: ['Banks', 'Trust companies', 'Other supervised financial institutions'],
    coverage: 'Official dated lists of supervised financial institutions, with regularly published weekly snapshots.',
    limitations: 'Select the latest dated list and confirm the licence class. The page may contain several historical snapshots.',
    lastChecked: '2026-12-05',
    sourceDate: '2026-12-04'
  },
  {
    id: 'bcra-financial-entities',
    region: 'latin-america-caribbean',
    jurisdictions: ['Argentina'],
    authority: 'Banco Central de la República Argentina',
    title: 'Financial entities directory',
    url: 'https://www.bcra.gob.ar/entidades-financieras/',
    registerType: 'supervised-entity-list',
    institutionTypes: ['Banks', 'Financial entities'],
    coverage: 'Searchable institution profiles with bank code, tax identifier, contact details, group association, governance, financial statements and other submitted information.',
    limitations: 'The cited pages report data updated to August 2026. Record the page-specific update date when extracting institution-level data.',
    lastChecked: '2026-12-05',
    sourceDate: '2026-08'
  },
  {
    id: 'bcb-institutions-in-operation',
    region: 'latin-america-caribbean',
    jurisdictions: ['Brazil'],
    authority: 'Banco Central do Brasil',
    title: 'Institutions operating in Brazil dataset',
    url: 'https://dadosabertos.bcb.gov.br/dataset/relacao-de-instituicoes-em-funcionamento-no-pais',
    registerType: 'supervised-entity-list',
    institutionTypes: ['Authorised financial institutions'],
    coverage: 'Open-data catalogue for the most up-to-date information on financial institutions authorised to operate in Brazil, sourced from BCB registration systems.',
    limitations: 'The catalogue links to data resources and documentation. Use the dataset resource and its own update metadata, not this landing page alone, for extraction.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'cnbv-supervised-entities',
    region: 'latin-america-caribbean',
    jurisdictions: ['Mexico'],
    authority: 'Comisión Nacional Bancaria y de Valores',
    title: 'Padrón de Entidades Supervisadas',
    url: 'https://www.cnbv.gob.mx/Paginas/InfoPES.aspx',
    registerType: 'supervised-entity-list',
    institutionTypes: ['Banks', 'Financial-sector entities supervised by CNBV'],
    coverage: 'Search tool for operating entities supervised by CNBV, including legal name, financial-sector segment and responsible supervisory area.',
    limitations: 'CNBV notes that the register covers entities currently operating under its supervision. Some non-bank categories may be supervised by other authorities.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'sfc-colombia-supervised-entities',
    region: 'latin-america-caribbean',
    jurisdictions: ['Colombia'],
    authority: 'Superintendencia Financiera de Colombia',
    title: 'General list of supervised entities',
    url: 'https://www.superfinanciera.gov.co/publicaciones/61694/industrias-supervisadasentidades-vigiladas-por-la-superintendencia-financiera-de-colombialista-general-de-entidades-vigiladas-por-la-superintendencia-financiera-de-colombia-61694/',
    registerType: 'supervised-entity-list',
    institutionTypes: ['Banks', 'Financial corporations', 'Financing companies', 'Financial cooperatives', 'Other supervised entities'],
    coverage: 'Official list with downloadable spreadsheet and PDF formats and a link to open data.',
    limitations: 'The page is broader than banking. Filter by institution class and use the latest file published by the authority.',
    lastChecked: '2026-12-05',
    sourceDate: '2026-11-25'
  },
  {
    id: 'cmf-chile-banks',
    region: 'latin-america-caribbean',
    jurisdictions: ['Chile'],
    authority: 'Comisión para el Mercado Financiero',
    title: 'Banks and financial institutions',
    url: 'https://www.cmfchile.cl/portal/principal/623/w4-propertyvalue-29279.html',
    registerType: 'supervised-entity-list',
    institutionTypes: ['Banks', 'Financial institutions', 'Registered entities'],
    coverage: 'CMF banking and financial institution portal with supervised, registered, reporting and online consultation sections.',
    limitations: 'Use the relevant sub-section for the exact legal and supervisory status. The general portal includes more than bank authorisations.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'superbancos-ecuador-catastro',
    region: 'latin-america-caribbean',
    jurisdictions: ['Ecuador'],
    authority: 'Superintendencia de Bancos',
    title: 'Public register of authorised financial institutions',
    url: 'https://www.superbancos.gob.ec/bancos/catastro-publico/',
    registerType: 'licensed-entity-register',
    institutionTypes: ['Domestic private banks', 'Foreign private banks', 'Public banks', 'Other controlled financial institutions'],
    coverage: 'Public catalogue of financial entities authorised by the Superintendencia de Bancos, with detailed institution-level consultation.',
    limitations: 'The wider catalogue includes non-bank entities. Select the institution type and confirm the current authorisation status.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'sbs-peru-authorised-deposit-takers',
    region: 'latin-america-caribbean',
    jurisdictions: ['Peru'],
    authority: 'Superintendencia de Banca, Seguros y AFP',
    title: 'Entities authorised to accept deposits',
    url: 'https://www.sbs.gob.pe/app/pp/empresasweb/Paginas/EmpCaptarDep.aspx',
    registerType: 'licensed-entity-register',
    institutionTypes: ['Banks', 'Finance companies', 'Municipal savings and credit banks', 'Rural savings and credit banks'],
    coverage: 'SBS list of financial entities authorised to accept deposits, organised by institution class.',
    limitations: 'The page is specific to deposit-taking authorisation. It is not a full list of all entities supervised by SBS.',
    lastChecked: '2026-12-05'
  },
  {
    id: 'eccb-licensed-financial-institutions',
    region: 'latin-america-caribbean',
    jurisdictions: ['Anguilla', 'Antigua and Barbuda', 'Dominica', 'Grenada', 'Montserrat', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines'],
    authority: 'Eastern Caribbean Central Bank',
    title: 'Register of financial institutions licensed under the Banking Act 2015',
    url: 'https://www.eccb-centralbank.org/viewPDF/documents/2024-07-30-13-55-38-Register-of-Financial-Institutions-Licensed-Under-the-Banking-Act.pdf',
    registerType: 'licensed-entity-register',
    institutionTypes: ['Local licensed financial institutions', 'Foreign financial institutions', 'Licensed financial holding companies'],
    coverage: 'Published register listing licensed financial institutions and branch information across ECCU member jurisdictions.',
    limitations: 'The linked PDF is dated 30 July 2024. Treat it as a dated snapshot and confirm current licence status with ECCB before operational use.',
    lastChecked: '2026-12-05',
    sourceDate: '2024-07-30'
  }
];
