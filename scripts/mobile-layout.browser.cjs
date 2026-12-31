'use strict';
// Synthetic inputs only. No camera, clipboard, permissions, or external upload.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const cfg={"slug": "video-to-gif-webp", "bp": 760, "nav": "#mobileBar", "help": "#helpButton", "lang": "#languageButton", "close": "#closeHelpButton", "badge": "[data-i18n=\"localBadge\"]", "hideBadge": true, "selfExtract": true};
const evidence=path.resolve('test-results/mobile-layout');

async function assertHeaderVersionFits(page, width, height, label) {
  const expectedVersion = require('../app.config.json').version;
  assert.equal(await page.locator('header #versionBadge, header .version-badge, .app-header .version').count(), 0);
  const appFooter = page.locator('[data-bk-footer]');
  assert.ok((await appFooter.textContent()).includes('v' + expectedVersion));
  assert.equal(await page.locator('[data-bk-about] [data-bk-info]').getAttribute('data-version'), expectedVersion);
}

async function bounds(locator,width,height,label,vertical=true){const r=await locator.boundingBox();assert.ok(r&&r.x>=-1&&r.x+r.width<=width+1&&(!vertical||(r.y>=-1&&r.y+r.height<=height+1)),label+': bounds '+JSON.stringify(r));}
// Run actual browser/WORKERFS conversion on small synthetic media. Keep this
// separate from layout assertions and Node/MEMFS timing tests.
async function verifyConversion(page,label,language,desktop){
  const readers=require('./test-support/timing-readers.js');
  await page.locator('#widthSelect').selectOption('320');
  await page.locator('#fpsSelect').selectOption('10');
  await page.locator('#cropSelect').selectOption('1:1');
  const choose=async format=>page.locator('input[name="format"][value="'+format+'"]').check();
  const result=page.locator('#resultPreview');
  const waitIdle=()=>page.waitForFunction(()=>!document.querySelector('#runButton').disabled&&document.querySelector('#cancelRunButton').hidden,{},{timeout:90000});
  async function convert(format,switchLanguage=false){
    await choose(format);
    const switchedDuration=language==='ja'?'1.00 sec':'1.00 秒';
    if(switchLanguage){
      // Switch before the real async runner can finish, even on a fast machine.
      const during=await page.evaluate(()=>{
        document.querySelector('#runButton').click();
        document.querySelector('#languageButton').click();
        return {locked:document.querySelector('#endInput').disabled, duration:document.querySelector('#trimDuration').textContent};
      });
      assert.deepEqual(during,{locked:true,duration:switchedDuration},label+': localized locked range');
    }else await page.locator('#runButton').click();
    await page.waitForFunction(ext=>{const img=document.querySelector('#resultPreview');return !document.querySelector('#runButton').disabled&&document.querySelector('#resultSection').classList.contains('is-visible')&&img.alt===ext.toUpperCase()&&img.complete&&img.naturalWidth>0;},format,{timeout:90000});
    if(switchLanguage){
      assert.equal(await page.locator('#trimDuration').textContent(),switchedDuration,label+': localized range after conversion');
      await page.locator('#languageButton').click();
    }
    const dimensions=await result.evaluate(img=>[img.naturalWidth,img.naturalHeight]);
    assert.equal(dimensions[0],dimensions[1],label+': square crop');
    const pending=page.waitForEvent('download');
    await page.locator(desktop?'#saveButton':'#mobileSaveButton').click();
    const download=await pending;
    assert.equal(download.suggestedFilename(),'synthetic-green.'+format);
    const bytes=fs.readFileSync(await download.path());
    const meta=format==='gif'?readers.readGif(bytes):readers.readWebp(bytes);
    assert.ok(meta.frameCount>=1,label+': encoded frames');
    if(format==='gif')assert.ok(meta.totalDurationCs>0,label+': encoded timing');
    return await result.getAttribute('src');
  }
  await convert('gif',true);
  const previous=await convert('webp');
  // Both clicks occur in one browser task, before asynchronous initialization
  // can finish. No runtime or Worker is mocked.
  await choose('gif');
  await page.evaluate(()=>{document.querySelector('#runButton').click();document.querySelector('#cancelRunButton').click();});
  await waitIdle();
  assert.equal(await result.getAttribute('src'),previous,label+': previous result retained after cancel');
  const latest=await convert('gif');
  // These contexts request reduced motion. Returning to settings must finish
  // in the click handler, without waiting for a smooth scroll animation.
  await page.locator('#makeAnotherButton').scrollIntoViewIfNeeded();
  const settingsVisible=await page.evaluate(()=>{
    document.querySelector('#makeAnotherButton').click();
    const top=document.querySelector('#settingsSection').getBoundingClientRect().top;
    return top>=-1&&top<innerHeight;
  });
  assert.ok(settingsVisible,label+': reduced motion when changing settings');
  const remove=page.locator('#clearVideoButton');
  await remove.press('Enter');
  await page.locator('#appConfirmDialog').waitFor();
  await page.keyboard.press('Escape');
  assert.equal(await remove.evaluate(el=>document.activeElement===el),true,label+': Escape restores focus');
  assert.equal(await result.getAttribute('src'),latest,label+': cancelled removal preserves preview');
  assert.equal(await page.locator('#mobileSaveButton').isEnabled(),true,label+': cancelled removal preserves Save');
  await remove.press('Enter');
  await page.locator('#appConfirmOk').click();
  assert.equal(await page.locator('#chooseVideoButton').evaluate(el=>document.activeElement===el),true,label+': focus after removal');
  assert.equal(await page.locator('#mobileSaveButton').isDisabled(),true,label+': Save disabled after removal');
  assert.equal(await result.getAttribute('src'),null,label+': confirmed removal clears preview');
  assert.equal(await page.locator('#outputFilename').inputValue(),'animation',label+': cleared output name');
  console.log('CONVERSION_PASS '+label);
}
async function main(){fs.mkdirSync(evidence,{recursive:true});const browser=await chromium.launch();try{
const cases=[];for(const language of ['ja','en'])for(const [width,height]of [[1360,900],[cfg.bp+1,568],[cfg.bp,568],[320,568],[360,640],[390,844],[393,252]])cases.push({file:'dist/index.html',language,width,height});
if(cfg.selfExtract)cases.push({file:'dist/index.self-extract.html',language:'en',width:360,height:640});cases.push({file:cfg.slug+'.html',language:'ja',width:1360,height:900});
for(const {file,language,width,height}of cases){const context=await browser.newContext({viewport:{width,height},locale:language,reducedMotion:'reduce'}),page=await context.newPage(),errors=[],requests=[],label=`${file} ${language} ${width}x${height}`;
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url());});
try{await page.goto(pathToFileURL(path.resolve(file)).href);await page.locator(cfg.help).waitFor();

if(await page.locator('html').getAttribute('lang')!==language)await page.locator(cfg.lang).click();
await assertHeaderVersionFits(page, width, height, label);
if(file==='dist/index.html'&&[1360,320,360,390].includes(width))await page.screenshot({path:path.join(evidence,`main-${language}-${width}.png`)});
assert.equal(await page.locator('.local-badge svg[aria-hidden="true"]').count(),1,label+': decorative shield');
assert.match(await page.locator('.local-badge svg path').first().getAttribute('d'),/^M12 3 /,label+': shield outline');
assert.equal((await page.locator(cfg.badge).textContent()).trim(),language==='ja'?'完全ローカル処理':'Fully local processing');
assert.equal(await page.locator('.local-badge').isVisible(),page.viewportSize().width > 820 && (cfg.hideBadge?width>cfg.bp:true),label+': existing badge visibility');if(await page.locator('.local-badge').isVisible())await bounds(page.locator('.local-badge'),width,height,label,false);
assert.equal(await page.locator('body > footer').isVisible(),page.viewportSize().width > 820,label+': informational footer');
// 659-byte 96x64 one-second green WebM, no audio; generated solely for this test.
await page.locator('#videoInput').setInputFiles({name:'synthetic-green.webm',mimeType:'video/webm',buffer:Buffer.from('GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAJjEU2bdLpNu4tTq4QVSalmU6yBoU27i1OrhBZUrmtTrIHWTbuMU6uEElTDZ1OsggEjTbuMU6uEHFO7a1OsggJN7AEAAAAAAABZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmsCrXsYMPQkBNgIxMYXZmNjEuNy4xMDNXQYxMYXZmNjEuNy4xMDNEiYhAj0AAAAAAABZUrmvIrgEAAAAAAAA/14EBc8WIaUCG/cLBFd+cgQAitZyDdW5kiIEAhoVWX1ZQOIOBASPjg4QL68IA4JCwgWC6gUCagQJVsIRVuYEBElTDZ/tzc59jwIBnyJlFo4dFTkNPREVSRIeMTGF2ZjYxLjcuMTAzc3PWY8CLY8WIaUCG/cLBFd9nyKFFo4dFTkNPREVSRIeUTGF2YzYxLjE5LjEwMSBsaWJ2cHhnyKFFo4hEVVJBVElPTkSHkzAwOjAwOjAxLjAwMDAwMDAwMAAfQ7Z1QKTngQCjv4EAAICQAwCdASpgAEAAAEcIhYWIhYSIAgICdPJOQRddHsWdOnTp06b4AP79nahN2Hf/774f/33w//vvh/koAKOWgQDIANEBAAEQEAAYABhYL/QACIUoAKOWgQGQANEBAAEQEAAYABhYL/QACIUoAKOWgQJYANEBAAEQEAAYABhYL/QACIUoAKOWgQMgANEBAAEQEAAYABhYL/QACIUoABxTu2uRu4+zgQC3iveBAfGCAaPwgQM=','base64')});
await page.waitForFunction(()=>{const v=document.querySelector('#videoPreview');return v.readyState>=2&&v.videoWidth===96&&!document.querySelector('#runButton').disabled;});assert.equal(await page.locator('#fileName').textContent(),'synthetic-green.webm');assert.equal(await page.locator('#mobileSaveButton').isDisabled(),true);
if(cfg.nav){assert.equal(await page.locator(cfg.nav).isVisible(),width<=cfg.bp,label+': functional navigation');if(width<=cfg.bp)await bounds(page.locator(cfg.nav),width,height,label);}
for(const w of [821,820,cfg.bp+1,cfg.bp,width]){await page.setViewportSize({width:w,height});assert.equal(await page.locator('body > footer').isVisible(),page.viewportSize().width > 820,label+': footer resize');}
await page.evaluate(()=>scrollTo({left:0,top:0,behavior:'instant'}));await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),label+': page width');if(cfg.nav&&width<=cfg.bp)await bounds(page.locator(cfg.nav),width,height,label);
await page.locator(cfg.help).click();const body=page.locator('#helpDialog .dialog-body');
assert.equal(await page.locator('[data-bk-info]').getAttribute('data-version'),require('../app.config.json').version);for(const id of ['builderVersion']){assert.equal(await page.locator('#'+id).count(),1);assert.equal(await page.locator('#helpDialog #'+id).count(),1);assert.match(await page.locator('#'+id).textContent(),/^\d+\.\d+\.\d+$/);}assert.equal(await page.locator('body > footer #footerVersion,body > footer #builderVersion').count(),0);
await body.evaluate(e=>{e.scrollTop=e.scrollHeight;});const last=await body.locator('[data-bk-about] > summary [data-bk-'+language+']').evaluate(el=>{const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let node,last;while(node=walker.nextNode())if(node.textContent.trim())last=node;if(!last)throw Error('No final Help text');const range=document.createRange();range.setStart(last,last.textContent.trimEnd().length-1);range.setEnd(last,last.textContent.trimEnd().length);const r=range.getBoundingClientRect();let top=0,bottom=innerHeight;for(let p=el.parentElement;p;p=p.parentElement)if(/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowY)){const b=p.getBoundingClientRect();top=Math.max(top,b.top);bottom=Math.min(bottom,b.bottom);}return{top:r.top,bottom:r.bottom,clipTop:top,clipBottom:bottom};});
assert.ok(last.top>=last.clipTop-1&&last.bottom<=last.clipBottom+1,label+': actual Help final character '+JSON.stringify(last));assert.ok(await body.evaluate(e=>e.scrollWidth<=e.clientWidth+1),label+': Help width');await bounds(page.locator('#helpDialog .dialog-header'),width,height,label);
const chrome=await page.locator('#helpDialog').evaluate(dialog=>{const h=dialog.querySelector('.dialog-header'),title=dialog.querySelector('#helpTitle'),close=h.querySelector('button'),rect=e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height};};return{dialog:rect(dialog),header:rect(h),title:rect(title),close:rect(close),versions:[...dialog.querySelectorAll('#footerVersion,#builderVersion')].map(e=>({id:e.id,text:e.textContent,...rect(e)}))};});
for(const key of ['title','close']){const r=chrome[key],h=chrome.header,d=chrome.dialog;assert.ok(r.x>=Math.max(h.x,d.x)-1&&r.x+r.width<=Math.min(h.x+h.width,d.x+d.width)+1&&r.y>=Math.max(h.y,d.y)-1&&r.y+r.height<=Math.min(h.y+h.height,d.y+d.height)+1,label+': Help '+key+' within header '+JSON.stringify(chrome));}
if(file==='dist/index.html'&&language==='en'&&width===320)console.log('HELP_CHROME '+JSON.stringify(chrome));
if(file==='dist/index.html'&&[1360,320].includes(width)){await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));await page.screenshot({path:path.join(evidence,`${language}-${width}.png`)});}
const box=await page.locator('#helpDialog').boundingBox(),point=[[1,1],[width-1,1],[1,height-1],[width-1,height-1]].find(([x,y])=>x<box.x||x>box.x+box.width||y<box.y||y>box.y+box.height);assert.ok(point,label+': genuine backdrop');const y=await page.evaluate(()=>scrollY);await page.mouse.move(...point);await page.mouse.wheel(0,400);await page.waitForTimeout(100);assert.equal(await page.evaluate(()=>scrollY),y,label+': background locked');
await page.keyboard.press('Escape');assert.equal(await page.locator('#helpDialog').isVisible(),false);await page.locator(cfg.lang).click();await page.locator(cfg.lang).click();
assert.equal(await page.locator('[data-bk-info]').getAttribute('data-version'),require('../app.config.json').version);for(const id of ['builderVersion']){assert.equal(await page.locator('#'+id).count(),1);assert.equal(await page.locator('#helpDialog #'+id).count(),1);assert.match(await page.locator('#'+id).textContent(),/^\d+\.\d+\.\d+$/);}assert.equal(await page.locator('body > footer #footerVersion,body > footer #builderVersion').count(),0);
await page.locator(cfg.help).click();await page.locator(cfg.close).click();assert.equal(await page.locator('#helpDialog').isVisible(),false);
if((file==='dist/index.html'&&width===1360)||file==='dist/index.self-extract.html')await verifyConversion(page,label,language,width>cfg.bp);
assert.deepEqual(errors,[],label+': console errors');assert.deepEqual(requests,[],label+': runtime requests');console.log('PASS '+label);
}catch(e){await page.screenshot({path:path.join(evidence,'failure.png')}).catch(()=>{});throw new Error(label+': '+e.message,{cause:e});}finally{await context.close();}}
}finally{await browser.close();}}
main().catch(e=>{console.error(e);process.exitCode=1;});
