// Optional explicit refresh; the build and metadata remain frozen until reviewed.
import {readFile,writeFile,access} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('./',import.meta.url);
const manifestPath=new URL('archive/manifest.json',root);
const manifest=JSON.parse(await readFile(manifestPath,'utf8'));
let complete=true;
for(const entry of manifest){try{await access(new URL('archive/'+entry.file,root));}catch{complete=false;}}
if(complete&&!process.argv.includes('--refresh'))console.log('Reusing archive. Use --refresh only when preparing a reviewed new snapshot.');
else{
 const downloaded=[];
 for(const entry of manifest){
  let bytes;
  for(let attempt=0;attempt<3;attempt++){
   try{
    const response=await fetch(entry.url,{headers:{'User-Agent':'DataPressr/1.0 (+https://github.com/datasets/datapressr)'},signal:AbortSignal.timeout(60000)});
    if(!response.ok)throw new Error(`HTTP ${response.status}`);
    bytes=Buffer.from(await response.arrayBuffer());const json=JSON.parse(bytes.toString());
    if(!json||json.error||json.message)throw new Error('API error payload');break;
   }catch(error){if(attempt===2)throw error;await new Promise(r=>setTimeout(r,1000*(attempt+1)));}
  }
  downloaded.push({entry,bytes});
  await new Promise(r=>setTimeout(r,200));
 }
 for(const [dataFile,countFile] of [['death-rates-life-expectancy.json','death-rates-count.json'],['major-causes.json','major-causes-count.json']]){
  const data=JSON.parse(downloaded.find(d=>d.entry.file===dataFile).bytes.toString());
  const count=JSON.parse(downloaded.find(d=>d.entry.file===countFile).bytes.toString());
  if(!Array.isArray(data)||data.length>=50000||Number(count[0]?.count)!==data.length)throw new Error('Incomplete or changed API snapshot');
 }
 const next=[];
 for(const {entry,bytes} of downloaded){await writeFile(new URL('archive/'+entry.file,root),bytes);next.push({...entry,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex'),retrieved:new Date().toISOString()});}
 await writeFile(manifestPath,JSON.stringify(next,null,2)+'\n');
 console.log('Downloaded new snapshot. Review coverage, source definitions, anchors, provenance and frozen metadata before publishing.');
}
