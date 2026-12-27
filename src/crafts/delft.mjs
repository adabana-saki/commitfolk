import { S, each, rect, path, circle, use, times, rng, tools } from '../lib.mjs';
const B = '#1f4e9e', L = '#7ea3d6';
const corner = 'M0 3.400Q3.400 3.400 3.400 0M17 3.400Q13.600 3.400 13.600 0M0 13.600Q3.400 13.600 3.400 17M17 13.600Q13.600 13.600 13.600 17';
export default {
  id: 'delft', name: 'Delft tiles', place: 'Netherlands', made: 'hand-painted', unit: '1 tile', zero: 'a plain white tile',
  ink: '#173a78', plate: '#f4f5f0',
  about: 'Tin-glazed blue-and-white wall tiles. Busier days get a bigger picture: a flower, a tulip, a ship, a windmill.',
  defs: (p) => {
    const t = (i, inner) => `<g id="${p}${i}">${path(corner, 'none', B, 0.9)}${inner}</g>`;
    return t(1, circle(8.5, 8.5, 1.3, B) + times(4, (i) => circle(8.5 + [2.6, 0, -2.6, 0][i], 8.5 + [0, 2.6, 0, -2.6][i], 1.1, L)))
      + t(2, path('M8.500 9V14M8.500 13Q5 12.500 5 9.500Q8 10 8.500 13ZM8.500 13Q12 12.500 12 9.500Q9 10 8.500 13Z', L, B, 0.8) + path('M5.800 3L7.300 4.800 8.500 2.600 9.700 4.800 11.200 3Q12 8.500 8.500 9.200Q5 8.500 5.800 3Z', B))
      + t(3, path('M3.500 10.800H13.500L12 13.600H5Z', B) + path('M8.200 3V10H4.600Q7.400 7.500 8.200 3ZM9.200 4Q12.600 6.800 12.800 10H9.200Z', L, B, 0.7) + path('M3 15q1.400-1 2.800 0t2.800 0 2.800 0 2.800 0', 'none', B, 0.7))
      + t(4, path('M7 8H10L11.200 14.600H5.800Z', B) + path('M8.500 7L4 2.500M8.500 7L13 2.500M8.500 7L4 11.500M8.500 7L13 11.500', 'none', B, 1) + path('M4 2.500L2.800 4.200 6 7.200 7 6ZM13 2.500L14.300 4.200 11 7.200 10 6Z', L) + circle(8.5, 7, 1.2, '#f7f8f4'));
  },
  ground: (x, y, w, h) => rect(x, y, w, h, '#f4f5f0'),
  days(g, p) {
    const r = rng('delft'); let grout = rect(g.from * S, 0, (g.to - g.from) * S, 7 * S, '#c4c3b8');
    return grout + each(g, (d, x, y) => rect(x + 0.4, y + 0.4, S - 0.8, S - 0.8, ['#f8f9f5', '#f3f5f1', '#fbfaf4', '#eff3f3'][Math.floor(r(0, 4))]) + (d.v ? use(p + d.v, x, y) : ''));
  },
  band(x0, w) {
    let o = rect(x0, 0, w, 34, '#c4c3b8');
    for (let x = Math.floor(x0 / 34) * 34; x < x0 + w; x += 34) o += rect(x + 0.4, 0.4, 33.2, 33.2, '#f8f9f5') + path(`M${x} 6H${x + 34}M${x} 28H${x + 34}`, 'none', B, 1.6) + path(`M${x} 17C${x + 5} 7 ${x + 14} 9 ${x + 14} 16S${x + 6} 22 ${x + 7} 16M${x + 34} 17C${x + 29} 27 ${x + 20} 25 ${x + 20} 18S${x + 28} 12 ${x + 27} 18M${x + 14} 16L${x + 20} 18`, 'none', B, 2, 'stroke-linecap="round"') + circle(x + 17, 10.5, 1.5, L) + circle(x + 17, 23.5, 1.5, L);
    return o;
  },
  tool: () => tools.brush(B),
};
