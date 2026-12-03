import test from 'node:test';
import assert from 'node:assert/strict';
import {siteStats} from './site-stats.mjs';

test('site stats count citations, types and distinct hostnames across editions',()=>{
 const primary={url:'https://news.example/first',type:'First-hand'};
 const editions=[
  {date:'2026-10-14',stories:[{sources:[primary,{url:'https://news.example:443/second',type:'Second-hand'}],metrics:[{},{}]}]},
  {date:'2026-10-12',stories:[{sources:[primary,{url:'https://report.example/',type:'Source-limited'}]}]},
 ];
 const generatedAt='2026-10-15T00:00:00.000Z';
 assert.deepEqual(siteStats(editions,[{}],2,generatedAt),{
  editions:2,firstDate:'2026-10-12',latestDate:'2026-10-14',stories:2,sources:4,
  sourceSites:2,firstHandShare:.5,figures:2,calendarEvents:1,unitTests:2,generatedAt
 });
 assert.equal(siteStats([],[],0,generatedAt).firstHandShare,0);
});
