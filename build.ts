// CDC/NCHS Socrata w9j2-ggv5 and 6rkc-nb2q, retrieved 2026-12-10.
// Public Domain U.S. Government (USGOV_WORKS): https://www.usa.gov/government-works
// Offline frozen build. Keep numeric source strings unchanged in CSV output.
import assert from 'node:assert/strict';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('./',import.meta.url);
const manifest=JSON.parse(await readFile(new URL('archive/manifest.json',root),'utf8'));
assert.equal(manifest.length,6,'Expected data, metadata and count responses for both sources');
for(const entry of manifest){
 const bytes=await readFile(new URL('archive/'+entry.file,root));
 assert.equal(bytes.length,entry.bytes,`Byte count: ${entry.file}`);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),entry.sha256,`Checksum: ${entry.file}`);
}
async function read(name){return JSON.parse(await readFile(new URL('archive/'+name+'.json',root),'utf8'));}
const rates=await read('death-rates-life-expectancy'),causes=await read('major-causes');
for(const [data,count,meta,expected,id] of [[rates,'death-rates-count','death-rates-metadata',1071,'w9j2-ggv5'],[causes,'major-causes-count','major-causes-metadata',595,'6rkc-nb2q']]){
 assert.ok(Array.isArray(data));assert.equal(data.length,expected);
 const countRows=await read(count);assert.equal(countRows.length,1);assert.equal(Number(countRows[0].count),data.length,'API count proves complete download');
 const metadata=await read(meta);assert.equal(metadata.id,id);assert.equal(metadata.licenseId,'USGOV_WORKS');
}
const races=['All Races','Black','White'],sexes=['Both Sexes','Female','Male'];
const causeNames=['Accidents','Cancer','Heart Disease','Influenza and Pneumonia','Stroke'];
function year(v){assert.match(v,/^\d{4}$/);assert.ok(+v>=1900&&+v<=2018);return v;}
function number(v){assert.equal(typeof v,'string');assert.match(v,/^\d+(?:\.\d+)?$/);assert.ok(Number.isFinite(+v));return v;}
function shape(row,required,optional=[]){assert.deepEqual(Object.keys(row).filter(k=>!optional.includes(k)).sort(),required.slice().sort());}
function coverage(y){return +y<1933?'Death Registration States (changing coverage)':'United States';}
function raceNote(r,y){return r==='Black'?(+y<1960?'source_label_conflicts_with_documented_availability':+y<1968?'historical_race_categories_inconsistent':'historical_race_definitions_apply'):'historical_race_definitions_apply';}
const rateRows=rates.map(r=>{
 shape(r,['year','race','sex','mortality'],['average_life_expectancy']);
 year(r.year);assert.ok(races.includes(r.race));assert.ok(sexes.includes(r.sex));
 const missing=r.average_life_expectancy===undefined;
 assert.equal(missing,r.year==='2018'&&r.race!=='All Races','Only six documented 2018 race-specific life expectancies may be absent');
 return {year:r.year,race:r.race,sex:r.sex,age_adjusted_death_rate_per_100000:number(r.mortality),life_expectancy_years:missing?'':number(r.average_life_expectancy),geographic_coverage:coverage(r.year),race_comparability_note:raceNote(r.race,r.year)};
}).sort((a,b)=>a.year.localeCompare(b.year)||a.race.localeCompare(b.race)||a.sex.localeCompare(b.sex));
const causeRows=causes.map(r=>{
 shape(r,['year','leading_causes','age_adjusted_death_rate']);year(r.year);assert.ok(causeNames.includes(r.leading_causes));
 return {year:r.year,cause:r.leading_causes,age_adjusted_death_rate_per_100000:number(r.age_adjusted_death_rate),geographic_coverage:coverage(r.year)};
}).sort((a,b)=>a.year.localeCompare(b.year)||a.cause.localeCompare(b.cause));
function checkGrid(rows,key,expectedPerYear){
 const keys=rows.map(r=>key.map(k=>r[k]).join('|'));assert.equal(new Set(keys).size,rows.length,'Duplicate primary key');
 for(let y=1900;y<=2018;y++)assert.equal(rows.filter(r=>+r.year===y).length,expectedPerYear,`Incomplete year ${y}`);
}
checkGrid(rateRows,['year','race','sex'],9);checkGrid(causeRows,['year','cause'],5);
assert.equal(rateRows.filter(r=>r.life_expectancy_years==='').length,6);
for(const [y,life,rate] of [['1900','47.3','2518.0'],['1917','50.9',null],['1918','39.1',null],['1919','54.7',null],['2018','78.7','723.6']]){
 const row=rateRows.find(r=>r.year===y&&r.race==='All Races'&&r.sex==='Both Sexes');
 assert.equal(row.life_expectancy_years,life,`Life expectancy anchor ${y}`);if(rate)assert.equal(row.age_adjusted_death_rate_per_100000,rate,`Mortality anchor ${y}`);
}
// CSV writer adapted from DataPressr's wrangling-idioms.mjs.
function csv(rows){const cols=Object.keys(rows[0]);const esc=v=>/[",\r\n]/.test(String(v))?'"'+String(v).replace(/"/g,'""')+'"':String(v);return cols.join(',')+'\n'+rows.map(r=>cols.map(c=>esc(r[c])).join(',')).join('\n')+'\n';}
await mkdir(new URL('data/',root),{recursive:true});
await writeFile(new URL('data/death-rates-life-expectancy.csv',root),csv(rateRows));
await writeFile(new URL('data/major-causes.csv',root),csv(causeRows));
console.log(JSON.stringify({death_rate_rows:rateRows.length,cause_rows:causeRows.length,missing_life_expectancy:6,years:[1900,2018],mortality_decline_percent:(1-723.6/2518)*100},null,2));
