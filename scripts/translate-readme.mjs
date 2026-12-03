import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const SOURCE = "README.md";
const API_URL = "https://translation.googleapis.com/language/translate/v2";
const BT = String.fromCharCode(96);
const locales = [
  ["fa","README.fa.md","[English](README.md) · فارسی · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Français](README.fr.md)","> **یادداشت ترجمه:** این نسخه با Google Cloud Translation ترجمه ماشینی شده است. اصطلاحات تخصصی، ارجاعات و جزئیات فنی پیش از تأیید انسانی باید بازبینی شوند."],
  ["ar","README.ar.md","[English](README.md) · [فارسی](README.fa.md) · العربية · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Français](README.fr.md)","> **ملاحظة الترجمة:** أُعدّت هذه النسخة بالترجمة الآلية عبر Google Cloud Translation. يجب مراجعة المصطلحات المتخصصة والإحالات والتفاصيل التقنية قبل اعتمادها بشرياً."],
  ["zh-CN","README.zh-CN.md","[English](README.md) · [فارسی](README.fa.md) · [العربية](README.ar.md) · 简体中文 · [Español](README.es.md) · [हिन्दी](README.hi.md) · [Français](README.fr.md)","> **翻译说明：** 本版本由 Google Cloud Translation 自动翻译。正式采用前，仍需人工核查专业术语、引用和技术细节。"],
  ["es","README.es.md","[English](README.md) · [فارسی](README.fa.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · Español · [हिन्दी](README.hi.md) · [Français](README.fr.md)","> **Nota sobre la traducción:** Esta versión se ha generado mediante traducción automática con Google Cloud Translation. Los términos especializados, las referencias y los detalles técnicos requieren revisión humana antes de su aprobación."],
  ["hi","README.hi.md","[English](README.md) · [فارسی](README.fa.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · हिन्दी · [Français](README.fr.md)","> **अनुवाद संबंधी सूचना:** यह संस्करण Google Cloud Translation के स्वचालित अनुवाद से तैयार किया गया है। स्वीकृति से पहले विशेषज्ञ शब्दावली, संदर्भों और तकनीकी विवरणों की मानवीय समीक्षा आवश्यक है।"],
  ["fr","README.fr.md","[English](README.md) · [فارسی](README.fa.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · Français","> **Note sur la traduction :** Cette version a été générée automatiquement avec Google Cloud Translation. Les termes spécialisés, les références et les détails techniques doivent faire l’objet d’une vérification humaine avant validation."]
];
const terms = ["Awesome Banking","GitHub Pages","GitHub Actions","GitHub","Astro","TypeScript","JavaScript","Node.js","npm","API","APIs","URL","URLs","JSON","Markdown","README","CC0","BIS","IMF","FATF","IFSB","AML","KYC","ALM","RWA","ISO","SWIFT","SEPA","PSD2","PSD3","Basel III","Basel Committee","FinTech","Open Banking","Open Finance","OAuth","REST","GraphQL","HTML","CSS","CI/CD","Git","Python"];
const key = process.env.GOOGLE_TRANSLATE_API_KEY;
if (!key) throw new Error("Missing GOOGLE_TRANSLATE_API_KEY repository secret.");
const source = await readFile(SOURCE,"utf8");
const sourceHash = createHash("sha256").update(source).digest("hex");
const lines = source.replace(/\r\n/g,"\n").split("\n");

