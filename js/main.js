// Every page: theme switch, menu, toast and copy-link button.
(() => {
  const html = document.documentElement;
  const dark = window.matchMedia('(prefers-color-scheme: dark)');
  const shown = () => html.getAttribute('data-theme') || (dark.matches ? 'dark' : 'light');
  const mark = () => html.setAttribute('data-shown', shown());
  mark();
  dark.addEventListener('change', mark);
  const theme = document.getElementById('theme');
  theme.hidden = false;
  theme.addEventListener('click', () => {
    const next = shown() === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    try { localStorage.setItem('vaultix_theme', next); } catch (e) { /* Private mode. */ }
    mark();
  });

  const drawer = document.querySelector('.drawer');
  document.addEventListener('click', (e) => { if (drawer.open && !drawer.contains(e.target)) drawer.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer.open) { drawer.open = false; drawer.querySelector('summary').focus(); } });

  const toast = document.getElementById('toast');
  let timer;
  window.vaultixToast = (message) => {
    toast.textContent = message;
    toast.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('on'), 2400);
  };
  window.vaultixCopy = async (text, done) => {
    try { await navigator.clipboard.writeText(text); window.vaultixToast(done); return true; }
    catch (e) { window.vaultixToast('Your browser blocked copying. Select the text instead.'); return false; }
  };
  document.querySelectorAll('[data-copy]').forEach((b) => {
    b.hidden = false;
    b.addEventListener('click', () => window.vaultixCopy(b.getAttribute('data-copy'), 'Link copied'));
  });
})();
