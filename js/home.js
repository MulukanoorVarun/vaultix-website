// The encryption demo: real AES-256-GCM with a throwaway key that never leaves this page.
(async () => {
  if (!window.crypto || !crypto.subtle) return;
  const input = document.getElementById('seal-in');
  const part = (n) => document.querySelector(`[data-part="${n}"]`);
  const hex = (b) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('').replace(/(.{4})(?=.)/g, '$1 ');
  const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  let run = 0;
  const seal = async () => {
    const mine = ++run;
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const out = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(input.value)));
    if (mine !== run) return;
    part('nonce').textContent = hex(iv);
    part('tag').textContent = hex(out.slice(-16));
    part('text').textContent = input.value ? hex(out.slice(0, -16)) : 'Type something to encrypt it';
  };
  input.addEventListener('input', seal);
  const again = document.getElementById('seal-again');
  again.hidden = false;
  again.addEventListener('click', seal);
})();
