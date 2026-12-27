import { S, rect, path, n, rng, tools } from '../lib.mjs';
const C = [['#f1ead9', '#e9dfc8', '#f5f0e4'], ['#cfdcc2', '#c3d5cf', '#dcd9a8'], ['#f0b7a4', '#eec27a', '#e9a9b4'], ['#6f9dbb', '#8fae78', '#c98bb0'], ['#b8324a', '#2f5688', '#d9552f']];
export default {
  id: 'jogakbo', name: 'Jogakbo patchwork', place: 'Korea', made: 'pieced from scraps', unit: '1 scrap', zero: 'undyed cloth',
  ink: '#3a2b33', plate: '#efe7d5',
  about: 'Wrapping cloths sewn from leftover ramie and silk. Days at the same pace join into one longer scrap, so a seam appears only where your rhythm changed.',
  defs: (p) => `<linearGradient id="${p}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient>`,
  ground: (x, y, w, h) => rect(x, y, w, h, '#efe7d5'),
  days(g, p) {
    let o = '', seam = ''; const jx = (c) => (c <= g.first || c >= g.last ? 0 : rng('x' + c)(-3, 3));
    for (let c = g.from; c < g.to; c++) {
      let r = 0; while (r < 7) {
        const d = g.at(c, r); if (!d) { r++; continue; } let e = r + 1; while (e < 7 && g.at(c, e)?.v === d.v) e++;
        const jy = (k) => (k === 0 || k === 7 ? 0 : rng(c + ':' + k)(-3, 3)), x0 = c * S + jx(c), x1 = (c + 1) * S + jx(c + 1), y0 = r * S + jy(r), y1 = e * S + jy(e), q = rng('c' + c + r);
        o += rect(x0, y0, x1 - x0, y1 - y0, C[d.v][Math.floor(q(0, 3))]); seam += `M${n(x0)} ${n(y0)}H${n(x1)}V${n(y1)}H${n(x0)}Z`; r = e;
      }
    }
    return o + rect(g.from * S, 0, (g.to - g.from) * S, 7 * S, `url(#${p}l)`) + path(seam, 'none', '#4a3540', 2.4, 'opacity=".22"') + path(seam, 'none', '#fffdf6', 0.8, 'stroke-dasharray="2 1.600"');
  },
  band(x0, w) {
    let o = '', seam = ''; const f = ['#b8324a', '#f1ead9', '#2f5688', '#eec27a', '#6f9dbb', '#f0b7a4'];
    for (let i = Math.floor(x0 / 34); i * 34 < x0 + w; i++) { const x = i * 34, a = f[((i % 6) + 6) % 6], b = f[(((i + 3) % 6) + 6) % 6]; o += path(`M${x} 34L${x + 17} 0L${x + 34} 34Z`, a) + path(`M${x + 17} 0H${x + 51}L${x + 34} 34Z`, b); seam += `M${x} 34L${x + 17} 0L${x + 34} 34`; }
    return o + path(seam, 'none', '#4a3540', 2.4, 'opacity=".25"') + path(seam + `M${x0} .600H${x0 + w}M${x0} 33.400H${x0 + w}`, 'none', '#fffdf6', 0.9, 'stroke-dasharray="2.400 1.800"');
  },
  tool: () => tools.needle('#b8324a'),
};
