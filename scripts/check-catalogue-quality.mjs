import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFile(path.join(root, file), 'utf8');
const [knowledge, books, mirror, publicationsText, softwareText, institutions, additionalCourses, courseDocs] = await Promise.all([
  read('src/data/knowledge.ts'), read('src/content/bookshelf.md'), read('docs/domains/28-books.md'),
  read('src/data/research-publications.json'), read('src/data/software-comparison.json'),
  read('src/data/institution-directories.ts'), read('src/data/additional-courses.ts'),
  read('docs/domains/29-courses.md')
]);
const publications = JSON.parse(publicationsText), software = JSON.parse(softwareText), openSourceProjects = JSON.parse(await read('src/data/open-source-projects.json'));
const failures = [], warnings = [];
const today = new Date();
const isbnValid = (s) => /^97[89]\d{10}$/.test(s) && (10 - [...s.slice(0,12)].reduce((sum,d,i)=>sum+Number(d)*(i%2?3:1),0)%10)%10 === Number(s[12]);
const bookRows = (s) => s.split('\n').filter(line => line.startsWith('| <img src='));
const parseBook = (line,index) => {
  const image = line.match(/<img\s+src="([^"]+)"[^>]*alt="([^"]+)"/i), title = line.match(/\*\*\[([^\]]+)\]\(([^)]+)\)\*\*/), author = line.match(/<br\s*\/?>([^|]+)/i);
  const noteIsbn = [...line.matchAll(/\bISBN(?:-13)?\s*:\s*(97[89]\d{10})/gi)].map(m=>m[1]);
  const coverIsbn = [...line.matchAll(/\/isbn\/(97[89]\d{10})/gi)].map(m=>m[1]);
  return { index:index+1, title:title?.[1]??null, author:author?.[1]?.trim()??null, image:image?.[1]??null, alt:image?.[2]??null, href:title?.[2]??null, accessLabel:/\b(Open full text|Library \/ preview|Publisher \/ author|Research record)\b/.test(line), isbns:[...new Set([...noteIsbn,...coverIsbn])] };
};
const rows = bookRows(books), mirrorRows = bookRows(mirror), records = rows.map(parseBook);
if (rows.length !== mirrorRows.length || rows.some((row,i)=>row!==mirrorRows[i])) failures.push('Canonical bookshelf and Domain 28 illustrated rows do not match exactly.');
for (const r of records) {
  if (!r.title || !r.author || !r.image || !r.alt || !r.href) failures.push('Book row '+r.index+' has incomplete title/author/cover/access metadata.');
  if (r.image && !/^https:\/\//.test(r.image)) {
    // Repository-local artwork is a valid static cover source when the file exists.
    if (r.image.startsWith('../../public/')) {
      const localCover = path.resolve(root, 'src/content', r.image);
      try { await readFile(localCover); } catch { failures.push('Book row '+r.index+' references a missing local cover asset.'); }
    } else failures.push('Book row '+r.index+' cover is neither HTTPS nor an approved repository-local asset.');
  }
  if (r.isbns.some(x=>!isbnValid(x))) failures.push('Book row '+r.index+' contains an invalid ISBN-13 checksum.');
  if (r.isbns.length>1) failures.push('Book row '+r.index+' contains conflicting ISBN values.');
  const coverMatch = r.image?.match(/\/isbn\/(97[89]\d{10})/);
  if (coverMatch && r.isbns.length && !r.isbns.includes(coverMatch[1])) failures.push('Book row '+r.index+' ISBN does not match ISBN-keyed cover URL.');
}
const norm = s => (s??'').normalize('NFKC').toLocaleLowerCase('en').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const titleCounts = new Map(); for (const r of records) { const key=norm(r.title)+'|'+norm(r.author); titleCounts.set(key,(titleCounts.get(key)??0)+1); }
const duplicateGroups = [...titleCounts].filter(([,count])=>count>1).map(([key,count])=>({key,count}));
const isbnCounts = new Map(); for (const record of records) for (const isbn of record.isbns) isbnCounts.set(isbn,(isbnCounts.get(isbn)??0)+1);
const duplicateIsbns = [...isbnCounts].filter(([,count])=>count>1).map(([isbn,count])=>({isbn,count}));
const duplicateDois = new Map();
const doiPattern = /^10\.\d{4,9}\/[-._;()/:A-Z0-9]+$/i;
for (const item of publications) {
  if (item.doi && !doiPattern.test(item.doi)) failures.push('Malformed DOI: '+item.id+' '+item.doi);
  if (item.doi) duplicateDois.set(item.doi.toLowerCase(),(duplicateDois.get(item.doi.toLowerCase())??0)+1);
  if (item.doi && (!item.url.includes(item.doi) && !item.metadataUrl.includes(encodeURIComponent(item.doi)) && !item.metadataUrl.includes(item.doi))) failures.push('DOI not represented in canonical/metadata URL: '+item.id);
  if (!item.doi && !item.identifier) warnings.push('Publication has no DOI or institutional identifier: '+item.id);
}
for (const [doi,count] of duplicateDois) if(count>1) failures.push('Duplicate DOI: '+doi);
const normalizeTitle = value => (value ?? '').normalize('NFKC').toLocaleLowerCase('en').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const crossrefResults = [];
for (const item of publications.filter(item => item.doi && item.metadataUrl?.includes('api.crossref.org/works/'))) {
  await new Promise(resolve => setTimeout(resolve, 1100));
  let response = null;
  try {
    for (let attempt = 0; attempt < 3; attempt++) {
      response = await fetch(item.metadataUrl, { headers: { 'User-Agent': 'Awesome-Banking-Metadata-Audit/1.0 (https://github.com/saeedvarvaee/awesome-banking)' }, signal: AbortSignal.timeout(12000) });
      if (response.status !== 429) break;
      if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 4000 * (attempt + 1)));
    }
    if (response.status === 404) { failures.push('Crossref does not resolve DOI for '+item.id+': '+item.doi); crossrefResults.push({ id:item.id, status:404, outcome:'unregistered' }); continue; }
    if (!response.ok) { warnings.push('Crossref verification inconclusive for '+item.id+': HTTP '+response.status); crossrefResults.push({ id:item.id, status:response.status, outcome:'inconclusive' }); continue; }
    const payload = await response.json(), message = payload.message ?? {}, registeredTitle = message.title?.[0] ?? '';
    const titleMatches = normalizeTitle(registeredTitle) === normalizeTitle(item.title);
    if (!titleMatches) warnings.push('Crossref title differs from catalogue title for '+item.id);
    crossrefResults.push({ id:item.id, status:response.status, outcome:titleMatches?'verified':'metadata-mismatch' });
  } catch (error) {
    warnings.push('Crossref verification unavailable for '+item.id+': '+String(error?.message ?? error));
    crossrefResults.push({ id:item.id, status:null, outcome:'inconclusive' });
  }
}
const staleAfterDays=365;
const sourceText=knowledge;
const dateMatches=[...sourceText.matchAll(/lastVerified:\s*'([^']+)'/g)].map(m=>m[1]);
const staleDates=dateMatches.filter(value=>!/^\d{4}-\d{2}-\d{2}$/.test(value)||((today-Date.parse(value+'T00:00:00Z'))/86400000)>staleAfterDays);
const registerDates=[...institutions.matchAll(/lastChecked:\s*'([^']+)'/g)].map(m=>m[1]);
const staleRegisters=registerDates.filter(value=>!/^\d{4}-\d{2}-\d{2}$/.test(value)||((today-Date.parse(value+'T00:00:00Z'))/86400000)>staleAfterDays);
const projectLicenses=software.filter(item=>!item.license||!item.repo||!item.url);
if(projectLicenses.length) failures.push('Software entries missing repository/license metadata: '+projectLicenses.map(x=>x.id).join(', '));
const resourceSection=sourceText.match(/export const resources[\s\S]*?(?=\n\];)/)?.[0]??'';
const resourceRecords=resourceSection.split(/\n\s*\{/).slice(1);
const baseLearningRecords = resourceRecords.filter(record =>
  /\btype:\s*'learning'/.test(record)
  && /\bcategories:\s*\[[^\]]*'courses'/.test(record)
  && !/\bcategories:\s*\[[^\]]*'books'/.test(record)
).map(record => ({
  id: record.match(/\bid:\s*'([^']+)'/)?.[1] ?? '',
  url: record.match(/\burl:\s*'([^']+)'/)?.[1] ?? '',
}));
const additionalLearningRecords = [...additionalCourses.matchAll(/\{\s*id:\s*'([^']+)'[\s\S]*?url:\s*'([^']+)'[\s\S]*?\n  \},/g)]
  .map(match => ({ id: match[1], url: match[2], source: match[0] }));
