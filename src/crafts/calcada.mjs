import { S, each, rect, path, n, rng, tools } from '../lib.mjs';
const K = '#2d2d31', W = '#ece7db', U = '#bdb5a4', st = S / 3, COUNT = [0, 3, 5, 7, 9];
const stone = (x, y, q) => { const j = () => q(0.2, 1); return `M${n(x + j())} ${n(y + j())}L${n(x + st - j())} ${n(y + j())}L${n(x + st - j())} ${n(y + st - j())}L${n(x + j())} ${n(y + st - j())}Z`; };
export default {
  id: 'calcada', name: 'Portuguese pavement', place: 'Portugal and Brazil', made: 'laid stone by stone', unit: '9 stones', zero: 'white limestone only',
  ink: '#2d2d31', plate: W,
  about: 'Calçada, the black-and-white stone pavements that run from Lisbon to Rio and Manaus. Each day is nine stones, and the busier it was, the more of them are black.',
  defs: (p) => { const q = rng('stones'); let d = ''; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) d += stone(i * st, j * st, q); return `<pattern id="${p}s" width="34" height="34" patternUnits="userSpaceOnUse">${rect(0, 0, 34, 34, U)}${path(d, W)}</pattern><pattern id="${p}k" width="34" height="34" patternUnits="userSpaceOnUse">${rect(0, 0, 34, 34, '#77726a')}${path(d, K)}</pattern>`; },
  ground: (x, y, w, h, p) => rect(x, y, w, h, `url(#${p}s)`),
  days(g) {
    let d = ''; each(g, (day, x, y) => { const q = rng(day.date + 'c'), o = [4, 0, 8, 2, 6, 1, 7, 3, 5], cells = day.v === 4 ? o : [4, ...o.slice(1).sort(() => 0)]; for (let i = 0; i < COUNT[day.v]; i++) { const k = cells[i]; d += stone(x + (k % 3) * st, y + Math.floor(k / 3) * st, q); } });
    return path(d, K);
  },
  band(x0, w, p) { const s = Math.floor(x0 / 68) * 68; let d = `M${s} 34`, u = ''; for (let x = s; x < x0 + w; x += 68) d += `L${x} 17C${x + 17} -6 ${x + 34} -2 ${x + 34} 14S${x + 51} 36 ${x + 68} 17`; d += `V34Z`; return path(d, `url(#${p}k)`); },
  tool: () => tools.hammer(),
};
