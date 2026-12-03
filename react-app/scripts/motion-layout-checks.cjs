async page => {
 const results=[];
 await page.emulateMedia({reducedMotion:'no-preference'});
 for(const route of ['/','/about','/services','/academy','/management','/contact']){
  await page.goto('http://127.0.0.1:4173'+route);
  for(const width of [320,375,430,768,1024,1440,1920]){
   await page.setViewportSize({width,height:900});
   await page.waitForTimeout(80);
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
   results.push({route,width,pass:overflow<2,overflow});
  }
 }
 await page.goto('http://127.0.0.1:4173/');
 await page.setViewportSize({width:375,height:812});
 const track=page.locator('#home-services-track');
 await track.scrollIntoViewIfNeeded();
 const box=await track.boundingBox();
 const cdp=await page.context().newCDPSession(page);
 await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true});
 const y=Math.min(box.y+100,700);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:300,y}]});
 for(const x of [270,230,190,150,110,70]){
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y}]});
  await page.waitForTimeout(30);
 }
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await page.waitForTimeout(500);
 results.push({name:'emulated native carousel swipe',pass:await track.evaluate(el=>el.scrollLeft>0)});
 await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:false});
 await cdp.detach();
 return {passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass),results};
}
