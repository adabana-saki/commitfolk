import { S, each, bitmapPaths, path, rect, times, tools } from '../lib.mjs';
const st = S / 3, G = '#243252', W = '#f5ecdb', R = '#cf3b30';
const v = (x, y) => `M${+x.toFixed(1)} ${+y.toFixed(1)}l2.8 2.5 2.8-2.5v3.500l-2.800 3-2.800-3z`;
const DAY = [[], ['...', '.W.', '...'], ['.W.', 'W.W', '.W.'], ['W.W', '.R.', 'W.W'], ['WWW', 'WRW', 'WWW']];
const EDGE = ['R.R.R.', '..W...', '.WWW..', 'WW.WW.', '.WWW..', '..W...'];
export default {
  id: 'knitting', name: 'Selbu knitting', place: 'Norway', made: 'hand-knitted', unit: '9 stitches', zero: 'plain ground stitches',
  ink: W, plate: G,
  about: 'Two-colour stranded knitting in the spirit of the mittens of Selbu. The whole picture sits on one stitch grid, and a day is nine stitches.',
  defs: (p) => `<pattern id="${p}st" width="${+st.toFixed(4)}" height="${+st.toFixed(4)}" patternUnits="userSpaceOnUse">${rect(0, 0, 6, 6, '#1b2743')}<path d="M0 0l2.830 2.500 2.830-2.500v3.500l-2.830 2.600-2.830-2.600z" fill="${G}"/><path d="M0 0l2.830 2.500 2.830-2.500" fill="none" stroke="#33446d" stroke-width=".7"/></pattern>`,
  ground: (x, y, w, h, p) => rect(x, y, w, h, `url(#${p}st)`),
  days(g) { const c = {}; each(g, (d, x, y) => { bitmapPaths(DAY[d.v], x, y, st, v, c); }); return path(c.W, W) + path(c.R, R); },
  band(x0, w) { const c = {}; for (let x = Math.ceil(x0 / (2 * S)) * 2 * S - 2 * S; x < x0 + w; x += 2 * S) bitmapPaths(EDGE, x, 0, st, v, c); return path(c.W, W) + path(c.R, R); },
  tool: () => tools.knitting(W),
};
