/* Process page. Counts come from site-stats.json, generated at deploy time. */
import {icon} from './icons.mjs';
const el=id=>document.getElementById(id);
const REPO='https://github.com/aiwlulu/daily-brief-site';
let lang='en',stats=null;
try{const saved=new URLSearchParams(location.search).get('lang')||localStorage.getItem('brief-lang');if(saved==='zh'||saved==='en')lang=saved;}catch{}
const node=(tag,text,className)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(className)n.className=className;return n;};
const box=(tag,className,...children)=>{const n=node(tag,undefined,className);n.append(...children);return n;};
const copy={
 en:{
  title:'How it’s made · Daily Brief',sub:'BUSINESS & TECHNOLOGY',home:'Latest edition',repo:'Source on GitHub',
  h1:'AI does the research. Rules and code decide what gets published.',
  intro:'Supply-chain news for Taiwan and Southeast Asia is spread across filings, agency reports and trade press in several languages. Daily Brief turns it into one bilingual page a day that can be scanned in minutes and traced back to its sources.',
  stats:s=>[[s.editions,'daily editions'],[s.stories,'stories'],[s.sources,'source citations'],[s.sourceSites,'source sites'],[s.figures,'structured figures']],
  since:s=>'Counted from the published data files, '+s.firstDate+' to '+s.latestDate+'.',
  flow:'From research to the live page',
  steps:[
   ['Research','AI','Searches the last 72 hours and drops hype, promotion and price-only stories.'],
   ['Source check','AI','Opens each link, prefers primary documents and marks claims with limited sourcing.'],
   ['Bilingual edit','AI','Writes the same facts in Traditional Chinese and English as structured data.'],
   ['Validation','Code','Stops the deployment when a required field, date, source link or Excel file breaks the rules.'],
   ['Deployment','Code','Publishes the site, then requests the live edition and downloads to confirm they respond.']],
  roles:'Who is responsible for what',
  role:[
   ['Person','Sets the scope and editorial rules, starts each run, and turns recurring mistakes into new rules or tests.'],
   ['AI','Finds, reads, compares and drafts. It must attribute every number and state what is still unknown.'],
   ['Code','Draws every chart from the data, checks structure and blocks a faulty release. It cannot judge whether a claim is true.']],
  caseTitle:'One failure, and what changed',
  caseLead:'On November 5, 2026, the AI committed the next day’s edition with damaged Excel files.',
  events:[['23:00','The first deployment stops: the workbook’s XML is not well formed. The live site keeps the previous edition.'],
   ['23:04 to 23:11','Three repairs fail the same gate, for a stale file hash and malformed XML.'],
   ['23:16','A script rebuilds the workbooks with openpyxl. Validation passes and the edition goes live.']],
  lesson:'The rule now: the AI never writes Excel files by hand. A script builds them, or the run stops and reports the problem.',
  log:'See the fix in the commit history',rules:'Read the full editorial rules',
 },
 zh:{
  title:'製作流程｜Daily Brief',sub:'商業與科技日報',home:'最新一期',repo:'GitHub 原始碼',
  h1:'AI 負責研究，規則與程式決定能否發布。',
  intro:'台灣與東南亞的供應鏈新聞，散落在公告、通訊社與產業媒體，而且語言不一。Daily Brief 每天整理成一頁中英雙語內容，幾分鐘就能掃完，每則都能回到來源查證。',
  stats:s=>[[s.editions,'期日報'],[s.stories,'則新聞'],[s.sources,'筆來源引用'],[s.sourceSites,'個來源網站'],[s.figures,'筆結構化數據']],
  since:s=>'由已發布的資料檔統計，期間為 '+s.firstDate+' 至 '+s.latestDate+'。',
  flow:'從研究到上線',
  steps:[
   ['蒐集','AI','搜尋近 72 小時的進展，排除炒作、宣傳與只談股價的題材。'],
   ['來源查核','AI','逐一開啟連結，優先採用一手文件，來源有限的說法會標明。'],
   ['雙語編輯','AI','以結構化資料寫成繁體中文與英文，兩版事實一致。'],
   ['自動檢查','程式','必要欄位、日期、來源連結或 Excel 不符規則，就停止部署。'],
   ['部署','程式','發布後再連線確認，線上刊期與下載檔都能正常讀取。']],
  roles:'人、AI 與程式的分工',
  role:[
   ['人','訂定題材範圍與編輯規則，啟動每日流程，並把重複出現的錯誤寫成新規則或測試。'],
   ['AI','搜尋、閱讀、比對與撰稿。每個數字都要標明出處，也要寫出尚未確認的部分。'],
   ['程式','依資料繪製所有圖表、檢查結構並攔下有問題的版本。程式無法判斷說法是否屬實。']],
  caseTitle:'一次失敗，以及後來的改變',
  caseLead:'2026 年 11 月 5 日，AI 提交的隔天刊期附有損壞的 Excel 檔。',
  events:[['23:00','第一次部署被攔下，原因是活頁簿的 XML 格式錯誤。線上網站維持前一期。'],
   ['23:04 至 23:11','連續 3 次修補都沒通過同一道檢查，原因是檔案雜湊過期與 XML 格式錯誤。'],
   ['23:16','改用腳本以 openpyxl 重建活頁簿，通過檢查後上線。']],
  lesson:'現在的規則：AI 不手寫 Excel 檔。一律由腳本產生，無法執行就停止並回報。',
  log:'檢視修正的 commit 紀錄',rules:'閱讀完整編輯規則',
 }
};
const theme=()=>document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
function link(text,href){const a=node('a',undefined,'text-link');a.href=href;a.append(node('span',text),icon('external'));return a;}
function render(){
 const c=copy[lang],zh=lang==='zh',dark=theme()==='dark';
 document.documentElement.lang=zh?'zh-Hant':'en';document.title=c.title;
 el('brand-sub').textContent=c.sub;el('home-link').textContent=c.home;el('repo-link').textContent=c.repo;
 el('nav').setAttribute('aria-label',zh?'閱讀設定':'Reading settings');
 el('lang').textContent=zh?'EN':'中';el('lang').setAttribute('aria-label',zh?'Switch to English':'切換為繁體中文');
 const label=dark?(zh?'切換為淺色':'Light theme'):(zh?'切換為深色':'Dark theme');
 el('theme').replaceChildren(icon(dark?'sun':'moon'));el('theme').setAttribute('aria-label',label);el('theme').dataset.tooltip=label;
 document.querySelector('meta[name=theme-color]').content=dark?'#0f1714':'#f7f6f1';
 const parts=[node('h1',c.h1),node('p',c.intro,'how-intro')];
 if(stats){
  const n=new Intl.NumberFormat(zh?'zh-TW':'en');
  parts.push(box('dl','how-stats',...c.stats(stats).map(([value,text])=>box('div','',node('dt',text),node('dd',n.format(value))))),node('p',c.since(stats),'how-note'));
 }
 parts.push(node('h2',c.flow),box('ol','how-flow',...c.steps.map(([name,who,text])=>box('li',who==='AI'?'':'is-code',node('span',who,'how-who'),node('h3',name),node('p',text)))));
 parts.push(node('h2',c.roles),box('dl','how-roles',...c.role.map(([who,text])=>box('div','',node('dt',who),node('dd',text)))));
 parts.push(node('h2',c.caseTitle),node('p',c.caseLead,'how-intro'),
  box('ol','how-case',...c.events.map(([time,text])=>box('li','',node('time',time),node('p',text)))),
  node('p',c.lesson,'how-lesson'),
  box('p','how-links',link(c.log,REPO+'/commit/bfb9297'),link(c.rules,REPO+'/blob/main/AGENTS.md')));
 el('how').replaceChildren(...parts);
}
el('lang').onclick=()=>{lang=lang==='zh'?'en':'zh';try{localStorage.setItem('brief-lang',lang);}catch{}render();};
el('theme').onclick=()=>{const next=theme()==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('brief-theme',next);}catch{}render();};
render();
fetch('./site-stats.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(value=>{stats=value;if(stats)render();}).catch(()=>{});
