import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import sharp from 'sharp';
import { browserSession } from './browser-session.mjs';

const cases = [
  { slug: 'ellysium-villas-conakry', sector: 'residential', images: 8, cover: 0 },
  { slug: 'bem-conakry', sector: 'education', images: 7, cover: 3 },
  { slug: 'afi-administrative-building', sector: 'industrial', images: 15, cover: 13 },
  { slug: 'tokeh-turnkey-villa', sector: 'residential', images: 6, cover: 1 },
  { slug: 'neom-design-review', sector: 'infrastructure', images: 6, cover: 1 },
  { slug: 'hillstation-mixed-use', sector: 'commercial', images: 3, cover: 0 },
  { slug: 'tcc', sector: 'architecture', images: 3, cover: 2 },
  { slug: 'lera', sector: 'architecture', images: 5, cover: 3 },
];
const assets = JSON.parse(await fs.readFile('lib/project-assets.json', 'utf8'));
assert.equal(Object.keys(assets).length, 8);
assert.equal(Object.values(assets).flat().length, 53);
assert.equal(new Set(Object.values(assets).flat().map(image => image.sourceSha256)).size, 53);
for (const project of cases) {
  assert.equal(assets[project.slug].length, project.images);
  for (const image of assets[project.slug]) {
    const file = 'public' + image.src;
    assert.ok((await fs.stat(file)).size > 0);
    assert.ok((await fs.stat('public' + image.thumbnail)).size > 0);
    const metadata = await sharp(file).metadata();
    assert.equal(metadata.width, image.width);
    assert.equal(metadata.height, image.height);
  }
}
console.log('Asset provenance and 53 image pairs: passed');

const b = await browserSession();
const evaluate = b.evaluate;
const wait = b.waitFor;
const click = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
const key = async (value, code, keyCode, modifiers = 0) => {
  await b.send('Input.dispatchKeyEvent', { type: 'keyDown', key: value, code, windowsVirtualKeyCode: keyCode, modifiers });
  await b.send('Input.dispatchKeyEvent', { type: 'keyUp', key: value, code, windowsVirtualKeyCode: keyCode, modifiers });
};
const locale = async language => {
  await wait(`(() => { localStorage.setItem('language', '${language}'); window.dispatchEvent(new Event('language-change')); return document.documentElement.lang === '${language}'; })()`);
};
const visit = async (path, condition) => {
  await b.send('Page.navigate', { url: 'http://localhost:3001' + path });
  await wait('document.readyState === "complete" && ' + condition);
};
const screenshot = async name => {
  const shot = await b.send('Page.captureScreenshot', { format: 'png' });
  await fs.writeFile('tmp/verification/' + name + '.png', Buffer.from(shot.data, 'base64'));
};
const noPlaceholders = async () => {
  const content = await evaluate('document.querySelector("main").innerText');
  assert.doesNotMatch(content, /Karaman Residence|Résidence Karaman|Akwa Commercial Complex|Libreville Shopping Hub|Brazzaville Administrative|8.?500\s*m|12 floors|Confidentiel|Confidential|À confirmer|To be confirmed/i);
};
const closeViewer = async () => {
  await key('Escape', 'Escape', 27);
  await wait('!document.querySelector("dialog").open && document.body.style.overflow !== "hidden"');
};

