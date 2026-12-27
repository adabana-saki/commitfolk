import { S, each, rect, times, tools } from '../lib.mjs';
const WARP = ['#1f4a3c', '#22365f', '#1f4a3c', '#5b1f2b', '#22365f', '#2c5a35'], WEFT = ['#1a3f34', '#2f5f8f', '#c23a34', '#e7b93c', '#f3ead2'];
export default {
  id: 'tartan', name: 'Tartan weaving', place: 'Scotland', made: 'woven in twill', unit: '1 crossing', zero: 'only the ground colour crosses',
  ink: '#f3ead2', plate: '#17382f',
  about: 'Warp and weft crossing in a 2/2 twill. The warp changes with the month and the weft with the day, so the sett is yours and belongs to no clan.',
  defs: (p) => WEFT.map((f, i) => `<pattern id="${p}w${i}" width="4.250" height="4.250" patternUnits="userSpaceOnUse"><path d="M-1 1L1-1M0 4.250L4.250 0M3.250 5.250L5.250 3.250" stroke="${f}" stroke-width="1.700"/></pattern>`).join(''),
  ground: (x, y, w, h, p) => rect(x, y, w, h, '#17382f') + rect(x, y, w, h, `url(#${p}w0)`),
  days(g, p) {
    return times(g.to - g.from, (i) => { const c = g.from + i, m = g.month(c); return rect(c * S, 0, S, 7 * S, WARP[m % 6]) + rect(c * S + 7, 0, 3, 7 * S, g.weekLevel(c) ? WEFT[g.weekLevel(c)] : '#17382f', 'opacity=".55"'); })
      + each(g, (d, x, y) => rect(x, y, S, S, `url(#${p}w${d.v})`) + (d.v === 4 ? rect(x, y + 6.5, S, 4, WEFT[4], 'opacity=".5"') : ''));
  },
  band(x0, w, p) {
    let o = [[0, 34, '#22365f'], [6, 3, '#c23a34'], [13, 8, '#1f4a3c'], [16, 2, '#e7b93c'], [25, 3, '#c23a34']].map(([y, h, f]) => rect(x0, y, w, h, f)).join('');
    for (let x = Math.floor(x0 / 68) * 68; x < x0 + w; x += 68) o += rect(x, 0, 26, 34, '#1f4a3c', 'opacity=".7"') + rect(x + 11, 0, 4, 34, '#c23a34', 'opacity=".7"') + rect(x + 45, 0, 2, 34, '#f3ead2', 'opacity=".75"');
    return o + rect(x0, 0, w, 34, `url(#${p}w0)`, 'opacity=".45"');
  },
  tool: () => tools.shuttle('#c23a34'),
};
