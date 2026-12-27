import { S, each, rect, path, n, tools } from '../lib.mjs';
const C = ['#c79a72', '#5bbab2', '#e2a32f', '#1f7a58', '#1d4d9f'], W = '#f3ecdb';
const star = (cx, cy, R, r) => { let d = ''; for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8 - Math.PI / 2, q = i % 2 ? r : R; d += `${i ? 'L' : 'M'}${n(cx + Math.cos(a) * q)} ${n(cy + Math.sin(a) * q)}`; } return d + 'Z'; };
export default {
  id: 'zellige', name: 'Zellige mosaic', place: 'Morocco', made: 'cut and set by hand', unit: '1 star', zero: 'unglazed clay',
  ink: '#17335f', plate: W,
  about: 'Glazed clay chipped into stars and crosses and set by hand. Eight-pointed stars with crosses between them are a classic layout of the craft.',
  defs: () => '',
  ground: (x, y, w, h) => rect(x, y, w, h, W),
  days(g) {
    const by = ['', '', '', '', '']; let eye = '';
    each(g, (d, x, y) => { by[d.v] += star(x + 8.5, y + 8.5, 8.6, 6.4); if (d.v === 4) eye += star(x + 8.5, y + 8.5, 4, 2.6); if (d.v === 3) eye += star(x + 8.5, y + 8.5, 2.6, 1.7); });
    return rect(g.from * S, 0, (g.to - g.from) * S, 7 * S, W) + by.map((d, i) => path(d, C[i], '#8f8169', 0.5)).join('') + path(eye, W);
  },
  band(x0, w) {
    let a = '', b = '', st = '', q = ''; const s = Math.floor(x0 / 34) * 34;
    for (let x = s; x < x0 + w; x += 34) { a += `M${x} 28L${x + 17} 6L${x + 34} 28`; b += `M${x} 6L${x + 17} 28L${x + 34} 6`; st += star(x + 17, 17, 5.2, 3.6); q += star(x, 17, 5.2, 3.6); }
    return rect(x0, 0, w, 34, '#1d4d9f') + path(a, 'none', W, 4.4) + path(b, 'none', W, 4.4) + path(a, 'none', '#1f7a58', 2.2) + path(b, 'none', '#1f7a58', 2.2) + path(st, '#e2a32f') + path(q, '#e2a32f') + rect(x0, 0, w, 2.4, W) + rect(x0, 31.6, w, 2.4, W);
  },
  tool: () => tools.hammer(),
};
