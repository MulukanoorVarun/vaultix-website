// Password generator. Same character sets, limits and ratings as the Vaultix app.
(() => {
  const $ = (id) => document.getElementById(id);
  const SETS = { lower: 'abcdefghijklmnopqrstuvwxyz', upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', digits: '0123456789', symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?' };
  const ALIKE = '1lI0OosS58B';
  let password = '';

  // Discards values that would make some characters more likely than others.
  const pick = (max) => {
    const limit = Math.floor(0x100000000 / max) * max;
    const box = new Uint32Array(1);
    do crypto.getRandomValues(box); while (box[0] >= limit);
    return box[0] % max;
  };

  const make = () => {
    const length = Number($('len').value);
    const sets = Object.keys(SETS).filter((k) => $(k).checked)
      .map((k) => [...SETS[k]].filter((c) => !$('clear').checked || !ALIKE.includes(c)));
    const pool = sets.flat();
    const chars = sets.map((s) => s[pick(s.length)]);
    while (chars.length < length) chars.push(pool[pick(pool.length)]);
    for (let i = chars.length - 1; i > 0; i--) { const j = pick(i + 1); [chars[i], chars[j]] = [chars[j], chars[i]]; }
    password = chars.join('');

    const line = document.createElement('span');
    chars.forEach((c) => {
      const s = document.createElement('span');
      s.textContent = c;
      if (SETS.digits.includes(c)) s.className = 'n';
      else if (SETS.symbols.includes(c)) s.className = 's';
      line.appendChild(s);
    });
    $('made').replaceChildren(line);

    const bits = Math.floor(length * Math.log2(pool.length));
    const level = bits < 40 ? 0 : bits < 60 ? 1 : bits < 80 ? 2 : 3;
    $('fill').className = `r${level}`;
    $('rating').textContent = ['Weak', 'Fair', 'Good', 'Strong'][level];
    $('bits').textContent = `About ${bits} bits`;
    $('len-out').textContent = length;
  };

  const kinds = Object.keys(SETS).map($);
  kinds.forEach((box) => box.addEventListener('change', () => {
    if (!kinds.some((b) => b.checked)) { box.checked = true; window.vaultixToast('Keep at least one kind of character'); }
    make();
  }));
  $('clear').addEventListener('change', make);
  $('len').addEventListener('input', make);
  $('again').addEventListener('click', make);
  $('copy').addEventListener('click', async () => {
    if (await window.vaultixCopy(password, 'Password copied')) document.dispatchEvent(new CustomEvent('vaultix:tool', { detail: 'password_generator' }));
  });
  make();
})();
