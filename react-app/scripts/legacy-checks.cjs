async page => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:1440,height:900});
  const results=[];
  for (const [legacy,modern] of [['index','/'],['about','/about'],['services','/services'],['academy','/academy'],['management','/management'],['contact','/contact']]) {
    await page.goto('http://127.0.0.1:8000/'+legacy+'.html');
    await page.locator('.shared-nav').waitFor();
    await page.evaluate(()=>document.fonts.ready);
    const original=await page.locator('main h1').innerText();
    await page.screenshot({path:'output/playwright/legacy-'+legacy+'-1440.png',fullPage:true});
    await page.goto('http://127.0.0.1:4173'+modern);
    const migrated=await page.locator('main h1').innerText();
    const clean=s=>s.replace(/\s+/g,'').toLowerCase();
    results.push({page:legacy,headingPreserved:clean(original)===clean(migrated),original,migrated});
  }
  return results;
}
