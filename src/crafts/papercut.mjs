import { S, each, rect, path, use, times, circle, n, tools } from '../lib.mjs';
const R = '#c8242d', P = '#faf1de', B = '#5b3626';
const pet = (k, r, w, len) => times(k, (i) => `<ellipse cx="8.500" cy="${n(8.5 - r)}" rx="${w}" ry="${len}" transform="rotate(${(360 / k) * i} 8.500 8.500)"/>`);
export default {
  id: 'papercut', name: 'Window-flower papercuts', place: 'China', made: 'cut from red paper', unit: '1 window pane', zero: 'an empty pane',
  ink: '#8d1720', plate: P,
  about: 'Chuanghua, the red papercuts pasted on lattice windows for the Lunar New Year. Days without work are panes with nothing pasted yet.',
  defs: (p) => `<g id="${p}1" fill="${R}"><path d="M8.500 4.800L12.200 8.500 8.500 12.200 4.800 8.500Z"/>${circle(8.5, 8.5, 1.2, P)}</g><g id="${p}2" fill="${R}">${pet(4, 3.6, 2.5, 3)}${circle(8.5, 8.5, 1.4, P)}</g><g id="${p}3" fill="${R}">${pet(6, 4, 2, 3)}${pet(6, 3.9, 0.55, 1.5).replace(/\/>/g, ` fill="${P}"/>`)}${circle(8.5, 8.5, 1, P)}</g><g id="${p}4" fill="${R}">${circle(8.5, 8.5, 6.9, R)}${times(8, (i) => `<path transform="rotate(${i * 45} 8.500 8.500)" d="M8.500 2.600C9.900 4 9.700 5.600 8.500 6.400C7.300 5.600 7.100 4 8.500 2.600Z" fill="${P}"/>`)}${circle(8.5, 8.5, 1.3, P)}</g>`,
  ground: (x, y, w, h) => rect(x, y, w, h, P),
  days: (g, p) => each(g, (d, x, y) => rect(x - 0.3, y - 0.3, S + 0.6, S + 0.6, B)) + each(g, (d, x, y) => rect(x + 0.9, y + 0.9, S - 1.8, S - 1.8, (x + y) % 2 ? P : '#f6ead3') + (d.v ? use(p + d.v, x, y) : '')),
  band(x0, w) {
    let o = rect(x0, 1, w, 32, R), cut = '', dot = ''; const s = Math.floor(x0 / 34) * 34;
    for (let x = s; x < x0 + w; x += 34) { cut += `M${x + 17} 8C${x + 23} 8 ${x + 26} 13 ${x + 26} 17S${x + 23} 26 ${x + 17} 26S${x + 8} 21 ${x + 8} 17S${x + 11} 8 ${x + 17} 8Z`; dot += path(`M${x} 9l4 8-4 8-4-8z`, P) + times(5, (i) => `<ellipse cx="${x + 17}" cy="12.800" rx="2.500" ry="3.800" transform="rotate(${i * 72} ${x + 17} 17)" fill="${R}"/>`) + circle(x + 17, 17, 1.6, P); }
    let teeth = ''; for (let x = Math.floor(x0 / 6.8) * 6.8; x < x0 + w; x += 6.8) teeth += `M${n(x)} 1l3.400 3.600 3.400-3.600zM${n(x)} 33l3.400-3.600 3.400 3.600z`;
    return o + path(cut, P) + dot + path(teeth, P);
  },
  tool: () => tools.scissors(),
};
