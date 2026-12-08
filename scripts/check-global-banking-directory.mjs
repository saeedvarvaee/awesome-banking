import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadLocaleRegistry } from './lib/locale-registry.mjs';
import ts from 'typescript';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const sourcePath=path.join(root,'src/data/global-banking-directory.ts');
const source=await readFile(sourcePath,'utf8');
const ast=ts.createSourceFile(sourcePath,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TS);
const failures=[];
function keyName(node){return ts.isIdentifier(node)||ts.isStringLiteral(node)?node.text:null;}
function literal(node){
 if(ts.isStringLiteral(node)||ts.isNoSubstitutionTemplateLiteral(node))return node.text;
 if(ts.isNumericLiteral(node))return Number(node.text);
 if(node.kind===ts.SyntaxKind.TrueKeyword)return true;
 if(node.kind===ts.SyntaxKind.FalseKeyword)return false;
 if(node.kind===ts.SyntaxKind.NullKeyword)return null;
 if(ts.isArrayLiteralExpression(node))return node.elements.map(literal);
 if(ts.isObjectLiteralExpression(node)){const out={};for(const p of node.properties){if(!ts.isPropertyAssignment(p))continue;const k=keyName(p.name);if(k!==null)out[k]=literal(p.initializer);}return out;}
 return undefined;
}
const arrays={};
function visit(node){
 if(ts.isVariableDeclaration(node)&&ts.isIdentifier(node.name)&&node.initializer&&ts.isArrayLiteralExpression(node.initializer)){
  const name=node.name.text;if(['countries','bankSeeds','organizationSeeds','sources'].includes(name))arrays[name]=literal(node.initializer);
 }
 ts.forEachChild(node,visit);
}
visit(ast);
if(ast.parseDiagnostics.length)failures.push('Directory registry has TypeScript syntax errors.');
for(const name of ['countries','bankSeeds','organizationSeeds','sources'])if(!Array.isArray(arrays[name]))failures.push('Missing literal registry array: '+name);
const countries=arrays.countries??[],banks=arrays.bankSeeds??[],orgs=arrays.organizationSeeds??[],sources=arrays.sources??[];
const unique=(items,key,label)=>{const values=items.map(x=>Array.isArray(x)?x[0]:x[key]);if(new Set(values).size!==values.length)failures.push('Duplicate '+label+' identifiers.');};
unique(countries,'code','country codes');unique(banks,'id','institution');unique(orgs,'id','organization');unique(sources,'id','source');
const countryCodes=new Set(countries.map(c=>c.code));
const bankIds=new Set(banks.map(b=>b[0]));
const sourceIds=new Set(sources.map(s=>s.id));
const validRegions=new Set(['Europe','North America','Asia-Pacific','Middle East','Africa','Latin America & Caribbean','Global']);
for(const c of countries){
 if(!/^[A-Z]{2}$/.test(c.code??''))failures.push('Invalid ISO alpha-2 country code: '+c.code);
 if(!c.name?.trim()||!validRegions.has(c.region))failures.push('Missing country name or invalid region: '+c.code);
 if(!sourceIds.has('source-iso3166')||!c.sourceReferences?.includes('source-iso3166'))failures.push('Missing ISO country-code evidence for '+c.code);
 if(c.centralBankId&&!bankIds.has(c.centralBankId))failures.push('Broken central-bank reference for '+c.code);
 if(c.centralBankId&&c.coverageStatus!=='selective')failures.push('Country has a central-bank link but is not marked selective: '+c.code);
 if(!c.centralBankId&&c.coverageStatus!=='not-yet-profiled')failures.push('Country without a central-bank link must be marked not-yet-profiled: '+c.code);
}
for(const seed of banks){
 const [id,name,code,region,category,subtype,website,sourceId]=seed;
 if(!name||!countryCodes.has(code)||!validRegions.has(region)||!subtype)failures.push('Invalid institution seed: '+id);
 if(!['central-bank','monetary-authority'].includes(category))failures.push('Invalid institution category: '+id);
 if(!sourceIds.has(sourceId))failures.push('Missing institution source reference: '+id);
 try{const u=new URL(website);if(u.protocol!=='https:'||u.username||u.password)throw Error();}catch{failures.push('Invalid institution website: '+id);}
}
for(const seed of orgs){
 const [id,name,region,category,scope,description,website,sourceId]=seed;
 if(!name||!validRegions.has(region)||!description)failures.push('Invalid organization seed: '+id);
 if(!['international-financial-institution','standard-setter','supervisory-organization','industry-association','financial-infrastructure','development-network'].includes(category))failures.push('Invalid organization category: '+id);
 if(!['regional','global'].includes(scope))failures.push('Invalid organization scope: '+id);
 if(!sourceIds.has(sourceId))failures.push('Missing organization source reference: '+id);
 try{const u=new URL(website);if(u.protocol!=='https:'||u.username||u.password)throw Error();}catch{failures.push('Invalid organization website: '+id);}
}
for(const src of sources){
 if(!src.title||!src.organization||!src.claimSupported)failures.push('Incomplete source metadata: '+src.id);
 try{const u=new URL(src.url);if(u.protocol!=='https:'||u.username||u.password)throw Error();}catch{failures.push('Invalid evidence URL: '+src.id);}
}
if(countries.length!==20)failures.push('Expected 20 requested country profiles; found '+countries.length+'.');
if(banks.length<10)failures.push('Institution seed coverage unexpectedly small: '+banks.length+'.');
if(orgs.length<6)failures.push('Organization seed coverage unexpectedly small: '+orgs.length+'.');
for(const c of countries.filter(x=>x.centralBankId)){
 const bank=banks.find(x=>x[0]===c.centralBankId);
 if(!bank||bank[2]!==c.code)failures.push('Country-to-central-bank jurisdiction mismatch: '+c.code);
}
if(!source.includes("verificationStatus:'needs-review'"))failures.push('Initial records must remain Needs Review until a substantive source review is recorded.');
if(!source.includes('humanReviewRequired:true')||!source.includes('publicationApproved:false'))failures.push('Person profile model must enforce human review before publication.');
if(!source.includes("type:'central-bank-of'"))failures.push('Explicit typed relationship model is missing.');
const locales=(await loadLocaleRegistry()).map((locale)=>locale.code);
const profiles=[...banks.map(x=>x[0]),...orgs.map(x=>x[0])];
const base='/awesome-banking';
for(const locale of locales){
 const routes=[
  path.join(root,'dist',locale,'directory','index.html'),
  ...profiles.map(id=>path.join(root,'dist',locale,'directory',id,'index.html')),
  ...countries.map(c=>path.join(root,'dist',locale,'directory','countries',c.code,'index.html')),
 ];
 for(const route of routes){try{await access(route);}catch{failures.push('Missing generated route: '+path.relative(path.join(root,'dist'),route));}}
 const landing=await readFile(path.join(root,'dist',locale,'directory','index.html'),'utf8').catch(()=> '');
 for(const marker of ['dir-query','dir-type','dir-region','dir-country','aria-live','data-search'])if(!landing.includes(marker))failures.push('Directory search/filter control missing '+marker+' on '+locale+'.');
}
const sitemap=await readFile(path.join(root,'dist','sitemap.xml'),'utf8').catch(()=> '');
for(const locale of locales){
 if(!sitemap.includes(base+'/'+locale+'/directory/'))failures.push('Directory landing route missing from sitemap: '+locale);
 for(const id of profiles)if(!sitemap.includes(base+'/'+locale+'/directory/'+id+'/'))failures.push('Profile route missing from sitemap: '+locale+'/'+id);
 for(const c of countries)if(!sitemap.includes(base+'/'+locale+'/directory/countries/'+c.code+'/'))failures.push('Country route missing from sitemap: '+locale+'/'+c.code);
}
if(failures.length){console.error('Global Banking Directory validation failed:');for(const f of failures)console.error('- '+f);process.exit(1);}
console.log('Global Banking Directory validation passed: '+banks.length+' institutions, '+orgs.length+' organizations, '+countries.length+' country profiles, '+sources.length+' source records, '+banks.length+' explicit country relationships, '+profiles.length+' entity profiles and '+locales.length+' localized route sets. Unique IDs, ISO alpha-2 references, typed categories, HTTPS sources, provenance references, conservative verification states, person-review guardrails, search controls, generated routes and sitemap entries checked.');
