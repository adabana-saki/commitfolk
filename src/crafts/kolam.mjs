import { S, each, rect, path, circle, n, rng, times, tools } from '../lib.mjs';
const F = '#fffaf0', K = '#e2603a', H = S / 2;
/* Mirror curves: the line runs once round every dot. Between two worked days it crosses over;
   next to an empty day it turns back, so every line stays a closed loop. */
function loop(cx, cy, open) {
  const P = [[0, -H + 0.9], [H - 0.9, 0], [0, H - 0.9], [-H + 0.9, 0]], full = [[0, -H], [H, 0], [0, H], [-H, 0]];
  const flat = [[1, 0], [0, 1], [-1, 0], [0, -1]], diag = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
  let d = '';
  for (let q = 0; q < 4; q++) {
    const e = (q + 1) % 4, a = open[q] ? full[q] : P[q], b = open[e] ? full[e] : P[e];
    const ta = open[q] ? diag[q].map((v) => v * 0.707) : flat[q], tb = open[e] ? diag[q].map((v) => v * 0.707) : flat[e], k = 4.6;
    d += `M${n(cx + a[0])} ${n(cy + a[1])}C${n(cx + a[0] + ta[0] * k)} ${n(cy + a[1] + ta[1] * k)} ${n(cx + b[0] - tb[0] * k)} ${n(cy + b[1] - tb[1] * k)} ${n(cx + b[0])} ${n(cy + b[1])}`;
  }
  return d;
}
export default {
  id: 'kolam', name: 'Sikku kolam', place: 'Tamil Nadu, India', made: 'drawn in rice flour', unit: '1 dot', zero: 'a dot still waiting for its line',
  ink: F, plate: '#6f3a29',
  about: 'Lines of rice flour looped around a grid of dots on the threshold, drawn fresh every morning. The loops follow the real rule: every worked dot is encircled and every line closes.',
  defs: (p) => { const r = rng('earth'); return `<pattern id="${p}e" width="85" height="85" patternUnits="userSpaceOnUse">${rect(0, 0, 85, 85, '#6f3a29')}${times(46, () => circle(r(0, 85), r(0, 85), r(0.4, 1.3), r() < 0.5 ? '#824a36' : '#5d2e20'))}</pattern>`; },
  ground: (x, y, w, h, p) => rect(x, y, w, h, `url(#${p}e)`),
  days(g) {
    let line = '', dots = '';
    each(g, (d, x, y, c, r) => {
      const cx = x + H, cy = y + H, on = (a, b) => (g.at(a, b)?.v ?? 0) > 0;
      if (d.v) line += loop(cx, cy, [on(c, r - 1), on(c + 1, r), on(c, r + 1), on(c - 1, r)]);
      if (d.v >= 3) dots += times(4, (i) => circle(cx + [2.9, 0, -2.9, 0][i], cy + [0, 2.9, 0, -2.9][i], d.v === 4 ? 1.7 : 1.2, K));
      dots += circle(cx, cy, d.v === 0 ? 1.2 : d.v === 1 ? 1.4 : 2, d.v === 0 ? '#e9cdb8' : F);
    });
    return path(line, 'none', F, 1.5, 'stroke-linecap="round"') + dots;
  },
  band(x0, w) {
    let a = '', b = '', o = ''; const s = Math.floor(x0 / 34) * 34;
    for (let x = s; x < x0 + w; x += 34) { a += `M${x} 17C${x + 8} 1 ${x + 26} 1 ${x + 34} 17`; b += `M${x} 17C${x + 8} 33 ${x + 26} 33 ${x + 34} 17M${x + 17} 11l6 6-6 6-6-6z`; o += circle(x + 17, 17, 2.2, K) + circle(x, 6, 1.5, F) + circle(x, 28, 1.5, F); }
    return path(a + b, 'none', F, 1.7) + o;
  },
  tool: () => tools.flour(),
};
