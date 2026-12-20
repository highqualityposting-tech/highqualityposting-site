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
    try { window.gtag('event', name, { ...params, service, send_to: id }); } catch {}
  };
  window.hqpTrack = track;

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
      else if (url.hostname === 'docs.google.com' && url.pathname.startsWith('/forms/')) method = 'external_form';
      else if (url.hostname === 'lin.ee' || url.hostname === 'line.me') method = 'line';
      else if (url.protocol === 'tel:') method = 'phone';
      else if (url.protocol === 'mailto:') method = 'email';
      if (method) track('contact_cta_click', { contact_method: method, destination_service: destination || service });
      if (destination && destination !== service) track('service_navigation', { destination_service: destination });
    } catch {}
  }, true);
})();
