import fs from 'node:fs';
import {pathToFileURL} from 'node:url';

export function siteStats(editions,events,unitTests,generatedAt){
 const dates=editions.map(e=>e.date).sort();
 const stories=editions.flatMap(e=>e.stories);
 const sources=stories.flatMap(s=>s.sources);
 const sites=new Set(sources.map(s=>new URL(s.url).hostname));
 const firstHand=sources.filter(s=>s.type==='First-hand').length;
 return {
  editions:editions.length,firstDate:dates[0]??null,latestDate:dates.at(-1)??null,
  stories:stories.length,sources:sources.length,sourceSites:sites.size,
  firstHandShare:sources.length?firstHand/sources.length:0,
  figures:stories.reduce((total,s)=>total+(s.metrics?.length??0),0),
  calendarEvents:events.length,unitTests,generatedAt
 };
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const docs=new URL('../docs/',import.meta.url),scripts=new URL('./',import.meta.url);
 const read=file=>JSON.parse(fs.readFileSync(new URL(file,docs),'utf8'));
 const editions=read('editions/index.json').editions.map(e=>read(e.path));
 const unitTests=fs.readdirSync(scripts).filter(file=>file.endsWith('.test.mjs'))
  .reduce((total,file)=>total+(fs.readFileSync(new URL(file,scripts),'utf8').match(/^\s*test\(/gm)?.length??0),0);
 const stats=siteStats(editions,read('events.json').events,unitTests,new Date().toISOString());
 fs.writeFileSync(new URL('site-stats.json',docs),JSON.stringify(stats,null,2)+'\n');
}
