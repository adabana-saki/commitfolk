import { S, each, rect, path, use, times, tools } from '../lib.mjs';
const M = '#f2e9d6', N = '#2b3f66', R = '#ab2f33', G = '#d99a2b', E = '#4c7253';
export default {
  id: 'quilt', name: 'Patchwork quilt', place: 'United States', made: 'pieced and quilted', unit: '1 quilt block', zero: 'a plain muslin block',
  ink: N, plate: M,
  about: 'Block quilts pieced from calico scraps. The blocks are old public patterns: nine-patch, pinwheel, Ohio star and eight-pointed star.',
  defs: (p) => `<g id="${p}1">${times(5, (i) => rect(1.5 + [0, 9.4, 4.7, 0, 9.4][i], 1.5 + [0, 0, 4.7, 9.4, 9.4][i], 4.7, 4.7, i === 2 ? G : N))}</g>`
    + `<g id="${p}2">${path('M8.500 8.500V1.500H1.500ZM8.500 8.500H15.500V1.500ZM8.500 8.500V15.500H15.500ZM8.500 8.500H1.500V15.500Z', E)}</g>`
    + `<g id="${p}3">${rect(1.5, 1.5, 14, 14, '#e6d3b0')}${path('M6.200 6.200L8.500 1.500L10.800 6.200ZM10.800 6.200L15.500 8.500L10.800 10.800ZM10.800 10.800L8.500 15.500L6.200 10.800ZM6.200 10.800L1.500 8.500L6.200 6.200Z', N)}${rect(6.2, 6.2, 4.6, 4.6, R)}</g>`
    + `<g id="${p}4">${rect(1, 1, 15, 15, N)}${times(8, (i) => `<path transform="rotate(${i * 45} 8.500 8.500)" d="M8.500 8.500L6.200 4.600 8.500 .900 10.800 4.600Z" fill="${i % 2 ? G : R}"/>`)}</g>`,
  ground: (x, y, w, h) => rect(x, y, w, h, M),
  days(g, p) { let q = '', s = ''; const b = each(g, (d, x, y) => { s += `M${x} ${y}h${S}v${S}`; if (d.v) return use(p + d.v, x, y); q += `M${x + 3} ${y + 3}l11 11m0-11l-11 11`; }); return rect(g.from * S, 0, (g.to - g.from) * S, 7 * S, '#f6efdf') + b + path(q, 'none', '#cdbb98', 0.8, 'stroke-dasharray="1.800 1.500"') + path(s, 'none', '#d9caac', 0.8); },
  band(x0, w) { let a = rect(x0, 0, w, 34, N), f = [R, G, E, M]; for (let i = Math.floor(x0 / 17); i * 17 < x0 + w; i++) a += path(`M${i * 17} 3L${i * 17 + 17} 17L${i * 17} 31Z`, f[((i % 4) + 4) % 4]); return a + path(`M${x0} 1.500H${x0 + w}M${x0} 32.500H${x0 + w}`, 'none', M, 0.9, 'stroke-dasharray="3 2"'); },
  tool: () => tools.needle(R),
};