await fs.mkdir('tmp/verification', { recursive: true });
const results = [];
try {
  await visit('/projects/', '!!document.querySelector("#projects-grid")');
  await wait('(() => { document.querySelector("[data-project-filter=Education]").click(); return document.querySelectorAll("#projects-grid [data-project]").length === 1; })()');
  await click('[data-project-filter=All]');
  for (const language of ['fr', 'en']) {
    await locale(language);
    for (const width of [320, 390, 768, 1440]) {
      await b.send('Emulation.setDeviceMetricsOverride', { width, height: 960, deviceScaleFactor: 1, mobile: false });
      await evaluate('window.scrollTo(0,0)');
      assert.equal(await evaluate('document.documentElement.scrollWidth > innerWidth'), false);
      assert.equal(await evaluate('document.querySelectorAll("h1").length'), 1);
      assert.equal(await evaluate('document.querySelectorAll("#projects-grid [data-project]").length'), 8);
      if (language === 'fr' && [390, 1440].includes(width)) await screenshot('projects-index-' + width);
    }
    for (const [filter, count] of [['Residential', 3], ['Commercial', 2], ['Industrial', 1], ['Infrastructure', 1], ['Education', 1], ['Architecture', 2]]) {
      await click(`[data-project-filter="${filter}"]`);
      await wait(`document.querySelectorAll('#projects-grid [data-project]').length === ${count}`);
    }
    await click('[data-project-filter=All]');
    await evaluate('document.querySelector("main input[type=search]").focus()');
    await b.send('Input.insertText', { text: 'ecole' });
    await wait('document.querySelectorAll("#projects-grid [data-project]").length === 1');
    assert.equal(await evaluate('document.querySelector("#projects-grid [data-project]").dataset.project'), 'bem-conakry');
    await evaluate('document.querySelector("main input[type=search]").select()');
    await b.send('Input.insertText', { text: 'no-such-client-project' });
    await wait('document.querySelectorAll("#projects-grid [data-project]").length === 0');
    await click('#projects-grid button');
    await wait('document.querySelectorAll("#projects-grid [data-project]").length === 8');
    await noPlaceholders();
  }
  console.log('Bilingual project index, sector filters and accent-insensitive search: passed');

  for (const project of cases) {
    const route = `/projects/${project.sector}/${project.slug}/`;
    await visit(route, `document.querySelector('main')?.dataset.projectDetail === '${project.slug}'`);
    for (const language of ['fr', 'en']) {
      await locale(language);
      for (const width of [320, 390, 768, 1440]) {
        await b.send('Emulation.setDeviceMetricsOverride', { width, height: 960, deviceScaleFactor: 1, mobile: false });
        await evaluate('window.scrollTo(0,0)');
        assert.equal(await evaluate('document.documentElement.scrollWidth > innerWidth'), false, project.slug + ' ' + language + ' ' + width);
        results.push({ slug: project.slug, language, width, overflow: false });
      }
      assert.equal(await evaluate('document.querySelectorAll("h1").length'), 1);
      assert.equal(await evaluate('document.querySelectorAll("#project-overview > p").length >= 3'), true);
      assert.equal(await evaluate('document.querySelectorAll("#project-details article").length'), 3);
      assert.equal(await evaluate('document.querySelectorAll("[data-project-image]").length'), project.images);
      assert.ok((await evaluate('document.querySelector("link[rel=canonical]").href')).endsWith(route));
      await noPlaceholders();
      const facts = await evaluate('document.querySelector("aside dl").innerText');
      if (project.slug === 'ellysium-villas-conakry') {
        assert.match(facts, /SOHA Constructions/);
        assert.match(facts, /10 villas/);
        assert.match(facts, language === 'fr' ? /En cours/ : /Ongoing/);
      }
      if (['afi-administrative-building', 'tcc', 'lera'].includes(project.slug)) assert.doesNotMatch(facts, /Localisation|Location/);
      await evaluate('document.querySelector("[data-project-hero]").focus()');
      await click('[data-project-hero]');
      await wait('document.querySelector("dialog").open && document.body.style.overflow === "hidden"');
      await wait('document.querySelector("dialog img").complete && document.querySelector("dialog img").naturalWidth > 0');
      assert.equal(await evaluate('document.activeElement.dataset.viewerAction'), 'close');
      assert.equal(await evaluate('Number(document.querySelector("[data-viewer-thumbnail][aria-pressed=true]").dataset.viewerThumbnail)'), project.cover);
      await click(`[data-viewer-thumbnail="${project.images - 1}"]`);
      await click('[data-viewer-action=next]');
      await wait('document.querySelector("[data-viewer-thumbnail][aria-pressed=true]").dataset.viewerThumbnail === "0"');
      await key('ArrowRight', 'ArrowRight', 39);
      await wait('document.querySelector("[data-viewer-thumbnail][aria-pressed=true]").dataset.viewerThumbnail === "1"');
      await click('[data-viewer-action=zoom]');
      await wait('document.querySelector("[data-viewer-action=zoom]").getAttribute("aria-pressed") === "true"');
      assert.equal(await evaluate('getComputedStyle(document.querySelector("dialog img")).objectFit'), 'contain');
      await click('[data-viewer-action=next]');
      await wait('document.querySelector("[data-viewer-action=zoom]").getAttribute("aria-pressed") === "false"');
      await evaluate(`document.querySelector('[data-viewer-thumbnail="${project.images - 1}"]').focus()`);
      await key('Tab', 'Tab', 9);
      assert.equal(await evaluate('!!document.activeElement.closest("dialog")'), true);
      await closeViewer();
      assert.equal(await evaluate('document.activeElement.hasAttribute("data-project-hero")'), true);
    }
    console.log(project.slug + ': details, media labels and image viewer passed');
    if (['ellysium-villas-conakry', 'afi-administrative-building', 'tcc'].includes(project.slug)) {
      await locale('fr');
      await evaluate('window.scrollTo(0,0)');
      await screenshot('project-' + project.slug + '-desktop');
      await b.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
      await evaluate('document.querySelector("#project-overview").scrollIntoView({block:"start"})');
      await screenshot('project-' + project.slug + '-mobile');
    }
  }

  await b.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await b.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
  await visit('/projects/residential/ellysium-villas-conakry/', '!!document.querySelector("[data-project-hero]")');
  await click('[data-project-hero]');
  await wait('document.querySelector("dialog").open');
  assert.equal(await evaluate('document.querySelector("dialog").scrollWidth > innerWidth'), false);
  const area = await evaluate('(() => {const r=document.querySelector("dialog img").getBoundingClientRect();return {x:r.x+r.width*.8,y:r.y+r.height*.5,end:r.x+r.width*.2}})()');
  await b.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: area.x, y: area.y }] });
  for (let i = 1; i <= 4; i++) await b.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: area.x + (area.end - area.x) * i / 4, y: area.y }] });
  await b.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await wait('document.querySelector("[data-viewer-thumbnail][aria-pressed=true]").dataset.viewerThumbnail === "1"');
  await closeViewer();
  console.log('Mobile viewer swipe and focus containment: passed');

  for (const [sector, count] of [['residential', 3], ['commercial', 2], ['industrial', 1], ['infrastructure', 1], ['education', 1], ['architecture', 2]]) {
    await visit(`/projects/${sector}/`, '!!document.querySelector("#projects-grid")');
    await wait(`document.querySelectorAll('#projects-grid [data-project]').length === ${count}`);
  }
  await visit('/', '!!document.querySelector("#featured-projects-title")');
  assert.equal(await evaluate('document.querySelector("#featured-projects-title").closest("section").querySelectorAll("[data-project]").length'), 4);
  assert.equal(await evaluate('document.querySelector("#featured-projects-title").closest("section").innerText.includes("Malabo")'), false);
  const links = await evaluate('Array.from(document.querySelector("#featured-projects-title").closest("section").querySelectorAll("[data-project] a")).map(a=>a.getAttribute("href"))');
  assert.ok(links.every(link => cases.some(project => link === `/projects/${project.sector}/${project.slug}/`)));
  await fs.writeFile('tmp/verification/project-portfolio-checks.json', JSON.stringify(results, null, 2));
  console.log('All six sector routes and four real homepage project links: passed');
} finally { await b.close(); }
