import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { browserSession } from './browser-session.mjs';

const routes = [
  '/projects/commercial/hillstation-mixed-use/',
  '/projects/',
  '/production-gallery/',
  '/',
];
const hydrationPattern = /hydration|didn.t match|server rendered HTML|recoverable error/i;
const results = [];
const server = await browserSession();
const client = await browserSession();
const errors = [];
client.on('Runtime.consoleAPICalled', event => {
  if (event.type === 'error') errors.push(event.args.map(arg => arg.value ?? arg.description ?? '').join(' '));
});
client.on('Runtime.exceptionThrown', event => errors.push(event.exceptionDetails.exception?.description ?? event.exceptionDetails.text));

const hrefs = html => [...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map(match => match[1].replace(/\/$/, '') || '/');
const navigate = async (page, method, params, label) => {
  let unsubscribe;
  const parsed = new Promise((resolve, reject) => {
    const timeout = setTimeout(() => { unsubscribe?.(); reject(new Error('HTML timed out: ' + label)); }, 30000);
    unsubscribe = page.on('Page.domContentEventFired', () => { clearTimeout(timeout); unsubscribe(); resolve(); });
  });
  await Promise.all([parsed, page.send(method, params)]);
};
const getServerLinks = async route => {
  await navigate(server, 'Page.navigate', { url: 'http://localhost:3001' + route }, route);
  // The DOM protocol works even while page JavaScript is disabled, so this
  // snapshot contains server HTML before React can recover a hydration error.
  const document = await server.send('DOM.getDocument', { depth: 1 });
  const nav = await server.send('DOM.querySelector', { nodeId: document.root.nodeId, selector: 'nav' });
  assert.ok(nav.nodeId, 'Server navigation missing on ' + route);
  const result = await server.send('DOM.getOuterHTML', { nodeId: nav.nodeId });
  return hrefs(result.outerHTML);
};
const selectLanguage = async language => {
  await client.waitFor(`(() => {
    const nav = document.querySelector('nav');
    if (!nav) return false;
    const buttons = Array.from(nav.querySelectorAll('button'));
    if (buttons.some(button => button.textContent.trim() === '${language}')) return true;
    buttons.find(button => button.querySelector('img') && button.getBoundingClientRect().width > 0)?.click();
    return false;
  })()`);
  await client.evaluate(`Array.from(document.querySelector('nav').querySelectorAll('button')).find(button => button.textContent.trim() === '${language}').click()`);
  await client.waitFor(`document.documentElement.lang === '${language}'`);
  await client.waitFor('!Array.from(document.querySelector("nav").querySelectorAll("button")).some(button => ["en","fr"].includes(button.textContent.trim()))');
};

try {
  await server.send('Emulation.setScriptExecutionDisabled', { value: true });
  await client.send('Runtime.enable');
  await client.send('Network.enable');
  await client.send('Network.setCacheDisabled', { cacheDisabled: false });
  let preloadId;
  for (const route of routes) {
    const expected = await getServerLinks(route);
    const expectedProjectSectors = expected.filter(href => /^\/projects\/[^/]+$/.test(href));
    assert.equal(expectedProjectSectors.length, 6);
    for (const language of ['fr', 'en']) {
      if (preloadId) await client.send('Page.removeScriptToEvaluateOnNewDocument', { identifier: preloadId });
      preloadId = (await client.send('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('language','${language}')` })).identifier;
      for (const width of [1440, 390]) {
        const errorStart = errors.length;
        await client.send('Emulation.setDeviceMetricsOverride', { width, height: 960, deviceScaleFactor: 1, mobile: false });
        await navigate(client, 'Page.navigate', { url: 'http://localhost:3001' + route }, route);
        await client.waitFor('document.readyState === "complete" && !!document.querySelector("main, h1")');
        await client.waitFor(`document.documentElement.lang === '${language}'`);
        await selectLanguage(language === 'fr' ? 'en' : 'fr');
        await selectLanguage(language);
        const actual = hrefs(await client.evaluate('document.querySelector("nav").outerHTML'));
        assert.deepEqual(actual, expected, 'Server/client menu differs: ' + route + ' ' + language + ' ' + width);
        await navigate(client, 'Page.reload', { ignoreCache: false }, route + ' cached reload');
        await client.waitFor(`document.readyState === 'complete' && document.documentElement.lang === '${language}'`);
        // A language switch confirms the page is hydrated before checking logs.
        await selectLanguage(language === 'fr' ? 'en' : 'fr');
        await selectLanguage(language);
        assert.deepEqual(hrefs(await client.evaluate('document.querySelector("nav").outerHTML')), expected);
        const failures = errors.slice(errorStart).filter(message => hydrationPattern.test(message));
        assert.deepEqual(failures, [], 'Hydration errors on ' + route);
        results.push({ route, language, width, serverProjectSectors: expectedProjectSectors.length, reload: 'passed', hydrationErrors: 0 });
        console.log(JSON.stringify(results[results.length - 1]));
      }
    }
  }
  await fs.mkdir('tmp/verification', { recursive: true });
  await fs.writeFile('tmp/verification/navigation-hydration.json', JSON.stringify(results, null, 2));
} finally {
  await Promise.allSettled([server.close(), client.close()]);
}