function esc(s){ return s.replace(/[.*+?^$()|[\]\\]/g,"\\$&"); }
function protect(line){
  const tokens=[];
  const keep=(v)=>{const marker="ZXQPH"+String(tokens.length).padStart(4,"0")+"XQZ";tokens.push([marker,v]);return marker;};
  if(line.includes("README.fa.md")&&line.includes("README.ar.md")&&line.includes("README.zh-CN.md")) return {text:line,tokens,skip:"selector"};
  const code=new RegExp(BT+"{1,3}[^"+BT+"]*"+BT+"{1,3}","g");
  const patterns=[
    /!\[/g,code,/\]\([^)]*\)/g,/<https?:\/\/[^>]+>/g,/&(?:[A-Za-z]+|#\d+|#x[0-9a-f]+);/gi,
    /https?:\/\/[^\s)<>"']+/g,/<[^>]+>/g,/\[[^\]]+\]:\s*\S+/g,
    /(?:^|[\s(])(?:\.{0,2}\/)?[\w./-]+\.(?:md|mjs|js|ts|json|ya?ml|svg|cff|csv|pdf|txt)(?=$|[\s),])/gi,
    /^\s{0,3}#{1,6}\s+/g,/^\s{0,3}>\s?/g,/^\s*(?:[-+*]|\d+[.)])\s+/g,
    /\*\*|__|~~|(?<!\\)[*_]|\|/g,/\[|\]/g
  ];
  let text=line;
  for(const p of patterns) text=text.replace(p,keep);
  for(const term of [...terms].sort((a,b)=>b.length-a.length)) text=text.replace(new RegExp("\\b"+esc(term)+"\\b","gi"),keep);
  return {text,tokens,skip:false};
}
function restore(text,tokens){
  for(const [marker,value] of tokens){if(text.split(marker).length-1!==1)throw new Error("Translation altered or duplicated protected Markdown token "+marker);text=text.replace(marker,value);}
  if(/ZXQPH\d{4}XQZ/.test(text))throw new Error("Protected Markdown token was corrupted.");
  return text;
}
async function translateBatch(q,target){
  const url=new URL(API_URL);url.searchParams.set("key",key);
  let response;
  for(let n=0;n<4;n++){
    response=await fetch(url,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({q,source:"en",target,format:"text"}),signal:AbortSignal.timeout(60000)});
    if(response.ok)break;
    const body=await response.text();
    if(![429,500,502,503,504].includes(response.status)||n===3)throw new Error("Google Translation HTTP "+response.status+": "+body.slice(0,300));
    await new Promise(r=>setTimeout(r,1000*2**n));
  }
  const data=await response.json();const out=data?.data?.translations;
  if(!Array.isArray(out)||out.length!==q.length)throw new Error("Invalid translation response for "+target);
  return out.map(x=>x.translatedText);
}
function slug(s){return s.toLowerCase().replace(/<[^>]*>/g,"").replaceAll(BT,"").replace(/[*_~]/g,"").replace(/[^\p{L}\p{N}\p{M}\s-]/gu,"").trim().replace(/\s+/g,"-").replace(/-+/g,"-");}
function anchorMap(src,dst){
  const map=new Map(),a=new Map(),b=new Map();
  const sh=src.map(x=>x.match(/^(#{1,6})\s+(.+)$/)),dh=dst.map(x=>x.match(/^(#{1,6})\s+(.+)$/));
  if(sh.filter(Boolean).length!==dh.filter(Boolean).length)throw new Error("Heading count changed.");
  for(let i=0;i<src.length;i++){if(!sh[i])continue;const x=slug(sh[i][2]),y=slug(dh[i][2]),xc=a.get(x)||0,yc=b.get(y)||0;a.set(x,xc+1);b.set(y,yc+1);map.set(xc?x+"-"+xc:x,yc?y+"-"+yc:y);}
  return map;
}
for(const [locale,file,selector,notice] of locales){
  const protectedLines=[];
  let fenceChar=null,fenceLength=0;
  for(const line of lines){
    const fence=line.match(new RegExp("^\\s{0,3}("+BT+"{3,}|~{3,})"));
    if(fenceChar){
      protectedLines.push({text:line,tokens:[],skip:"literal"});
      if(fence&&fence[1][0]===fenceChar&&fence[1].length>=fenceLength){fenceChar=null;fenceLength=0;}
      continue;
    }
    if(fence){fenceChar=fence[1][0];fenceLength=fence[1].length;protectedLines.push({text:line,tokens:[],skip:"literal"});continue;}
    protectedLines.push(protect(line));
  }
  if(fenceChar)throw new Error("Unclosed fenced code block in README.md.");
  const pending=[];
  for(let i=0;i<protectedLines.length;i++){const p=protectedLines[i];if(!p.skip&&/[A-Za-z]{2}/.test(p.text.replace(/ZXQPH\d{4}XQZ/g,"")))pending.push({i,text:p.text});}
  const translated=new Map();let batch=[],size=0;
  async function flush(){if(!batch.length)return;const out=await translateBatch(batch.map(x=>x.text),locale);batch.forEach((x,j)=>translated.set(x.i,out[j]));batch=[];size=0;}
  for(const item of pending){if(batch.length>=100||size+item.text.length>4500)await flush();batch.push(item);size+=item.text.length;}
  await flush();
  let out=lines.map((line,i)=>{const p=protectedLines[i];if(p.skip==="selector")return selector;if(p.skip==="literal")return line;return restore(translated.has(i)?translated.get(i):p.text,p.tokens);});
  const map=anchorMap(lines,out);
  out=out.map(line=>line.replace(/\]\(#([^)]+)\)/g,(whole,id)=>map.has(id)?"](#"+map.get(id)+")":whole));
  out=out.map(line=>line.replaceAll("https://saeedvarvaee.github.io/awesome-banking/en/","https://saeedvarvaee.github.io/awesome-banking/"+locale.toLowerCase()+"/"));
  const close=out.indexOf("</div>");if(close<0)throw new Error("README hero closing tag missing.");
  out.splice(close+1,0,"",notice);
  const marker="<!-- i18n-generated: locale="+locale+"; source-sha256="+sourceHash+"; provider=Google-Cloud-Translation-v2; review=required -->";
  const result=marker+"\n"+out.join("\n");
  await writeFile(file,result,"utf8");
  console.log("Generated "+file+" ("+result.length+" characters).");
}
console.log("All six localized README files generated from source SHA "+sourceHash+".");
