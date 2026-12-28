// Search and topic filter on the blog page. Every article is in the page without it.
(() => {
  const box = document.getElementById('filter');
  const q = document.getElementById('q');
  const buttons = [...box.querySelectorAll('[data-filter]')];
  const topics = [...document.querySelectorAll('.topic')];
  let topic = '';
  const apply = () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    let any = false;
    topics.forEach((t) => {
      let here = false;
      t.querySelectorAll('.post').forEach((p) => {
        const ok = (!topic || p.dataset.category === topic) && words.every((w) => p.dataset.search.includes(w));
        p.hidden = !ok;
        here = here || ok;
      });
      t.hidden = !here;
      any = any || here;
    });
    document.getElementById('none').hidden = any;
  };
  box.hidden = false;
  q.addEventListener('input', apply);
  buttons.forEach((b) => b.addEventListener('click', () => {
    topic = b.dataset.filter;
    buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    apply();
  }));
})();
