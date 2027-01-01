// GA4 attributes these events to the session's manual campaign content (utm_content).
// Keep development and Vercel preview clicks out of the production enquiry report.
(() => {
  if (!['www.highqualityposting.jp', 'highqualityposting.jp'].includes(location.hostname)) return;
  const estimateForm = '/forms/d/e/1FAIpQLSdzo8jbToiiif2oPkjOyi8aSiLxAwg5Sdrera3GPpOSqJmPLw/viewform';
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link || typeof window.hqpTrack !== 'function') return;
    const url = new URL(link.href);
    let name;
    if (link.hasAttribute('data-hqp-estimate') || (url.hostname === 'docs.google.com' && url.pathname === estimateForm)) name = 'estimate_form_open';
    else if (url.hostname === 'lin.ee' && url.pathname === '/vsdXP7a') name = 'estimate_line_click';
    else if (url.protocol === 'tel:') name = 'estimate_phone_click';
    if (name) window.hqpTrack(name);
  }, true);
})();
