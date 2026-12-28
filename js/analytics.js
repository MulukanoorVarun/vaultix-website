// Google Analytics 4. This file is only added to pages when an ID is set in
// tools/site.config.mjs, and nothing loads until the visitor accepts.
(() => {
  const id = document.currentScript.getAttribute('data-ga');
  const KEY = 'vaultix_analytics';
  let choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) { /* Private mode. */ }
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function start() {
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(s);
    document.addEventListener('vaultix:tool', (e) => gtag('event', 'use_tool', { tool_name: e.detail }));
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (!a) return;
      const cta = a.getAttribute('data-cta');
      if (cta) gtag('event', a.host === 'play.google.com' ? 'play_store_click' : a.protocol === 'mailto:' ? 'notify_click' : 'download_page_click', { cta_name: cta, transport_type: 'beacon' });
      else if (a.protocol === 'mailto:') gtag('event', 'contact_click', { transport_type: 'beacon' });
    });
  }

  if (choice === 'yes') { start(); return; }
  if (choice === 'no') return;
  const bar = document.createElement('section');
  bar.className = 'consent';
  bar.setAttribute('aria-label', 'Analytics choice');
  bar.innerHTML = '<p>May we use Google Analytics cookies to see which pages are useful? The site works the same either way.</p><div><button type="button" class="btn btn-soft btn-sm" data-choice="no">Decline</button><button type="button" class="btn btn-soft btn-sm" data-choice="yes">Accept</button></div>';
  bar.addEventListener('click', (e) => {
    const value = e.target.getAttribute('data-choice');
    if (!value) return;
    try { localStorage.setItem(KEY, value); } catch (err) { /* Private mode. */ }
    bar.remove();
    if (value === 'yes') start();
  });
  document.body.appendChild(bar);
})();
