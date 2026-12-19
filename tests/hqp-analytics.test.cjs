const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const test = require('node:test');
const src = fs.readFileSync(require('node:path').join(__dirname, '../hqp-analytics.js'), 'utf8');

function boot(url) {
  const location = new URL(url), scripts = [], listeners = {};
  const window = {};
  const document = {
    createElement: () => ({}),
    head: { appendChild: (s) => scripts.push(s) },
    addEventListener: (name, fn) => { listeners[name] = fn; }
  };
  const ctx = vm.createContext({window, document, location, URL});
  vm.runInContext(src, ctx);
  function click(href) { listeners.click({target: {closest: () => ({href})}}); }
  function calls() { return Array.from(window.dataLayer || [], a => Array.from(a)); }
  return {window, scripts, ctx, click, calls};
}
for (const url of [
  'https://www.highqualityposting.jp/',
  'https://highqualityposting.jp/index.html',
  'https://www.highqualityposting.jp/hqp-app.html',
  'https://hqp-onepage-production-system.vercel.app/homepage-production?utm_source=instagram&utm_medium=social'
]) test('one correct tag and linker: '+url, () => {
  const a = boot(url); assert.equal(a.scripts.length, 1);
  assert.equal(a.scripts[0].src, 'https://www.googletagmanager.com/gtag/js?id=G-QN91EZMQR8');
  assert.deepEqual(a.calls().map(x => x[0]), ['set', 'js', 'config']);
  assert.equal(a.calls()[0][1], 'linker');
  assert.equal(a.calls()[0][2].accept_incoming, true);
  assert.equal(a.calls()[2][1], 'G-QN91EZMQR8');
  vm.runInContext(src, a.ctx); assert.equal(a.scripts.length, 1);
});
for (const url of [
  'http://localhost:3000/homepage-production',
  'http://127.0.0.1/',
  'https://hqp-posting-brand-preview.vercel.app/',
  'https://hqp-studio-brand-preview.vercel.app/homepage-production',
  'https://www.highqualityposting.jp/preview/garden/index.html',
  'https://hqp-onepage-production-system.vercel.app/customer/project/example',
  'https://hqp-onepage-production-system.vercel.app/homepage-production/demo/suiha'
]) test('does not initialize: '+url, () => {
  const a = boot(url); assert.equal(a.scripts.length, 0); assert.equal(a.window.gtag, undefined);
});
test('navigation and contact click with no personally identifying payload', () => {
  const a = boot('https://www.highqualityposting.jp/');
  a.click('https://hqp-onepage-production-system.vercel.app/homepage-production#apply');
  a.click('https://docs.google.com/forms/d/e/example/viewform');
  a.click('tel:09000000000');
  const events = a.calls().filter(c => c[0] === 'event');
  assert.deepEqual(events.map(c => c[1]), ['contact_cta_click','service_navigation','contact_cta_click','contact_cta_click']);
  assert.equal(events[0][2].contact_method,'production_form');
  assert.equal(events[1][2].destination_service,'homepage_production');
  assert.equal(events[2][2].contact_method,'external_form');
  assert.equal(events[3][2].contact_method,'phone');
  assert.ok(!JSON.stringify(events).includes('09000000000'));
});
test('successful lead uses only service metadata', () => {
  const a = boot('https://hqp-onepage-production-system.vercel.app/homepage-production');
  a.window.hqpTrack('generate_lead', { contact_method: 'production_form' });
  assert.equal(a.calls()[3][1],'generate_lead');
  assert.equal(a.calls()[3][2].service,'homepage_production');
});
