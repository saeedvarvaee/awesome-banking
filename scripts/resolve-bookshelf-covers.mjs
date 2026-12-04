import fs from 'node:fs/promises';

const DOC='docs/BOOKS_AND_READING_LISTS.md';
const SITE_DOC='src/content/bookshelf.md';
const README='README.md';
const NON_BOOKS=new Set([
 'Basel Framework','IMF Global Financial Stability Report','Payments Systems in the U.S.',
 'BIS Committee on Payments and Market Infrastructures','SWIFT Standards','Open Banking resources',
 'IFRS 9 — Financial Instruments','FATF Recommendations','Wolfsberg Group','IFAC',
 'ICC trade finance resources','IFC publications','World Bank Global Financial Development',
 'International Association of Insurance Supervisors','OECD Finance and Insurance',
 'World Bank Global Findex','World Bank Open Knowledge Repository','UNEP Finance Initiative publications',
 'Apache Fineract','Mifos','Open Library','Google Books','WorldCat','Library of Congress Catalog',
 'Crossref','DOAB','OAPEN Library','Project Gutenberg','Internet Archive',
 'Wall Street, Capitol Hill, and K Street: Political Influence and Financial Regulation',
 'Banking — YIVO Encyclopedia','Jews and Money: The Medieval Origins of a Modern Stereotype',
 'Islamic Banking and Finance','Islamic Financial Services Board','AAOIFI',
 'Institute of Islamic Banking and Insurance — digital books',
 'The Oxford Handbook of Banking and Financial History','The Financial Crisis Inquiry Report','The Green Swan'
]);
const MANUAL={
 'The House of Morgan':'https://shop.themorgan.org/cdn/shop/files/TheHouseofMorgan.jpg?v=1722304217',
 'Islamic Finance: Principles and Practice':'https://books.google.com/books/content?id=YcXMyAEACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api',
 'The Sixth Great Power: Barings, 1762–1929':'https://covers.openlibrary.org/b/olid/OL7255183M-M.jpg',
 'Lords of Finance: The Bankers Who Broke the World':'https://www.thebailliegiffordprize.co.uk/uploads/images/_xxs/33997/Lords-of-Finance.webp',
 'The Price of Time':'https://images.thalia.media/-/BF2000-2000/14113bdf3a1241a48894c383e0541423/the-price-of-time-gebundene-ausgabe-edward-chancellor-englisch.jpeg',
 "The House of Rothschild: Money's Prophets, 1798–1848":'https://bizweb.dktcdn.net/thumb/1024x1024/100/431/180/products/tbs-2026-04-17t061601-927-1776381461830.png?v=1776381466280',
 'The Partnership: The Making of Goldman Sachs':'https://d3525k1ryd2155.cloudfront.net/f/899/201/9781594201899.PE.0.l.jpg',
 'Memoirs':'https://cdn2.penguin.com.au/covers/original/9780307789389.jpg',
 "Other People's Money: The Real Business of Finance":'https://target.scene7.com/is/image/Target/GUEST_e16736de-0924-49d0-ae65-33ea07a17015',
 'The Lords of Easy Money':'https://down-my.img.susercontent.com/file/sg-11134201-7qvev-lhsmdcnu90byf2',
 'Purchasing Power: The Economics of Modern Jewish History':'https://pennsylvania-press-us.imgix.net/covers/9780812247305.jpg?auto=format&w=300',
 'The Handbook of ALM in Banking: Managing New Challenges for Interest Rates, Liquidity and the Balance Sheet':'https://www.riskbooks.com/cdn/shop/files/tho_almib-crop-616pix.png?v=1751976924',
 'The Pay Off':'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1630321412i/58889716.jpg',
 'The Truth Machine':'https://down-id.img.susercontent.com/file/561a7c3aa890093eb32071b7822fc6af',
 'The RegTech Book':'https://www.pbookshop.com/media/catalog/product/cache/1/image/400x500/602f0fa2c1f0d1ba5e241f914e856ff9/1/1/1119362148.jpg',
 'Actuarial Mathematics for Life Contingent Risks':'https://www.book2look.com/BookContent/FlipBooks/vhUL6gOVHR_assets/images/vhUL6gOVHR_coverPage_lookinside.jpg'
};
const MANUAL_ISBN={
 'The Principles of Banking':'9781119755647','An Introduction to Banking':'9781292240336',
 'Monetary Theory and Policy':'9780262035811','The Alchemists: Three Central Bankers and a World on Fire':'9780143124993',
 'The Money Kings':'9780451493545','Financial Institutions Management: A Risk Management Approach':'9781260571479',
 'Bank Asset and Liability Management':'9780470821350','Other People\'s Money: The Real Business of Finance':'9781610396035',
 'The FINTECH Book':'9781119218876','The PAYTECH Book':'9781119551911','The AI Book':'9781119551904',
 'The RegTech Book':'9781119362142','Investment Valuation':'9781118011522','Investment Banking':'9781118656210',
 'Titan: The Life of John D. Rockefeller, Sr.':'9780679438083',
 'The House of Rothschild: The World\'s Banker, 1849–1999':'9780140286625',
 'The History of Money':'9780708317730',
 'The Man Who Knew: The Life and Times of Alan Greenspan':'9780143111092',
 'The Rockefeller Century':'9780684189369',
 'The Last of the Imperious Rich: Lehman Brothers, 1844–2008':'9781591844327',
 'Islamic Finance: Principles and Practice':'9781786433497',
 'The Sixth Great Power: Barings, 1762–1929':'9780394573250'
};
const norm=s=>(s||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
const tokens=s=>norm(s).split(' ').filter(x=>x.length>2&&!['and','the','for','with','edited','editors','author','authors','colleagues'].includes(x));
const escapeCell=s=>(s||'').replace(/\|/g,'&#124;').replace(/\r?\n/g,' ').trim();
function sectionNumber(section){return Number((section.match(/^##\s+(\d+)/)||[])[1]||0);}
function isBook(entry){return !NON_BOOKS.has(entry.title)&&sectionNumber(entry.section)>=1&&sectionNumber(entry.section)<=20;}
function authorFrom(text){return (text||'').split(/(?<=[a-z])\.\s+(?=[A-Z])/)[0].replace(/\.$/,'').trim();}
function parseImageBullet(line,section){
 const m=line.match(/^- !\[Cover image for (.*?)\]\((.*?)\) \[(.*?)\]\((.*?)\) — (.*)$/);
 return m?{section,title:m[3].trim(),href:m[4],authorAndNote:m[5].trim()}:null;
}
function parseUnverifiedRow(line,section){
 const m=line.match(/^\|\s*\*\*Cover not verified\*\*\s*\|\s*\*\*\[(.*?)\]\((.*?)\)\*\*<br\/>(.*?)\s*\|\s*(.*?)\s*\|$/);
 return m?{section,title:m[1].trim(),href:m[2],authorAndNote:(m[3].trim()+'. '+m[4].trim()).trim()}:null;
}
function scoreTitle(target,candidate){
 const a=norm(target),b=norm(candidate);
 if(!a||!b)return 0;
 if(a===b)return 1;
 if(b.startsWith(a)||a.startsWith(b))return .94;
 const at=new Set(tokens(a)),bt=new Set(tokens(b));
 return [...at].filter(x=>bt.has(x)).length/Math.max(1,at.size);
}
function scoreAuthor(target,authors=[]){
 const wanted=tokens(target).filter(x=>!['jr','sr','ii','iii'].includes(x));
 if(!wanted.length||/colleagues|co authors|co-authors|family and institutional history/i.test(target))return .65;
 const got=tokens(authors.join(' '));
 return wanted.filter(x=>got.includes(x)).length/Math.max(1,Math.min(wanted.length,3));
}
async function googleCover(title,author,isbn){
 const queries=[];
 if(isbn)queries.push('isbn:'+isbn);
 if(author)queries.push('intitle:"'+title+'" inauthor:"'+author+'"');
 queries.push('intitle:"'+title+'"');
 for(const q of queries){
  const url='https://www.googleapis.com/books/v1/volumes?q='+encodeURIComponent(q)+'&maxResults=10&printType=books';
  try{
   const res=await fetch(url,{headers:{'User-Agent':'AwesomeBankingBookshelf/1.0'}});
   if(!res.ok)continue;
   const data=await res.json();
   const candidates=(data.items||[]).map(item=>{
    const v=item.volumeInfo||{};
    return {title:v.title||'',authors:v.authors||[],ids:(v.industryIdentifiers||[]).map(x=>x.identifier),image:v.imageLinks?.thumbnail||v.imageLinks?.smallThumbnail||''};
   }).map(x=>({...x,ts:scoreTitle(title,x.title),as:scoreAuthor(author,x.authors),isbnMatch:!!isbn&&x.ids.includes(isbn)}))
    .filter(x=>x.image&&(x.isbnMatch||(x.ts>=.84&&x.as>=.2)))
    .sort((a,b)=>(Number(b.isbnMatch)-Number(a.isbnMatch))||((b.ts*.72+b.as*.28)-(a.ts*.72+a.as*.28)));
   if(candidates.length)return candidates[0].image.replace(/^http:/,'https:').replace('&edge=curl','');
  }catch{}
 }
 return null;
}
async function openLibraryCover(title,author,isbn){
 const queries=[];
 if(isbn)queries.push('isbn='+encodeURIComponent(isbn));
 queries.push('title='+encodeURIComponent(title)+'&author='+encodeURIComponent(author));
 queries.push('title='+encodeURIComponent(title));
 for(const q of queries){
  const url='https://openlibrary.org/search.json?'+q+'&limit=10&fields=title,author_name,cover_i,isbn';
  try{
   const res=await fetch(url,{headers:{'User-Agent':'AwesomeBankingBookshelf/1.0'}});
   if(!res.ok)continue;
   const data=await res.json();
   const candidates=(data.docs||[]).map(x=>({...x,ts:scoreTitle(title,x.title),as:scoreAuthor(author,x.author_name||[]),isbnMatch:!!isbn&&(x.isbn||[]).includes(isbn)}))
    .filter(x=>x.cover_i&&(x.isbnMatch||(x.ts>=.84&&x.as>=.2)))
    .sort((a,b)=>(Number(b.isbnMatch)-Number(a.isbnMatch))||((b.ts*.72+b.as*.28)-(a.ts*.72+a.as*.28)));
   if(candidates.length)return 'https://covers.openlibrary.org/b/id/'+candidates[0].cover_i+'-M.jpg';
  }catch{}
 }
 return null;
}
async function resolve(entry){
 if(MANUAL[entry.title])return MANUAL[entry.title];
 const isbn=MANUAL_ISBN[entry.title],author=authorFrom(entry.authorAndNote);
 return await googleCover(entry.title,author,isbn)||await openLibraryCover(entry.title,author,isbn);
}
const doc=await fs.readFile(DOC,'utf8');
const lines=doc.split(/\r?\n/);
let section='';
const output=[],unique=new Map();
for(const line of lines){
 if(/^##\s+/.test(line))section=line;
 const entry=parseImageBullet(line,section)||parseUnverifiedRow(line,section);
 if(entry&&isBook(entry)){
  const key=norm(entry.title)+'|'+norm(authorFrom(entry.authorAndNote));
  if(!unique.has(key))unique.set(key,entry);
  output.push('@@BOOKROW:'+key+'@@');
  continue;
 }
 if(entry&&!isBook(entry)){output.push('- ['+entry.title+']('+entry.href+') — '+entry.authorAndNote);continue;}
 output.push(line);
}
const resolved=new Map(),todo=[...unique.entries()];
let cursor=0;
async function worker(){
 while(cursor<todo.length){
  const [key,entry]=todo[cursor++],cover=await resolve(entry);
  resolved.set(key,cover);
  if(!cover)console.log('UNRESOLVED: '+entry.title+' — '+entry.authorAndNote);
 }
}
await Promise.all(Array.from({length:5},worker));
const tableRow=(entry,cover)=>{
 const img=cover?'<img src="'+cover+'" alt="Cover of '+escapeCell(entry.title)+'" width="84" />':'**Cover not verified**';
 return '| '+img+' | **['+escapeCell(entry.title)+']('+entry.href+')**<br/>'+escapeCell(authorFrom(entry.authorAndNote))+' | '+escapeCell(entry.authorAndNote)+' |';
};
const rendered=[];
let tableOpen=false;
for(const line of output){
 const m=line.match(/^@@BOOKROW:(.*)@@$/);
 if(m){
  const key=m[1],entry=unique.get(key),cover=resolved.get(key);
  if(!tableOpen){rendered.push('| Cover | Book and author | Bibliographic note |','|---|---|---|');tableOpen=true;}
  rendered.push(tableRow(entry,cover));
 }else{
  if(line.startsWith('| Cover | Book and author |')||line.startsWith('|---|---|---|'))tableOpen=true;
  else if(!line.startsWith('|'))tableOpen=false;
  rendered.push(line);
 }
}
const updated=rendered.join('\n').replace(
 /!\[The House of Morgan\]\(https:\/\/covers\.openlibrary\.org\/b\/isbn\/9780802144652-M\.jpg\)/,
 '![The House of Morgan](https://shop.themorgan.org/cdn/shop/files/TheHouseofMorgan.jpg?v=1722304217)'
);
await fs.writeFile(DOC,updated+'\n');
const siteDocument=updated.replace(/## Featured shelf[\\s\\S]*?(?=## 01\\.)/,'');
await fs.writeFile(SITE_DOC,siteDocument+'\\n');
const coverRows=updated.split(/\\r?\\n/).filter(line=>line.startsWith('| <img src='));
const coverTitles=new Set(coverRows.map(line=>{const m=line.match(/\\*\\*\\[(.*?)\\]\\(/);return m?m[1]:null;}).filter(Boolean));
const unresolvedCount=(updated.match(/\\*\\*Cover not verified\\*\\*/g)||[]).length;
const audit=[
 '# Book cover verification audit','',
 'At the time of generation, '+coverTitles.size+' unique book titles have cover-image URLs across '+coverRows.length+' illustrated catalogue entries. '+unresolvedCount+' catalogue rows remain without a matched cover URL.',
 '',
 'Cover records were matched using title and author metadata, ISBNs where available, and publisher or library cover sources for specific editions. Repeated titles are retained in multiple subject sections where they serve different reading contexts.',
 '',
 'This is a metadata coverage audit, not a guarantee that third-party image hosts will remain online or that every displayed image is licensed for republication. Cover images are used only as bibliographic identifiers.',
 '',
 '| Metric | Count |','|---|---:|',
 '| Unique titles with cover URLs | '+coverTitles.size+' |',
 '| Illustrated catalogue appearances | '+coverRows.length+' |',
 '| Unresolved cover rows | '+unresolvedCount+' |'
].join('\\n')+'\\n';
await fs.writeFile('docs/BOOK_COVER_AUDIT.md',audit);
const readme=await fs.readFile(README,'utf8');
const start=readme.indexOf('## 28. Books, Biographies and Financial History'),end=readme.indexOf('\n## 29.',start);
if(start<0||end<0)throw new Error('README section 28 boundaries were not found');
const sectionText=updated.replace(/^# Banking, Finance & Financial History — Bookshelf/m,'### Banking, Finance & Financial History — Bookshelf').replace(/^## /gm,'#### ');
await fs.writeFile(README,readme.slice(0,start)+'## 28. Books, Biographies and Financial History\n\n'+sectionText+'\n'+readme.slice(end));
console.log('Resolved '+(resolved.size-unresolved.length)+'/'+resolved.size+' unique book covers. Audit: '+unresolved.length+' unresolved.');