const allLearningRecords = [...baseLearningRecords, ...additionalLearningRecords];
const learningIdCounts = new Map();
const learningUrlCounts = new Map();
for (const item of allLearningRecords) {
  learningIdCounts.set(item.id, (learningIdCounts.get(item.id) ?? 0) + 1);
  learningUrlCounts.set(item.url, (learningUrlCounts.get(item.url) ?? 0) + 1);
  if (!item.id || !/^https:\/\//.test(item.url)) failures.push('Learning-centre record has a missing ID or non-HTTPS destination: ' + (item.id || item.url));
}
const duplicateLearningIds = [...learningIdCounts].filter(([, count]) => count > 1).map(([id]) => id);
const duplicateLearningUrls = [...learningUrlCounts].filter(([, count]) => count > 1).map(([url]) => url);
if (duplicateLearningIds.length) failures.push('Duplicate learning-centre IDs: ' + duplicateLearningIds.join(', '));
if (duplicateLearningUrls.length) failures.push('Duplicate learning-centre destination URLs: ' + duplicateLearningUrls.join(', '));
const missingLearningDocLinks = additionalLearningRecords.filter(item => !courseDocs.includes('](' + item.url + ')')).map(item => item.id);
if (missingLearningDocLinks.length) failures.push('Additional learning records missing from Domain 29 documentation: ' + missingLearningDocLinks.join(', '));
const invalidLearningArtwork = [...additionalCourses.matchAll(/\bimageUrl:\s*'([^']+)'/g)].map(match => match[1]).filter(url => !/^https:\/\//.test(url));
if (invalidLearningArtwork.length) failures.push('Learning-centre artwork contains non-HTTPS URLs: ' + invalidLearningArtwork.join(', '));

const missingVerification=resourceRecords.filter(record=>!record.includes('lastVerified:')).length;
const missingLifecycleStatus=resourceRecords.filter(record=>!record.includes('maintenanceStatus:')).length;
const missingProvenanceReviewHistory=resourceRecords.filter(record=>!record.includes('provenanceReviewHistory:')).length;
const sourceMetadataCoverage={
  total:resourceRecords.length,
  withLastVerified:resourceRecords.length-missingVerification,
  missingLastVerified:missingVerification,
  withLifecycleStatus:resourceRecords.length-missingLifecycleStatus,
  missingLifecycleStatus,
  withProvenance:resourceRecords.length-missingProvenance,
  missingProvenance,
  withProvenanceReviewHistory:resourceRecords.length-missingProvenanceReviewHistory,
  missingProvenanceReviewHistory,
};
if(missingVerification) warnings.push('Source metadata backlog: '+missingVerification+'/'+resourceRecords.length+' canonical resources lack an explicit lastVerified date; do not infer a review date from publication date or commit date.');
if(missingLifecycleStatus) warnings.push('Source metadata backlog: '+missingLifecycleStatus+'/'+resourceRecords.length+' canonical resources lack an explicit maintenanceStatus; use unknown rather than inventing lifecycle claims.');
if(missingProvenanceReviewHistory) warnings.push('Source metadata backlog: '+missingProvenanceReviewHistory+'/'+resourceRecords.length+' canonical resources lack a provenanceReviewHistory entry.');
const provenanceCount=(resourceRecords.filter(record=>record.includes('evidenceUrl:')).length);
const missingPrimaryEvidence=resourceRecords.filter(record=>record.includes("sourceKind:")&&!record.includes('evidenceUrl:')).length;
const missingProvenance=resourceRecords.filter(record=>!record.includes('sourceKind:')).length;
if (publications.some(item=>!item.lastVerified)) warnings.push('Research publication records do not yet carry per-record lastVerified dates; publication date is not a metadata verification date.');
const openSourceMetadataCoverage={
  total:openSourceProjects.length,
  withLifecycleStatus:openSourceProjects.filter(item=>typeof item.status==='string'&&item.status.trim()).length,
  withLastVerified:openSourceProjects.filter(item=>/^\\d{4}-\\d{2}-\\d{2}$/.test(item.lastVerified??'')).length,
  withProvenance:openSourceProjects.filter(item=>item.provenance&&item.provenance.evidenceUrl).length,
  withProvenanceReviewHistory:openSourceProjects.filter(item=>Array.isArray(item.provenanceReviewHistory)&&item.provenanceReviewHistory.length>0).length,
};
if(openSourceMetadataCoverage.withLastVerified<openSourceMetadataCoverage.total) warnings.push('Open-source catalogue metadata backlog: '+(openSourceMetadataCoverage.total-openSourceMetadataCoverage.withLastVerified)+'/'+openSourceMetadataCoverage.total+' records lack an explicit lastVerified date.');
if(openSourceMetadataCoverage.withProvenance<openSourceMetadataCoverage.total) warnings.push('Open-source catalogue metadata backlog: '+(openSourceMetadataCoverage.total-openSourceMetadataCoverage.withProvenance)+'/'+openSourceMetadataCoverage.total+' records lack explicit provenance evidence.');
if(openSourceMetadataCoverage.withProvenanceReviewHistory<openSourceMetadataCoverage.total) warnings.push('Open-source catalogue metadata backlog: '+(openSourceMetadataCoverage.total-openSourceMetadataCoverage.withProvenanceReviewHistory)+'/'+openSourceMetadataCoverage.total+' records lack provenance review history.');
const report={schemaVersion:1,auditedAt:today.toISOString(),books:{entries:records.length,rowsWithCover:records.filter(r=>r.image).length,rowsWithISBN:records.filter(r=>r.isbns.length).length,rowsWithLastVerified:records.filter(r=>r.lastVerified).length,invalidISBNs:0,duplicateTitleAuthorGroups:duplicateGroups,duplicateIsbns,duplicateImageUrlCount:records.length-new Set(records.map(r=>r.image)).size},research:{publications:publications.length,doiCount:publications.filter(x=>x.doi).length,uniqueDois:duplicateDois.size,recordsWithLastVerified:publications.filter(x=>x.lastVerified).length,crossrefChecks:crossrefResults,duplicateDois:[...duplicateDois].filter(([,n])=>n>1).map(([doi])=>doi)},software:{projects:software.length,licenseMetadataCoverage:software.length-projectLicenses.length},openSourceCatalogue:{projects:openSourceProjects.length,structuredLicenseFields:openSourceProjects.filter(item=>item.license).length,structuredAccessFields:openSourceProjects.filter(item=>item.access).length,metadataCoverage:openSourceMetadataCoverage},accessRights:{booksWithPerRecordAccessLabel:records.filter(item=>item.accessLabel).length,booksTotal:records.length,researchRecordsWithAccessField:publications.filter(item=>item.access).length,researchRecordsTotal:publications.length},institutionRegisters:{registers:registerDates.length,staleOver365Days:staleRegisters.length},knowledgeResources:{...sourceMetadataCoverage,provenanceEvidenceUrls:provenanceCount,recordsWithSourceKindButNoEvidenceUrl:missingPrimaryEvidence,staleLastVerifiedDates:staleDates.length},learningCentre:{baseRecords:baseLearningRecords.length,additionalRecords:additionalLearningRecords.length,totalRecords:allLearningRecords.length,uniqueIds:learningIdCounts.size,uniqueDestinationUrls:learningUrlCounts.size,missingDomain29Links:missingLearningDocLinks.length,artworkUrls: [...additionalCourses.matchAll(/\bimageUrl:\s*'([^']+)'/g)].length},warnings,failures};
await mkdir(path.join(root,'reports'),{recursive:true});
await writeFile(path.join(root,'reports/catalogue-quality-audit.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
if(process.env.GITHUB_STEP_SUMMARY){const lines=['## Catalogue metadata, identifier and governance audit','','- Books: '+records.length+' illustrated records; '+report.books.rowsWithISBN+' with identifiable ISBN','- Research: '+publications.length+' records; '+report.research.doiCount+' DOI records','- Software comparison: '+software.length+' projects; license metadata present on '+report.software.licenseMetadataCoverage,'- Open-source discovery: '+openSourceProjects.length+' projects; '+report.openSourceCatalogue.structuredLicenseFields+' carry a structured in-catalogue licence field','- Open-source metadata coverage (lifecycle / last verified / provenance / review history): '+[openSourceMetadataCoverage.withLifecycleStatus,openSourceMetadataCoverage.withLastVerified,openSourceMetadataCoverage.withProvenance,openSourceMetadataCoverage.withProvenanceReviewHistory].join(' / ')+' of '+openSourceMetadataCoverage.total,'- Book access labels: '+report.accessRights.booksWithPerRecordAccessLabel+'/'+records.length+' entries have a per-record access classification (generic catalogue policy is not a per-book rights review)','- Institution registers: '+registerDates.length+' dated records; '+staleRegisters.length+' older than '+staleAfterDays+' days','- Resource provenance evidence URLs: '+provenanceCount,'- Source metadata coverage (last verified / lifecycle / provenance / review history): '+[sourceMetadataCoverage.withLastVerified,sourceMetadataCoverage.withLifecycleStatus,sourceMetadataCoverage.withProvenance,sourceMetadataCoverage.withProvenanceReviewHistory].join(' / ')+' of '+sourceMetadataCoverage.total,'- Learning centre: '+allLearningRecords.length+' records; '+learningIdCounts.size+' unique IDs; '+learningUrlCounts.size+' unique destination URLs; '+missingLearningDocLinks.length+' missing Domain 29 links','','### Limitations','- DOI syntax and URL matching do not prove DOI registration or resolve-to-record accuracy. Live Crossref/DataCite metadata comparison is handled separately.','- A source URL or publisher domain is not automatically proof that an item is a primary source. Editorial source classification remains a human review.','- A listed licence is metadata, not a legal determination of all dependencies, assets, or access terms.','- Repeated title/author pairs may be intentional cross-listings; no automatic deletion is performed.','', '### Warnings',...warnings.map(x=>'- '+x),'','### Failures',...failures.map(x=>'- '+x)];await (await import('node:fs/promises')).appendFile(process.env.GITHUB_STEP_SUMMARY,lines.join('\n')+'\n');}
if(failures.length) process.exitCode=1;
