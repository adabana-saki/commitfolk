import { S, each, rect, path, use, times, circle, tools } from '../lib.mjs';
const I = '#c9ecdd', K = '#f4a9b8';
const petal = (r) => times(4, (i) => `<path transform="rotate(${i * 90} 8.500 8.500)" d="M8.500 8.500C5.500 5.500 6 ${8.5 - r} 8.500 ${8.5 - r}S11.500 5.500 8.500 8.500Z"/>`);
export default {
  id: 'ironwork', name: 'Iron window grilles', place: 'Taiwan', made: 'bent from iron', unit: '1 window square', zero: 'bare bars',
  ink: '#e7fbf2', plate: '#1d3f3d',
  about: 'The painted flower grilles of old Taiwanese houses, bent and welded by neighbourhood smiths. Quiet days keep only the bars.',
  defs: (p) => {
    const k = `fill="none" stroke="${I}" stroke-width="1.500"`;
    return `<g id="${p}1">${circle(8.5, 8.5, 3.1, 'none', `stroke="${I}" stroke-width="1.500"`)}</g><g id="${p}2"><path ${k} d="M8.500 2.500L14.500 8.500 8.500 14.500 2.500 8.500Z"/>${circle(8.5, 8.5, 1.5, I)}</g><g id="${p}3"><g ${k}>${petal(6.6)}</g></g><g id="${p}4"><g fill="${K}" stroke="${I}" stroke-width="1.100">${petal(7)}<g transform="rotate(45 8.500 8.500)">${petal(5.6)}</g></g>${circle(8.5, 8.5, 1.7, '#ffe08a')}</g>`;
  },
  ground: (x, y, w, h) => rect(x, y, w, h, '#1d3f3d'),
  days(g, p) {
    let bars = ''; for (let c = g.from; c <= g.to; c++) bars += `M${c * S} 0V${7 * S}`; for (let r = 0; r <= 7; r++) bars += `M${g.from * S} ${r * S}H${g.to * S}`;
    const lit = rect(g.from * S, 0, (g.to - g.from) * S, 7 * S, '#2b5753');
    return lit + path(bars, 'none', '#12302e', 2, 'transform="translate(1.200 1.400)"') + path(bars, 'none', I, 1.3) + each(g, (d, x, y) => (d.v ? use(p + d.v, x, y) : ''));
  },
  band(x0, w) {
    let a = ''; const s = Math.floor(x0 / 34) * 34;
    for (let x = s; x < x0 + w; x += 34) a += `M${x} 17C${x} 4 ${x + 15} 3 ${x + 15} 12S${x + 5} 20 ${x + 7} 12M${x + 34} 17C${x + 34} 30 ${x + 19} 31 ${x + 19} 22S${x + 29} 14 ${x + 27} 22M${x + 15} 12Q${x + 16} 17 ${x + 19} 22`;
    return path(a + `M${x0} 2H${x0 + w}M${x0} 32H${x0 + w}`, 'none', '#12302e', 2.4, 'transform="translate(1.200 1.400)"') + path(a + `M${x0} 2H${x0 + w}M${x0} 32H${x0 + w}`, 'none', I, 2, 'stroke-linecap="round"');
  },
  tool: () => tools.brush(I),
};
