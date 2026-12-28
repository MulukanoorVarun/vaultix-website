// The combination-lock ring used across the site and the cover images.
export const dial = (cls = 'dial') => {
  const at = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return `${(500 + r * Math.cos(a)).toFixed(1)} ${(500 + r * Math.sin(a)).toFixed(1)}`; };
  let major = '', minor = '';
  for (let i = 0; i < 100; i++) { const d = i * 3.6; if (i % 10 === 0) major += `M${at(d, 440)}L${at(d, 492)}`; else minor += `M${at(d, i % 5 ? 474 : 462)}L${at(d, 492)}`; }
  return `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 1000 1000" fill="none" stroke="currentColor" aria-hidden="true"><path d="${minor}" stroke-width="2"/><path d="${major}" stroke-width="5"/><circle cx="500" cy="500" r="405" stroke-width="1.5"/></svg>`;
};
