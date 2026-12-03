async (page) => {
  const origin = 'http://127.0.0.1:4173';
  const routes = ['/', '/about', '/services', '/academy', '/management', '/contact'];
  const widths = [320,375,430,768,1024,1440,1920];
  const results = [];
  const runtime = [];
  const consoleProblems = [];
  const onConsole = message => { if (["error", "warning"].includes(message.type())) consoleProblems.push(message.text()); };
  page.on("console", onConsole);
  const onError=error=>runtime.push(error.message);
  page.on('pageerror',onError);
  const check = (name, condition, detail) => {
    results.push({ name, pass: Boolean(condition), ...(condition ? {} : { detail }) });
  };
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of routes) {
    await page.goto(origin + route);
    await page.locator('main h1').waitFor({ state:'visible' });
    for (const width of widths) {
      await page.setViewportSize({ width, height:900 });
      await page.evaluate(() => document.fonts.ready);
      const metrics = await page.evaluate(() => {
        const ids = [...document.querySelectorAll('[id]')].map(el=>el.id);
        return {
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          mains: document.querySelectorAll('main').length,
          headers: document.querySelectorAll('header').length,
          footers: document.querySelectorAll('footer').length,
          headings: document.querySelectorAll('main h1').length,
          duplicates: ids.filter((id,i)=>ids.indexOf(id)!==i),
          brokenImages:[...document.images].filter(img=>img.complete && !img.naturalWidth).map(img=>img.src),
          badLinks:[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(h=> /\.html/.test(h) || /^\/(contact|academy|services)\//.test(h)),
          fieldsOverflow:[...document.querySelectorAll('input,textarea')].filter(el=>el.getBoundingClientRect().right > window.innerWidth).map(el=>el.id),
        };
      });
      check(`layout ${route} at ${width}`, metrics.overflow<=1 && metrics.mains===1 && metrics.headers===1 && metrics.footers===1 && metrics.headings===1 && !metrics.duplicates.length && !metrics.brokenImages.length && !metrics.badLinks.length && !metrics.fieldsOverflow.length, metrics);
      if ([375,1440].includes(width)) {
        await page.screenshot({path:`output/playwright/${route==='/'?'home':route.slice(1)}-${width}.png`,fullPage:true});
      }
    }
  }
  await page.setViewportSize({width:1440,height:900});
  await page.goto(origin + '/');
  for (let round=0;round<2;round++) {
    for (const [route,label] of [['/about','About'],['/services','Services'],['/academy','Academy'],['/management','Management'],['/contact',"Let's Talk"],['/','Home']]) {
      await page.locator('header').getByRole('link',{name:label,exact:true}).click();
      await page.waitForURL(origin + route);
      // A history URL can update before React commits layout effects.
      await page.waitForFunction(expected => [...document.body.classList].filter(c=>c.endsWith('-page')).join('')===expected && document.activeElement.id==='main-content', route==='/'?'home-page':route.slice(1)+'-page', {timeout:1500}).catch(()=>{});
      check(`route transition ${round+1} ${route}`, await page.evaluate(expected=>window.scrollY<2 && [...document.body.classList].filter(c=>c.endsWith('-page')).join('')===expected && document.activeElement.id==='main-content', route==='/'?'home-page':route.slice(1)+'-page'));
    }
  }
  await page.evaluate(()=>window.scrollTo({top:900,behavior:'instant'}));
  await page.waitForTimeout(100);
  const scrollBefore = await page.evaluate(()=>window.scrollY);
  await page.locator('header').getByRole('link',{name:'About',exact:true}).click();
  await page.goBack();
  await page.waitForTimeout(150);
  check('Back restores prior scroll', Math.abs((await page.evaluate(()=>window.scrollY))-scrollBefore)<3);
  await page.goForward();
  check('Forward restores About top', await page.evaluate(()=>window.scrollY<2));
  await page.goto(origin + '/contact.html?source=legacy#enquiry-form');
  await page.waitForURL('**/contact?source=legacy#enquiry-form');
  check('legacy redirect preserves query and anchor',await page.evaluate(()=>document.activeElement.id==='enquiry-form' && document.querySelector('#enquiry-form').getBoundingClientRect().top>=0));
  for(const [legacy,modern] of [['index','/'],['about','/about'],['services','/services'],['academy','/academy'],['management','/management'],['contact','/contact']]) {
    await page.goto(origin+'/'+legacy+'.html');
    await page.waitForURL(origin+modern);
    check('legacy route '+legacy, new URL(page.url()).pathname===modern);
  }
  await page.goto(origin + '/does-not-exist');
  check('404 recovery link',await page.getByRole('link',{name:'Return to Home'}).count()===1);
  await page.goto(origin + '/');
  await page.setViewportSize({width:375,height:812});
  const menu=page.locator('.shared-menu');
  await menu.focus();
  await page.keyboard.press('Enter');
  check('mobile menu opens by keyboard',await menu.getAttribute('aria-expanded')==='true');
  await page.keyboard.press('Escape');
  check('Escape closes menu and restores focus',await menu.getAttribute('aria-expanded')==='false' && await menu.evaluate(el=>document.activeElement===el));
  await menu.click();
  await page.locator('header').getByRole('link',{name:'Academy',exact:true}).click();
  check('mobile route closes menu',await page.getByRole('button',{name:'Open navigation menu'}).getAttribute('aria-expanded')==='false');
  await page.getByRole('button',{name:'Open navigation menu'}).click();
  await page.setViewportSize({width:1440,height:900});
  await page.setViewportSize({width:375,height:812});
  check('resize closes stale menu',await page.getByRole('button',{name:'Open navigation menu'}).getAttribute('aria-expanded')==='false');
  await page.goto(origin + '/');
  const track=page.locator('#home-services-track');
  await track.focus();
  await page.keyboard.press('End');
  await page.waitForTimeout(150);
  check('carousel End and next state',await page.getByRole('button',{name:'Next services'}).isDisabled() && !(await page.getByRole('button',{name:'Previous services'}).isDisabled()));
  await page.keyboard.press('Home');
  await page.waitForTimeout(100);
  check('carousel Home and previous state',await page.getByRole('button',{name:'Previous services'}).isDisabled());
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(100);
  check('carousel arrow key moves',await track.evaluate(el=>el.scrollLeft>0));
  await page.getByRole('button',{name:'Previous services'}).click();
  await page.waitForTimeout(100);
  check('carousel Previous moves back',await track.evaluate(el=>el.scrollLeft<3));
  await page.getByRole('button',{name:'Next services'}).click();
  await page.waitForTimeout(100);
  check('carousel Next moves forward',await track.evaluate(el=>el.scrollLeft>0));
  await page.emulateMedia({reducedMotion:'no-preference'});
  for (const route of routes) {
    await page.goto(origin+route);
    const toggle=page.locator('.motion-toggle, .home-motion-toggle, .contact-motion-toggle');
    await toggle.click();
    check(`pause motion ${route}`, await toggle.getAttribute('aria-pressed')==='true' && await page.evaluate(()=>document.body.className.includes('motion-paused') && document.getAnimations().every(animation=>!(animation instanceof CSSAnimation) || animation.playState!=='running')));
    await page.getByRole('button',{name:'Resume animation',exact:true}).click();
    check(`resume motion ${route}`,!await page.evaluate(()=>document.body.className.includes('motion-paused')));
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(origin+'/contact');
  check('reduced motion hides control',await page.getByRole('button',{name:'Pause animation',exact:true}).count()===0);
  await page.getByRole('button',{name:'Prepare Email',exact:true}).click();
  check('empty form errors and focus',await page.locator('[aria-invalid="true"]').count()===4 && await page.locator('#name').evaluate(el=>el===document.activeElement));
  await page.locator('#name').fill('Ada Example');
  await page.locator('#email').fill('invalid');
  await page.locator('#phone').fill('+234 123456789');
  const message='Engineering & training?\nLearn + build #TEN 🚀';
  await page.locator('#message').fill(message);
  await page.getByRole('button',{name:'Prepare WhatsApp',exact:true}).click();
  check('invalid email receives focus',await page.locator('#email').getAttribute('aria-invalid')==='true' && await page.locator('#email').evaluate(el=>el===document.activeElement));
  await page.locator('#email').fill('ada@example.com');
  await page.evaluate(()=>{
    window.__drafts=[];
    window.open=(...args)=>{window.__drafts.push(args);return null;};
    const originalClick=HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click=function(){if(this.href.startsWith('mailto:')){window.__email=this.href;}else{originalClick.call(this);}};
  });
  await page.getByRole('button',{name:'Prepare WhatsApp',exact:true}).click();
  const whatsapp=await page.evaluate(()=>window.__drafts[0]);
  check('WhatsApp draft handoff',whatsapp?.[0].startsWith('https://wa.me/2349082965308?text=') && new URL(whatsapp[0]).searchParams.get('text').endsWith(message) && whatsapp[2]==='noopener,noreferrer');
  check('blocked popup has recovery link',await page.getByRole('link',{name:'Open WhatsApp draft'}).count()===1);
  await page.getByRole('button',{name:'Prepare Email',exact:true}).click();
  const email=await page.evaluate(()=>window.__email);
  check('email draft handoff',email?.startsWith('mailto:thinkficialengineeringnetwork@gmail.com?subject=') && new URL(email).searchParams.get('body').endsWith(message));
  check('message counter and honest status',await page.locator('#message-count').textContent()===`${message.length} / 2000` && !/successfully sent/i.test(await page.locator('#formStatus').textContent()));
  await page.getByRole('button',{name:'Open navigation menu'}).click();
  await page.locator('header').getByRole('link',{name:'Services',exact:true}).click();
  await page.getByRole('button',{name:'Open navigation menu'}).click();
  await page.locator('header').getByRole('link',{name:"Let's Talk",exact:true}).click();
  check('contact draft survives route roundtrip',await page.locator('#message').inputValue()===message);
  await page.locator('summary').first().focus();
  await page.keyboard.press('Enter');
  check('FAQ keyboard expands',await page.locator('details').first().getAttribute('open')!==null);
  await page.goto(origin+'/services');
  await page.evaluate(()=>document.querySelectorAll('[data-sv-reveal]').forEach(el=>el.scrollIntoView()));
  check('reduced motion leaves Services visible',await page.locator('[data-sv-reveal]').evaluateAll(els=>els.every(el=>getComputedStyle(el).opacity==='1')));
  const fallback = await page.context().newPage();
  await fallback.addInitScript(()=>{delete window.IntersectionObserver;});
  await fallback.emulateMedia({reducedMotion:'no-preference'});
  await fallback.goto(origin+'/services');
  check('Services without observer remains visible',await fallback.locator('[data-sv-reveal]').evaluateAll(els=>els.every(el=>getComputedStyle(el).opacity==='1')));
  await fallback.close();
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(origin+'/services');
  const reveals=page.locator('[data-sv-reveal]');
  for(let i=0;i<await reveals.count();i++) {
    await reveals.nth(i).scrollIntoViewIfNeeded();
    await page.waitForTimeout(100);
  }
  check('Services observer reveals all targets', await reveals.evaluateAll(els=>els.every(el=>el.classList.contains('sv-visible'))));
  await page.emulateMedia({reducedMotion:'reduce'});
  check('live reduced-motion preference reveals content',await reveals.evaluateAll(els=>els.every(el=>getComputedStyle(el).opacity==='1')));
  await page.goto(origin+'/about/');
  check('trailing-slash route retains page styling',await page.evaluate(()=>document.body.classList.contains('about-page')));
  await page.goto(origin+'/');
  await page.locator('.skip-link').focus();
  await page.keyboard.press('Enter');
  check('skip link moves focus to main',await page.locator('main').evaluate(el=>document.activeElement===el));
  await page.locator('footer').getByRole('link',{name:'Back to top'}).click();
  await page.waitForTimeout(100);
  check('back to top scrolls to beginning',await page.evaluate(()=>scrollY<2));
  check('no runtime exceptions',runtime.length===0,runtime);
  check('no production console warnings or errors',consoleProblems.length===0,consoleProblems);
  page.off('console',onConsole);
  page.off('pageerror',onError);
  return { passed:results.filter(r=>r.pass).length, failed:results.filter(r=>!r.pass), results };
}

