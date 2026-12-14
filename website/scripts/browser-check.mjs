import {spawn} from 'node:child_process';
import {mkdtemp,rm,mkdir,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const origin=process.env.PREVIEW_URL || 'http://localhost:4321';
const profile=await mkdtemp(join(tmpdir(),'skoolio-site-browser-'));
const browser=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--no-first-run','--no-default-browser-check','--disable-background-networking','--remote-debugging-port=0',`--user-data-dir=${profile}`,'about:blank'],{stdio:['ignore','ignore','pipe']});
let ws;
try {
 const endpoint=await new Promise((resolve,reject)=>{let output='';const timer=setTimeout(()=>reject(Error('Chrome startup timeout')),15000);browser.stderr.on('data',bytes=>{output+=bytes;const match=output.match(/DevTools listening on (ws:\/\/[^\s]+)/);if(match){clearTimeout(timer);resolve(match[1]);}});browser.on('error',reject);});
 ws=new WebSocket(endpoint);await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject;});let seq=0;const pending=new Map();const errors=[];
 ws.onmessage=({data})=>{const msg=JSON.parse(data);if(msg.id){const p=pending.get(msg.id);pending.delete(msg.id);msg.error?p?.reject(msg.error):p?.resolve(msg.result);}if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails.text);};
 const call=(method,params={},sessionId)=>new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params,sessionId}));});
 const {targetId}=await call('Target.createTarget',{url:'about:blank'});const {sessionId}=await call('Target.attachToTarget',{targetId,flatten:true});const c=(m,p={})=>call(m,p,sessionId);
 await c('Page.enable');await c('Runtime.enable');
 const evaluate=async expression=>(await c('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
 const loadImages=async()=>{const failures=await evaluate("Promise.all(Array.from(document.images).map(async img=>{img.loading='eager';try{await img.decode();return img.naturalWidth>0?null:img.src;}catch{return img.src;}})).then(results=>results.filter(Boolean))");assert.deepEqual(failures,[],'All original and optimised images should load');};
 const navigate=async path=>{await c('Page.navigate',{url:origin+path});for(let i=0;i<100;i++){await new Promise(r=>setTimeout(r,100));if(await evaluate(`document.readyState==='complete' && location.pathname===${JSON.stringify(path)}`))return;}throw Error('Navigation timed out: '+path);};
 await c('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});await navigate('/');
 assert.equal(await evaluate("document.querySelector('h1').textContent"),'One World.Endless Learning.');
 assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'),true);
 const links=await evaluate("Array.from(document.querySelectorAll('a[href]')).map(a=>a.getAttribute('href')).filter(h=>h.startsWith('/'))");
 for(const path of new Set(links)){const response=await fetch(origin+path);assert.equal(response.status,200,`Broken link ${path}`);}
 await evaluate("document.querySelector('#world-tab-1').click()");assert.equal(await evaluate("document.querySelector('#world-panel-1').hidden"),false);
 await evaluate("document.querySelector('#world-tab-1').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))");assert.equal(await evaluate("document.querySelector('#world-tab-2').getAttribute('aria-selected')"),'true');
 await evaluate("document.querySelector('#run-tab-2').click()");assert.equal(await evaluate("document.querySelector('#run-panel-2').hidden"),false);
 await evaluate("document.querySelector('#run-tab-2').dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true}))");assert.equal(await evaluate("document.querySelector('#run-tab-0').getAttribute('aria-selected')"),'true');
 await evaluate("document.querySelector('#world-tab-0').click()");
 assert.equal(await evaluate("JSON.parse(document.querySelector('script[type=\"application/ld+json\"]').textContent).name"),'Skoolio');
 assert.ok((await (await fetch(origin+'/sitemap.xml')).text()).includes('/runsmart/'));
 await evaluate('document.fonts.ready.then(() => { document.activeElement?.blur(); window.scrollTo({top:0,left:0,behavior:"instant"}); })');await new Promise(r=>setTimeout(r,1100));
 await loadImages();await mkdir('artifacts',{recursive:true});let shot=await c('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});await writeFile('artifacts/home-desktop.png',Buffer.from(shot.data,'base64'));
 await c('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await navigate('/');assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'),true);
 await evaluate("document.querySelector('.menu-toggle').click()");assert.equal(await evaluate("document.querySelector('.menu-toggle').getAttribute('aria-expanded')"),'true');
 await evaluate("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))");assert.equal(await evaluate("document.querySelector('.menu-toggle').getAttribute('aria-expanded')"),'false');
 await evaluate('document.fonts.ready.then(() => { document.activeElement?.blur(); window.scrollTo({top:0,left:0,behavior:"instant"}); })');await new Promise(r=>setTimeout(r,1100));
 await loadImages();shot=await c('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});await writeFile('artifacts/home-mobile.png',Buffer.from(shot.data,'base64'));
 await navigate('/af/');assert.equal(await evaluate('document.documentElement.lang'),'af');assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'),true);
 for(const width of [320,768,1024]){await c('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<700});assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'),true,`Overflow at ${width}`);}
 await navigate('/af/privacy/');assert.ok((await evaluate('document.body.textContent')).includes('tans slegs in Engels beskikbaar'));
 assert.equal(await evaluate("document.querySelector('article[data-policy]').lang"),'en');
 assert.ok((await evaluate("document.querySelector('article[data-policy]').textContent")).includes('PLAYSMART PRIVACY POLICY'));
 for(const slug of ['playsmart-privacy-policy','playsmart-terms','playsmart-refund-policy','playsmart-cancelation-policy','playsmart-tenant-parent-student-policy']){
  const response=await fetch(origin+'/'+slug+'/');assert.equal(response.status,200,`Existing policy URL ${slug}`);
 }
 await navigate('/account-deletion/');assert.ok((await evaluate("document.querySelector('article[data-policy]').textContent")).includes('19. ACCOUNT CLOSURE AND DATA DELETION'));
 await navigate('/playsmart-privacy-policy/');
 for(const width of [320,390,1440]){await c('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<700});assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'),true,`Policy overflow at ${width}`);}
 await evaluate("document.querySelector('.legal-contents').open=true");
 const anchor=await evaluate("document.querySelector('.legal-contents a').getAttribute('href')");
 assert.equal(await evaluate(`Boolean(document.getElementById(${JSON.stringify(anchor.slice(1))}))`),true,'Policy contents link target');
 await loadImages();shot=await c('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await writeFile('artifacts/privacy-desktop.png',Buffer.from(shot.data,'base64'));
 for(const locale of ['', 'af/']){
  await navigate('/'+locale+'partnerships/');
  await evaluate("document.querySelector('#partner-category').value='reading';document.querySelector('#partner-category').dispatchEvent(new Event('change'))");
  assert.equal(await evaluate("document.querySelector('.enquiry-email').hidden"),true);
  assert.equal(await evaluate("document.querySelector('.professional-alternative').hidden"),false);
  await evaluate("document.querySelector('#partner-category').value='robotics';document.querySelector('#partner-category').dispatchEvent(new Event('change'))");
  assert.equal(await evaluate("document.querySelector('.enquiry-email').hidden"),false);
  const email=await evaluate("document.querySelector('.enquiry-email').href");
  assert.ok(email.startsWith('mailto:info@skoolio.co.za?'));
  assert.ok(decodeURIComponent(email).includes(locale?'Robotika':'Robotics'));
  for(const slug of ['playsmart','parents','learning-world','educators','partnerships']){
   await navigate('/'+locale+slug+'/');
   for(const width of [320,390,1440]){
    await c('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<700});
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'),true,`Sales overflow: ${locale}${slug} at ${width}`);
   }
  }
 }
 await navigate('/playsmart/');
 assert.equal(await evaluate("document.querySelector('.crew-dialog video').hasAttribute('src')"),false);
 await evaluate("document.querySelector('.crew-trigger').click()");
 assert.equal(await evaluate("document.querySelector('.crew-dialog').open"),true);
 assert.ok((await evaluate("document.querySelector('.crew-dialog video').src")).endsWith('/tina-en.mp4'));
 await evaluate("document.querySelector('.crew-dialog button[data-language=\"af\"]').click()");
 assert.ok((await evaluate("document.querySelector('.crew-dialog video').src")).endsWith('/tina-af.mp4'));
 await evaluate("new Promise(resolve => { document.querySelector('.crew-dialog').addEventListener('close',resolve,{once:true}); document.querySelector('.crew-close').click(); })");
 assert.equal(await evaluate("document.querySelector('.crew-dialog video').hasAttribute('src')"),false);
 assert.equal(await evaluate("document.activeElement.classList.contains('crew-trigger')"),true);
 assert.equal(await evaluate("document.querySelector('.parent-onboarding a').href"),'https://parents.skoolio.co.za/#login');
 for(const locale of ['', 'af/']){
  for(const slug of ['downloads','support','learning-world/tina-cowley']){
   await navigate('/'+locale+slug+'/');
   assert.ok((await evaluate("Array.from(document.querySelectorAll('a')).map(a=>a.href)")).includes('https://downloads.skoolio.co.za/playsmart#download'));
   for(const width of [320,390,1440]){await c('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<700});assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'),true,`Portal overflow: ${locale}${slug} at ${width}`);}
  }
 }
 await navigate('/playsmart/');
 await evaluate("document.querySelector('.sales-faq summary').click()");
 assert.equal(await evaluate("document.querySelector('.sales-faq details').open"),true);
 await evaluate('document.fonts.ready.then(() => window.scrollTo({top:0,behavior:"instant"}))');
 await loadImages();shot=await c('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});await writeFile('artifacts/playsmart-sales-desktop.png',Buffer.from(shot.data,'base64'));
 assert.deepEqual(errors,[]);console.log('PASS: desktop/mobile layouts, navigation links, mobile menu, PlaySmart and RunSmart keyboard tabs, structured data, sitemap, Afrikaans, Markdown legal pages, bilingual sales routes, category fit, email drafts, FAQs, scoped portals, character dialog, no browser exceptions.');
} finally {ws?.close();browser.kill();await new Promise(r=>browser.once('exit',r));await rm(profile,{recursive:true,force:true,maxRetries:6,retryDelay:250});}
