import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { browserSession } from './browser-session.mjs';
const browser = await browserSession();
const base = 'http://127.0.0.1:3000';
const visit = async route => {
  await browser.send('Page.navigate', { url: base + route });
  await browser.waitFor('document.readyState === "complete" && !!document.querySelector("main")');
  await new Promise(resolve => setTimeout(resolve, 350));
};
const screenshot = async name => {
  const result = await browser.send('Page.captureScreenshot', { format: 'png' });
  await fs.writeFile('tmp/verification/' + name + '.png', Buffer.from(result.data, 'base64'));
};
const results = [];
try {
  for (const locale of process.argv.includes('--interactions-only') ? [] : ['fr','en']) {
    await visit('/');
    await browser.evaluate('localStorage.setItem("language",' + JSON.stringify(locale) + '); window.dispatchEvent(new Event("language-change"));');
    await browser.waitFor('document.documentElement.lang === ' + JSON.stringify(locale));
    for (const [width,height] of [[320,568],[375,667],[390,844],[768,1024],[1440,900]]) {
      await browser.send('Emulation.setDeviceMetricsOverride', { width,height,deviceScaleFactor:1,mobile:false });
      for (const route of ['/','/products/','/construction-solutions/','/bati-irrig/','/bati-irrig/products/','/bati-irrig/services/']) {
        await visit(route);
        await browser.waitFor('document.documentElement.lang === ' + JSON.stringify(locale));
        const state = await browser.evaluate(`(() => {
          const visible = Array.from(document.querySelectorAll('header a[download]')).filter(a => a.getBoundingClientRect().height > 0 && getComputedStyle(a).display !== 'none');
          const link = visible[0], r = link?.getBoundingClientRect();
          return { overflow: document.documentElement.scrollWidth > innerWidth + 1, catalogueVisible: !!r && r.top >= 0 && r.bottom <= innerHeight, href: link?.getAttribute('href'), headings: document.querySelectorAll('h1').length };
        })()`);
        assert.equal(state.overflow, false, 'Horizontal overflow: ' + route + ' ' + width + ' ' + locale);
        assert.equal(state.catalogueVisible, true, 'Catalogue below fold: ' + route + ' ' + width);
        assert.equal(state.href, '/documents/bati-profil-catalogue-' + locale + '.pdf');
        assert.equal(state.headings,1);
        results.push({locale,width,route,...state});
        if (width === 390 && locale === 'fr' && ['/','/products/','/bati-irrig/'].includes(route)) await screenshot(route === '/' ? 'home-mobile' : route.split('/')[1] + '-mobile');
        if (width === 1440 && locale === 'en' && route === '/') await screenshot('home-desktop');
      }
    }
  }
  await browser.send('Emulation.setDeviceMetricsOverride', { width:375,height:667,deviceScaleFactor:1,mobile:false });
  await visit('/');
  await browser.evaluate('localStorage.setItem("language","en"); window.dispatchEvent(new Event("language-change"));');
  await browser.waitFor('document.documentElement.lang === "en"');
  await browser.evaluate('document.querySelector("button[aria-controls=site-menu]").click()');
  await browser.waitFor('!!document.querySelector("#site-menu a[download]")');
  assert.equal(await browser.evaluate('document.querySelector("#site-menu a[download]").getAttribute("href")'),'/documents/bati-profil-catalogue-en.pdf');
  for (const href of ['/products/','/construction-solutions/','/bati-irrig/']) assert.equal(await browser.evaluate('!!document.querySelector(' + JSON.stringify('#site-menu a[href="' + href + '"]') + ')'),true);
  await browser.evaluate('document.querySelector("button[aria-controls=site-menu]").click()');
  await browser.evaluate('Array.from(document.querySelectorAll("button")).find(b => b.getAttribute("aria-label") === "Choose language").click()');
  await browser.evaluate('Array.from(document.querySelectorAll("button")).find(b => b.textContent.trim() === "fr").click()');
  await browser.waitFor('document.documentElement.lang === "fr"');
  await visit('/products/');
  assert.equal(await browser.evaluate('document.querySelectorAll("article").length'),7);
  await browser.evaluate('Array.from(document.querySelectorAll("button")).find(b => b.textContent.trim() === "Plaques de plâtre").click()');
  await browser.waitFor('document.querySelectorAll("article").length === 2');
  await browser.evaluate('Array.from(document.querySelectorAll("button")).find(b => b.textContent.trim() === "Tous les produits").click()');
  await browser.waitFor('document.querySelectorAll("article").length === 7');
  await browser.evaluate(`(() => { const input=document.querySelector('input[type=search]'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'hydrofuge'); input.dispatchEvent(new Event('input',{bubbles:true})); })()`);
  await browser.waitFor('document.querySelectorAll("article").length === 1');
  await browser.evaluate(`(() => { const input=document.querySelector('input[type=search]'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,'zzzznomatch'); input.dispatchEvent(new Event('input',{bubbles:true})); })()`);
  await browser.waitFor('document.querySelectorAll("article").length === 0');
  await browser.evaluate('Array.from(document.querySelectorAll("button")).find(b => b.textContent.trim() === "Afficher tous les produits").click()');
  await browser.waitFor('document.querySelectorAll("article").length === 7');
  const assets = await browser.evaluate('Array.from(document.querySelectorAll("main img, main a[download]")).map(e => e.getAttribute("src") || e.getAttribute("href"))');
  for (const asset of assets) { const response=await fetch(base+asset); assert.equal(response.status,200,'Missing product asset: '+asset); }
  for (const brand of ['bati-profil','bati-irrig']) for(const lang of ['en','fr']) {
    const response=await fetch(base+'/documents/'+brand+'-catalogue-'+lang+'.pdf');
    assert.equal(response.status,200);
    const data=Buffer.from(await response.arrayBuffer());
    assert.equal(data.subarray(0,5).toString(),'%PDF-');
    assert(data.length > 10000);
  }
  await visit('/resources/');
  const docs=await browser.evaluate('Array.from(document.querySelectorAll("main a[download]")).map(a=>a.getAttribute("href"))');
  for(const doc of docs) assert.equal((await fetch(base+doc)).status,200,'Missing resource: '+doc);
  await fs.writeFile('tmp/verification/results.json',JSON.stringify({layouts:results, menu:true, languageSwitch:true, categories:true, search:true, productAssets:true, downloads:true,resources:true},null,2));
  console.log('PASS: ' + results.length + ' responsive/language/route cases; mobile menu; language switch; category filters; search and empty state; all product assets; four PDF downloads; resource links.');
} finally { await browser.close(); }
