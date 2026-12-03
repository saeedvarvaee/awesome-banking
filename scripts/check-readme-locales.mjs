import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BT=String.fromCharCode(96);
const locales=[["fa","README.fa.md"],["ar","README.ar.md"],["zh-CN","README.zh-CN.md"],["es","README.es.md"],["hi","README.hi.md"],["fr","README.fr.md"]];
const source=readFileSync("README.md","utf8");
const sourceHash=createHash("sha256").update(source).digest("hex");
const markerPattern=/^<!-- i18n-generated: locale=([^;]+); source-sha256=([a-f0-9]{64}); provider=Google-Cloud-Translation-v2; review=required -->/;
function markdownLines(content){
  const out=[];let fence=null,length=0;
  for(const line of content.replace(/\r\n/g,"\n").split("\n")){
    const m=line.match(new RegExp("^\\s{0,3}("+BT+"{3,}|~{3,})"));
    if(fence){if(m&&m[1][0]===fence&&m[1].length>=length){fence=null;length=0;}continue;}
    if(m){fence=m[1][0];length=m[1].length;continue;}
    out.push(line);
  }
  if(fence)throw new Error("Unclosed fenced code block.");
  return out;
}
function slug(s){return s.toLowerCase().replace(/<[^>]*>/g,"").replaceAll(String.fromCharCode(96),"").replace(/[*_~]/g,"").replace(/[^\p{L}\p{N}\p{M}\s-]/gu,"").trim().replace(/\s+/g,"-").replace(/-+/g,"-");}
function headings(c){const seen=new Map();return markdownLines(c).flatMap(line=>{const m=line.match(/^(#{1,6})\s+(.+)$/);if(!m)return[];const base=slug(m[2]),n=seen.get(base)||0;seen.set(base,n+1);return[n?base+"-"+n:base];});}
function fenceCount(c){return[...c.matchAll(new RegExp("^\\s{0,3}(?:"+BT+"{3,}|~{3,})","gm"))].length;}
function links(c){return[...c.matchAll(/!?\[[^\]]*\]\([^)]+\)/g)].map(x=>x[0]);}
const items=locales.map(([code,path])=>{
  if(!existsSync(path))throw new Error("Missing "+path);
  const content=readFileSync(path,"utf8"),marker=content.split("\n",1)[0].match(markerPattern);
  return{code,path,content,marker};
});
const generated=items.filter(x=>x.marker).length;
if(generated===0){console.warn("Legacy localized README summaries detected. Full parity becomes enforceable after the translation workflow generates all six variants.");process.exit(0);}
if(generated!==locales.length)throw new Error("Only "+generated+" of six locale files have generated metadata. Regenerate all locales together.");
const sh=headings(source),sl=links(source),sf=fenceCount(source);
for(const item of items){
  if(item.marker[1]!==item.code)throw new Error(item.path+": locale marker mismatch.");
  if(item.marker[2]!==sourceHash)throw new Error(item.path+": stale translation; regenerate from current README.md.");
  const h=headings(item.content),l=links(item.content),f=fenceCount(item.content);
  if(h.length!==sh.length)throw new Error(item.path+": heading count differs from source.");
  if(l.length!==sl.length)throw new Error(item.path+": Markdown link/image count differs from source.");
  if(f!==sf)throw new Error(item.path+": fenced code block count differs from source.");
  for(const [,path] of [["en","README.md"],...locales])if(!item.content.includes(path))throw new Error(item.path+": language selector missing "+path);
  const set=new Set(h);
  for(const m of item.content.matchAll(/\]\(#([^)]+)\)/g))if(!set.has(m[1]))throw new Error(item.path+": unresolved heading anchor #"+m[1]);
  for(const m of item.content.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)){
    const target=m[1].split("#")[0];
    if(!target||/^(?:https?:|mailto:|tel:|data:)/i.test(target))continue;
    if(!existsSync(resolve(target)))throw new Error(item.path+": missing local target "+target);
  }
  console.log("Validated "+item.path+": "+h.length+" headings, "+l.length+" links/images, "+f+" fenced-code delimiters.");
}
console.log("All six localized README files are structurally synchronized with README.md.");
