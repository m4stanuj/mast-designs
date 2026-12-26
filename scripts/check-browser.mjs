import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome'});
try {
 for(const width of [360,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900}});
  await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
  await page.goto('http://127.0.0.1:4188/');
  page.setDefaultTimeout(5000);
  for(const [name,count] of Object.entries({Editorial:5,Playful:4,Systems:5,All:14})){
    await page.getByRole('button',{name,exact:true}).click();
    assert.equal(await page.locator('.card:visible').count(),count);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow '+width);
  }
  const links=await page.locator('.card a').evaluateAll(nodes=>nodes.map(a=>a.href));
  assert.equal(new Set(links).size,14);
  for(const link of links){
   assert.equal(new URL(link).origin,'http://127.0.0.1:4188');
   const res=await page.request.get(link);
   assert.equal(res.status(),200);
   assert.ok((await res.text()).includes('Historical design snapshot.'));
  }
  await page.screenshot({path:'gallery-shots/gallery-'+width+'.jpg',quality:85});
  console.log('Visitor flows passed at',width);
  await page.close();
 }
} finally {await browser.close()}
