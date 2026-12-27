import { S, each, bitmapPaths, path, rect, tools } from '../lib.mjs';
const st = S / 3, R = '#b8202c', B = '#231d1c';
const x = (a, b) => `M${+(a + 0.7).toFixed(1)} ${+(b + 0.7).toFixed(1)}l4.300 4.300m0-4.300l-4.300 4.300`;
const DAY = [[], ['...', '.R.', '...'], ['.R.', 'RBR', '.R.'], ['RBR', 'B.B', 'RBR'], ['RRR', 'RBR', 'RRR']];
const EDGE = ['....R.....', '...RBR....', 'R.RB.BR.RB', 'R.RB.BR.RB', '...RBR....', '....R.....'];
export default {
  id: 'cross-stitch', name: 'Cross-stitch embroidery', place: 'Ukraine', made: 'cross-stitched', unit: '9 crosses', zero: 'bare linen',
  ink: B, plate: '#f3ecdd',
  about: 'Red and black counted-thread embroidery on linen, as on a vyshyvanka shirt. The border is an invented rhomb, not the pattern of any one region.',
  defs: (p) => `<pattern id="${p}li" width="${S / 6}" height="${S / 6}" patternUnits="userSpaceOnUse">${rect(0, 0, 3, 3, '#f3ecdd')}<path d="M0 .4H3M.4 0V3" stroke="#dfd4bd" stroke-width=".55"/></pattern>`,
  ground: (a, b, w, h, p) => rect(a, b, w, h, `url(#${p}li)`),
  days(g) { const c = {}; each(g, (d, a, b) => { bitmapPaths(DAY[d.v], a, b, st, x, c); }); return path(c.R, 'none', R, 1.7, 'stroke-linecap="round"') + path(c.B, 'none', B, 1.7, 'stroke-linecap="round"'); },
  band(x0, w) { const c = {}, k = st * 10; for (let a = Math.floor(x0 / k) * k; a < x0 + w; a += k) bitmapPaths(EDGE, a, 0, st, x, c); return path(c.R, 'none', R, 1.7, 'stroke-linecap="round"') + path(c.B, 'none', B, 1.7, 'stroke-linecap="round"'); },
  tool: () => tools.needle(R),
};
