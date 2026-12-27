import { S, each, rect, path, use, circle, times, n, tools } from '../lib.mjs';
const SKY = '#d6eef2', P = ['#e5337f', '#f28a1d', '#16a2a0', '#7a3fb0', '#f2b81b', '#2f9e55'];
export default {
  id: 'papel-picado', name: 'Papel picado', place: 'Mexico', made: 'cut in tissue paper', unit: '1 cut', zero: 'uncut tissue paper',
  ink: '#7a1450', plate: SKY,
  about: 'Tissue-paper banners cut with chisels in stacks and strung across the street. Each month is one banner, and each day you worked is a hole the light comes through.',
  defs: (p) => {
    const pet = (k, r, w) => times(k, (i) => `<ellipse cx="8.500" cy="${n(8.5 - r)}" rx="${w}" ry="${n(r * 0.62)}" transform="rotate(${(360 / k) * i} 8.500 8.500)"/>`);
    return `<g id="${p}1">${circle(8.5, 8.5, 2.1, SKY)}</g><g id="${p}2" fill="${SKY}"><path d="M8.500 3.600L13.400 8.500 8.500 13.400 3.600 8.500Z"/></g><g id="${p}3" fill="${SKY}">${pet(4, 4, 1.9)}</g><g id="${p}4" fill="${SKY}">${pet(8, 4.8, 1.35)}<circle cx="8.500" cy="8.500" r="1.200"/></g>`;
  },
  ground: (x, y, w, h) => rect(x, y, w, h, SKY),
  days(g, p) {
    let o = '', c = g.from;
    while (c < g.to) { let e = c + 1; while (e < g.to && g.month(e) === g.month(c)) e++; const x = c * S + 1, w = (e - c) * S - 2; let d = `M${x} -5H${n(x + w)}V${7 * S}`; const k = Math.max(1, Math.round(w / 8.5)); for (let i = 0; i < k; i++) d += `q${n(-w / k / 2)} 9 ${n(-w / k)} 0`; o += path(d + 'Z', P[g.month(c) % 6]) + rect(x, -5, w, 3, '#fff', 'opacity=".35"'); c = e; }
    return o + each(g, (d, x, y) => (d.v ? use(p + d.v, x, y) : '')) + path(`M${g.from * S} -5H${g.to * S}`, 'none', '#6b4a35', 1.4);
  },
  band(x0, w) {
    let o = ''; for (let i = Math.floor(x0 / 34); i * 34 < x0 + w; i++) { const x = i * 34; o += path(`M${x + 2} 4H${x + 32}L${x + 17} 32Z`, P[((i % 6) + 6) % 6]) + `<g fill="${SKY}">${circle(x + 17, 12, 3.4, SKY)}${circle(x + 9.500, 9, 1.700, SKY)}${circle(x + 24.500, 9, 1.700, SKY)}<path d="M${x + 17} 18l2.400 3.600-2.400 4-2.400-4z"/></g>`; }
    return o + path(`M${x0} 4H${x0 + w}`, 'none', '#6b4a35', 1.4);
  },
  tool: () => tools.chisel(),
};
