/* Landing page demos: live 2FA chip, password generator, leak-check
   explainer, screen showcase, counters and hero tilt. Nothing here talks to
   the network. */
(() => {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (id) => document.getElementById(id);

  const randInt = (max) => {
    // Unbiased integer in [0, max) from the platform CSPRNG.
    const buf = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / max) * max;
    let x;
    do { crypto.getRandomValues(buf); x = buf[0]; } while (x >= limit);
    return x % max;
  };

  /* ---------- Hero 2FA chip (demo digits) ---------- */
  const code = $('totpCode'), bar = $('totpBar'), sec = $('totpSec');
  if (code && bar && sec) {
    const C = 100.5;
    const render = (digits) => {
      code.innerHTML = digits.map((d, i) => `${i === 3 ? ' ' : ''}<span class="dig">${d}</span>`).join('');
    };
    const newCode = () => Array.from({ length: 6 }, () => randInt(10));
    render(newCode());
    const tick = () => {
      const left = 30 - (Math.floor(Date.now() / 1000) % 30);
      sec.textContent = String(left);
      bar.style.strokeDashoffset = String(C * (1 - left / 30));
      bar.style.stroke = left <= 5 ? '#f43f5e' : '#10b981';
      sec.style.color = left <= 5 ? '#fb7185' : '';
      if (left === 30) {
        const digs = code.querySelectorAll('.dig');
        digs.forEach((d) => d.classList.add('flip'));
        setTimeout(() => render(newCode()), reduced ? 0 : 300);
        document.querySelectorAll('[data-mini-code]').forEach((el) => {
          const d = newCode().join('');
          el.textContent = `${d.slice(0, 3)} ${d.slice(3)}`;
        });
      }
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Hero tilt ---------- */
  const heroPhone = $('heroPhone');
  if (heroPhone && !reduced && window.matchMedia('(pointer: fine)').matches) {
    const hero = document.querySelector('.hero');
    hero.addEventListener('pointermove', (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      heroPhone.style.transform = `rotateY(${-14 + x * 16}deg) rotateX(${6 - y * 10}deg) rotateZ(1deg)`;
    });
    hero.addEventListener('pointerleave', () => { heroPhone.style.transform = ''; });
  }

  /* ---------- Autofill typing ---------- */
  const typed = $('afTyped');
  if (typed && !reduced) {
    const full = typed.textContent;
    let i = 0, dir = 1;
    setInterval(() => {
      i += dir;
      if (i > full.length + 12) dir = -3;
      if (i <= 0) { i = 0; dir = 1; }
      typed.textContent = full.slice(0, Math.max(0, Math.min(i, full.length)));
    }, 110);
  }

  /* ---------- Password generator ---------- */
  const out = $('genOut');
  if (out) {
    const sets = {
      genUpper: 'ABCDEFGHJKLMNPQRSTUVWXYZ',
      genLower: 'abcdefghijkmnopqrstuvwxyz',
      genNum: '23456789',
      genSym: '!@#$%^&*-_=+?',
    };
    const len = $('genLen'), lenOut = $('genLenOut'), meter = $('genMeter'), label = $('genLabel'), bits = $('genBits');
    let current = '';
    const esc = (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c] || c);

    const generate = () => {
      const active = Object.keys(sets).filter((id) => $(id).checked);
      if (!active.length) { $('genLower').checked = true; active.push('genLower'); }
      const pool = active.map((id) => sets[id]).join('');
      const n = Number(len.value);
      // One from each chosen set, the rest from the pool, then shuffle.
      const chars = active.map((id) => sets[id][randInt(sets[id].length)]);
      while (chars.length < n) chars.push(pool[randInt(pool.length)]);
      for (let i = chars.length - 1; i > 0; i--) { const j = randInt(i + 1); [chars[i], chars[j]] = [chars[j], chars[i]]; }
      current = chars.join('');
      out.innerHTML = chars.map((c) => /[0-9]/.test(c) ? `<span class="n">${c}</span>` : /[A-Za-z]/.test(c) ? c : `<span class="s">${esc(c)}</span>`).join('');

      const entropy = Math.round(n * Math.log2(pool.length));
      const levels = [
        [40, 'Weak', '#f43f5e', 22], [60, 'Fair', '#f59e0b', 45], [80, 'Strong', '#34d399', 72], [Infinity, 'Very strong', '#10b981', 100],
      ];
      const [, name, color, pct] = levels.find(([max]) => entropy < max);
      meter.style.width = pct + '%';
      meter.style.background = `linear-gradient(90deg, ${color}aa, ${color})`;
      label.textContent = name;
      label.style.color = color;
      bits.textContent = `~${entropy} bits`;
    };

    len.addEventListener('input', () => { lenOut.textContent = len.value; generate(); });
    Object.keys(sets).forEach((id) => $(id).addEventListener('change', generate));
    $('genRefresh').addEventListener('click', generate);
    $('genCopy').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(current);
        window.vxToast && window.vxToast('Copied. Paste it somewhere safe.');
      } catch (_) {
        window.vxToast && window.vxToast('Copy isn\'t available in this browser');
      }
    });
    generate();
  }

  /* ---------- Leak-check explainer ---------- */
  const leakIn = $('leakIn');
  if (leakIn) {
    const hashEl = $('leakHash'), sentEl = $('leakSent'), keptEl = $('leakKept');
    const supported = window.crypto && crypto.subtle && window.isSecureContext;
    const update = async () => {
      if (!supported) {
        hashEl.textContent = 'Open this page over https to see the live demo.';
        sentEl.textContent = keptEl.textContent = '—';
        return;
      }
      const v = leakIn.value;
      if (!v) { hashEl.textContent = sentEl.textContent = keptEl.textContent = '—'; return; }
      const buf = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(v));
      const hex = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
      if (leakIn.value !== v) return;
      hashEl.innerHTML = `<mark>${hex.slice(0, 5)}</mark>${hex.slice(5)}`;
      sentEl.innerHTML = `<mark>${hex.slice(0, 5)}</mark><span class="dim">${'•'.repeat(35)}</span>`;
      keptEl.innerHTML = `<span class="dim">•••••</span>${hex.slice(5)}`;
    };
    leakIn.addEventListener('input', update);
    update();
  }

  /* ---------- Showcase ---------- */
  const tabs = [...document.querySelectorAll('.show-tab')];
  const shots = [...document.querySelectorAll('.show-stage img')];
  if (tabs.length) {
    let idx = 0, timer;
    const select = (i, user) => {
      idx = (i + tabs.length) % tabs.length;
      const key = tabs[idx].dataset.shot;
      tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(j === idx)); t.tabIndex = j === idx ? 0 : -1; });
      shots.forEach((s) => s.classList.toggle('on', s.dataset.shot === key));
      if (user) clearInterval(timer);
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i, true));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); select(idx + 1, true); tabs[idx].focus(); }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); select(idx - 1, true); tabs[idx].focus(); }
      });
    });
    select(0);
    const stage = $('showStage');
    if (!reduced && 'IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => {
        clearInterval(timer);
        if (e.isIntersecting) timer = setInterval(() => select(idx + 1), 4200);
      }, { threshold: 0.4 }).observe(stage);
      stage.addEventListener('pointerenter', () => clearInterval(timer));
    }
  }

  /* ---------- Counters ---------- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const end = Number(e.target.dataset.count);
        if (reduced || end === 0) { e.target.textContent = String(end); return; }
        const t0 = performance.now(), dur = 1400;
        const step = (t) => {
          const p = Math.min(1, (t - t0) / dur);
          e.target.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => io.observe(c));
  }
})();
