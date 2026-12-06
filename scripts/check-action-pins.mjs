import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('.github/workflows'); const files=[];
async function walk(dir){ for(const entry of await readdir(dir,{withFileTypes:true})){const absolute=path.join(dir,entry.name);if(entry.isDirectory())await walk(absolute);else if(entry.isFile()&&/\.ya?ml$/i.test(entry.name))files.push(absolute);} }
await walk(root); const violations=[];
for(const file of files){const source=await readFile(file,'utf8');for(const [index,line] of source.split('\n').entries()){const match=line.match(/^\s*uses:\s*([^\s#]+)/);if(!match||match[1].startsWith('./'))continue;const revision=match[1].slice(match[1].lastIndexOf('@')+1);if(!/^[a-f0-9]{40}$/i.test(revision))violations.push(path.relative(process.cwd(),file)+':'+(index+1)+' uses mutable or unpinned reference '+match[1]);}}
if(violations.length){console.error(violations.join('\n'));process.exitCode=1;}else console.log('All third-party GitHub Actions are pinned to full 40-character commit SHAs ('+files.length+' workflow files scanned).');
