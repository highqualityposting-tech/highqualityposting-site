// HQP public marketing analytics. This file must not run on previews or customer portals.
(() => {
  'use strict';
  const id = 'G-QN91EZMQR8';
  const postingHosts = ['highqualityposting.jp', 'www.highqualityposting.jp'];
  const studioHost = 'hqp-onepage-production-system.vercel.app';
  const serviceFor = (url) => {
    if (url.protocol !== 'https:') return null;
    if (postingHosts.includes(url.hostname)) {
      if (url.pathname === '/' || url.pathname === '/index.html') return 'posting';
      if (url.pathname === '/hqp-app.html') return 'app';
    }
    if (url.hostname === studioHost && ['/homepage-production', '/homepage-production/'].includes(url.pathname)) return 'homepage_production';
    return null;
  };
  const service = serviceFor(location);
  if (!service || window.hqpAnalyticsInitialized) return;
  window.hqpAnalyticsInitialized = true;

  const params = new URLSearchParams(location.search);
  const testParam = params.get('hqp_test');
  const testStorageKey = 'hqp-marketing-test';
  let testTraffic = testParam === '1' || params.get('utm_medium') === 'test';
  try {
    if (testTraffic) sessionStorage.setItem(testStorageKey, '1');
    else if (testParam === '0') sessionStorage.removeItem(testStorageKey);
    else testTraffic = sessionStorage.getItem(testStorageKey) === '1';
  } catch { /* Tracking can still be disabled for the current URL. */ }
  if (testTraffic) {
    document.querySelectorAll('a[data-hqp-estimate]').forEach(link => {
      const url = new URL(link.href);
      url.searchParams.set('hqp_test', '1');
      link.href = url.toString();
    });
    return;
  }

  const searchEngines = { 'google.com': 'google', 'google.co.jp': 'google', 'bing.com': 'bing', 'search.yahoo.co.jp': 'yahoo' };
  const socialSites = { 'instagram.com': 'instagram', 'facebook.com': 'facebook', 'threads.com': 'threads', 'threads.net': 'threads', 'x.com': 'x', 't.co': 'x' };
  const knownSources = new Set(['google', 'bing', 'yahoo', 'instagram', 'facebook', 'threads', 'x', 'line', 'email', 'qr', 'partner', 'hqp']);
  const knownMedia = new Set(['cpc', 'ppc', 'organic', 'social', 'paid_social', 'email', 'qr', 'referral']);
  const identifyAcquisition = () => {
    const source = (params.get('utm_source') || '').toLowerCase();
    const medium = (params.get('utm_medium') || '').toLowerCase();
    if (params.has('gclid') || params.has('gbraid') || params.has('wbraid')) return { lead_source: 'google', lead_medium: 'cpc' };
    if (source || medium) return { lead_source: knownSources.has(source) ? source : 'other', lead_medium: knownMedia.has(medium) ? medium : 'other' };
    let referrer;
    try { referrer = new URL(document.referrer).hostname.replace(/^www\./, ''); } catch { /* No referrer. */ }
    if (!referrer || postingHosts.includes(referrer) || referrer === studioHost) return null;
    const match = (sites) => Object.entries(sites).find(([host]) => referrer === host || referrer.endsWith('.' + host))?.[1];
    const search = match(searchEngines);
    if (search) return { lead_source: search, lead_medium: 'organic' };
    const social = match(socialSites);
    if (social) return { lead_source: social, lead_medium: 'social' };
    return { lead_source: 'other', lead_medium: 'referral' };
  };
  const acquisitionKey = 'hqp-marketing-acquisition';
  let acquisition = identifyAcquisition();
  try {
    if (acquisition) sessionStorage.setItem(acquisitionKey, JSON.stringify(acquisition));
    else {
      const saved = JSON.parse(sessionStorage.getItem(acquisitionKey) || 'null');
      if (saved && (knownSources.has(saved.lead_source) || saved.lead_source === 'other') &&
          (knownMedia.has(saved.lead_medium) || saved.lead_medium === 'other')) {
        acquisition = { lead_source: saved.lead_source, lead_medium: saved.lead_medium };
      }
    }
  } catch { /* Browsers can block storage. */ }
  acquisition ||= { lead_source: 'direct', lead_medium: 'none' };

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  // Set this before config so Google can decorate links and accept incoming _gl.
  window.gtag('set', 'linker', { domains: ['highqualityposting.jp', studioHost], accept_incoming: true });
  window.gtag('js', new Date());
  window.gtag('config', id);
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(script);

  const track = (name, params = {}) => {
    // Prevent analytics errors from interrupting a visitor's navigation or form.
    try { window.gtag('event', name, { ...params, ...(name === 'generate_lead' ? acquisition : {}), service, send_to: id }); } catch {}
  };
  window.hqpTrack = track;

  // Only forward validated campaign labels. Never copy arbitrary query data.
  document.querySelectorAll('a[data-hqp-estimate]').forEach(link => {
    const url = new URL(link.href);
    if (url.hostname !== studioHost || url.pathname !== '/posting-estimate') return;
    if (acquisition.lead_source !== 'direct') {
      url.searchParams.set('utm_source', acquisition.lead_source);
      url.searchParams.set('utm_medium', acquisition.lead_medium);
    }
    const label = params.get('utm_campaign');
    if (label === 'hqp_posting_search') url.searchParams.set('utm_campaign', label);
    link.href = url.toString();
  });

  // One interaction per page, excluding the initial calculation and any quantities.
  document.querySelector('#estimate .estimate-ui')?.addEventListener('input', () => {
    track('estimate_calculator_start');
  }, { once: true });

  document.addEventListener('click', (event) => {
    try {
      const link = event.target.closest?.('a[href]');
      if (!link) return;
      const url = new URL(link.href, location.href);
      const destination = serviceFor(url);
      let method;
      if (destination && ['#apply', '#campaign-fields'].includes(url.hash)) method = 'production_form';
      else if (destination && url.hash === '#contact') method = 'posting_contact';
      else if (destination && url.hash === '#app-apply') method = 'app_notice';
      else if (url.hostname === studioHost && url.pathname === '/posting-estimate') method = 'posting_form';
      else if (url.hostname === 'docs.google.com' && url.pathname.startsWith('/forms/')) method = 'external_form';
      else if (url.hostname === 'lin.ee' || url.hostname === 'line.me') method = 'line';
      else if (url.protocol === 'tel:') method = 'phone';
      else if (url.protocol === 'mailto:') method = 'email';
      if (method) track('contact_cta_click', { contact_method: method, destination_service: destination || service });
      if (destination && destination !== service) track('service_navigation', { destination_service: destination });
    } catch {}
  }, true);
})();
