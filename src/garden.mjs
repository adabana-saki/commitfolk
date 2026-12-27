// Hanafuda: a year of contributions grown as a field of flowers. Each month has the plant it has on the cards.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const GLYPHS = JSON.parse(readFileSync(join(HERE, 'glyphs-ja.json'), 'utf8'));

const W = 1000, HGT = 400, GROUND = 338, LEFT = 46, RIGHT = 46;

/* ---------- small helpers ---------- */
const n = (v) => { const r = Math.round(v * 10) / 10; return Object.is(r, -0) ? 0 : r; };
const rad = (d) => (d * Math.PI) / 180;
function rngFrom(str) {
  let h = 2166136261;
  for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => {
    h |= 0; h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const between = (r, a, b) => a + r() * (b - a);

export function kanjiNumber(v) {
  if (v === 0) return '〇';
  const d = '〇一二三四五六七八九';
  const four = (x) => {
    let s = '';
    [[1000, '千'], [100, '百'], [10, '十']].forEach(([u, k]) => {
      const q = Math.floor(x / u) % 10;
      if (q) s += (q > 1 ? d[q] : '') + k;
    });
    return s + (x % 10 ? d[x % 10] : '');
  };
  const man = Math.floor(v / 10000);
  return (man ? four(man) + '万' : '') + four(v % 10000);
}

/* ---------- lettering (outlined, so no font is needed on the viewer's side) ---------- */
function text(str, x, y, size, fill, { vertical = false, anchor = 'start', gap = 0 } = {}) {
  const chars = [...str].filter((c) => GLYPHS[c]);
  const adv = vertical ? chars.map(() => size + gap) : chars.map((c) => GLYPHS[c].w * size + gap);
  const total = adv.reduce((a, b) => a + b, 0) - gap;
  let p = anchor === 'middle' ? -total / 2 : anchor === 'end' ? -total : 0;
  let out = '';
  chars.forEach((c, i) => {
    const gx = vertical ? x - size / 2 : x + p;
    const gy = vertical ? y + p + size * 0.88 : y;
    out += `<path transform="translate(${n(gx)} ${n(gy)}) scale(${+(size / 1000).toFixed(4)})" d="${GLYPHS[c].d}"/>`;
    p += adv[i];
  });
  return `<g fill="${fill}">${out}</g>`;
}

/* ---------- colours ---------- */
const THEMES = {
  dark: {
    sky: ['#0b1026', '#1a2147', '#39335f'], far: '#1d2145', near: '#0a0d1c', orb: '#f3ead0', glow: '#f3ead0', glowO: 0.16,
    stem: '#4d6a58', bark: '#5b4a52', leaf: '#3f7d62', leaf2: '#5c9c74', grass: '#3a4a5c', plume: '#d9d3c1',
    ink: '#e9e4d6', soft: '#8d8fb0', rain: '#7f8dc4', seal: '#d8432e', sealInk: '#fff3e2',
    white: '#fbf3ea', red: '#e2412f', pink: '#f7b9c6', rose: '#f0708f', purple: '#9d7fe0', violet: '#c7aef2', deep: '#6b55c4', yellow: '#f6c445', orange: '#f0813a', wine: '#b3243f',
  },
  light: {
    sky: ['#cfe0e6', '#e3ebe6', '#f6ecd9'], far: '#b9cdc8', near: '#33463f', orb: '#dd3f2b', glow: '#dd3f2b', glowO: 0.1,
    stem: '#4a6b50', bark: '#5a4640', leaf: '#3d7a56', leaf2: '#5e9a68', grass: '#7f9a86', plume: '#a58a5a',
    ink: '#26302f', soft: '#c3d2c9', rain: '#7c97ad', seal: '#c9371f', sealInk: '#fff6e8',
    white: '#fffaf3', red: '#cf2f22', pink: '#f08fa6', rose: '#d94a72', purple: '#7a58c9', violet: '#a98ae4', deep: '#5140a8', yellow: '#eaa91c', orange: '#dc6420', wine: '#9c1a36',
  },
};

/* ---------- blossoms, drawn once and reused (about 10 units in radius) ---------- */
const ring = (count, f, off = 0) => Array.from({ length: count }, (_, i) => f((360 / count) * i + off, i)).join('');
const polar = (a, r) => [n(Math.cos(rad(a)) * r), n(Math.sin(rad(a)) * r)];
const dot = (x, y, r, f, o) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`;

function maplePath() {
  const lobes = [[-90, 11], [-42, 10], [-138, 10], [4, 7.6], [176, 7.6], [48, 4.2], [132, 4.2]].sort((a, b) => a[0] - b[0]);
  let d = '';
  lobes.forEach(([a, r], i) => {
    const next = lobes[(i + 1) % lobes.length][0] + (i === lobes.length - 1 ? 360 : 0);
    const [x, y] = polar(a, r), [ax, ay] = polar(a - 11, r * 0.62), [bx, by] = polar(a + 11, r * 0.62), [vx, vy] = polar((a + next) / 2, 3.1);
    d += `${i ? 'L' : 'M'}${ax} ${ay}L${x} ${y}L${bx} ${by}L${vx} ${vy}`;
  });
  return d + 'Z';
}

export { THEMES };
export function symbols(c) {
  const sakura = 'M0 0C-5-2.6-5.6-8.4-2.2-11L0-9L2.2-11C5.6-8.4 5-2.6 0 0Z';
  const s = {
    matsu: `<path d="M-12 0A12 12 0 0 1 12 0Q0 3.6-12 0Z" fill="${c.leaf}"/><path d="${ring(9, (_, i) => { const [x, y] = polar(-172 + i * 20.5, 11); return `M0 0L${x} ${y}`; })}" stroke="${c.leaf2}" stroke-width=".9"/><circle r="1.8" cy="-.4" fill="${c.yellow}"/>`,
    ume: ring(5, (a) => { const [x, y] = polar(a - 90, 5); return dot(x, y, 4.5, c.red); }) + `<path d="${ring(10, (a) => { const [x, y] = polar(a, 4.6); return `M0 0L${x} ${y}`; })}" stroke="${c.yellow}" stroke-width=".7"/>` + dot(0, 0, 1.7, c.yellow),
    sakura: ring(5, (a) => `<path transform="rotate(${a})" d="${sakura}" fill="${c.pink}"/>`) + ring(5, (a) => { const [x, y] = polar(a - 54, 3.6); return dot(x, y, 0.8, c.rose); }) + dot(0, 0, 1.7, c.rose),
    ayame: `<path d="M0 0C-3-4-3.4-10 0-14C3.4-10 3-4 0 0Z" fill="${c.violet}"/><path d="M0 0C-7-6-13-3-12 5C-8 5-3 4 0 0ZM0 0C7-6 13-3 12 5C8 5 3 4 0 0Z" fill="${c.purple}"/><path d="M0-1C-5 2-5 9 0 12C5 9 5 2 0-1Z" fill="${c.deep}"/><path d="M0 0L0 6M0 0L-6 1M0 0L6 1" stroke="${c.yellow}" stroke-width="1.5" stroke-linecap="round"/>`,
    botan: ring(8, (a) => { const [x, y] = polar(a, 7.4); return dot(x, y, 5, c.wine); }) + ring(7, (a) => { const [x, y] = polar(a + 20, 4.8); return dot(x, y, 4.1, c.red); }) + ring(5, (a) => { const [x, y] = polar(a, 2.5); return dot(x, y, 2.9, c.rose); }) + ring(5, (a) => { const [x, y] = polar(a + 36, 1.4); return dot(x, y, 0.9, c.yellow); }),
    hagi: `<path d="M0 0C-4-1-5-5-2-7C0-6 1-3 0 0Z" fill="${c.rose}"/><path d="M0 0C4-1 5-5 2-7C0-6-1-3 0 0Z" fill="${c.pink}"/>`,
    kiku: ring(17, (a) => `<ellipse transform="rotate(${n(a)})" cx="0" cy="-7.2" rx="1.75" ry="4.6" fill="${c.yellow}"/>`) + ring(11, (a) => `<ellipse transform="rotate(${n(a)})" cx="0" cy="-4" rx="1.5" ry="3" fill="${c.white}"/>`) + dot(0, 0, 2.4, c.orange),
    momiji: `<path d="${maplePath()}" fill="${c.orange}"/><path d="M0-7L0 6.5M0 0L5-4.6M0 0L-5-4.6" stroke="${c.red}" stroke-width=".8" fill="none" stroke-linecap="round"/>`,
    momiji2: `<path d="${maplePath()}" fill="${c.red}"/><path d="M0-7L0 6.5M0 0L5-4.6M0 0L-5-4.6" stroke="${c.yellow}" stroke-width=".7" fill="none" stroke-linecap="round"/>`,
    kiri: `<path d="M0 3L0-22" stroke="${c.stem}" stroke-width="1.3"/>` + [[0, 5.2], [-6, 4.4], [-11.4, 3.5], [-16, 2.6]].map(([y, r], i) => bell(-r * 0.95, y, r, i % 2 ? c.violet : c.purple, c.white, -24) + bell(r * 0.95, y - 1.5, r, i % 2 ? c.purple : c.violet, c.white, 24)).join('') + dot(0, -21.5, 1.8, c.violet),
    kiriha: `<path d="M0 0C-9-3-15 2-14 9C-10 8-8 9-7 13C-3 12-1 14 0 18C1 14 3 12 7 13C8 9 10 8 14 9C15 2 9-3 0 0Z" fill="${c.leaf}"/><path d="M0 1L0 14M0 3L-9 7M0 3L9 7" stroke="${c.leaf2}" stroke-width=".9" fill="none"/>`,
    ha: `<path d="M0 0C3-4 9-5 14-2C9 2 4 3 0 0Z" fill="${c.leaf}"/>`,
  };
  return Object.entries(s).map(([k, v]) => `<g id="${k}">${v}</g>`).join('');
}
function bell(x, y, r, f, lip, tilt) {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${tilt})"><path d="M${n(-r * 0.42)} ${n(-r)}Q0 ${n(-r * 1.4)} ${n(r * 0.42)} ${n(-r)}L${n(r * 0.8)} ${n(r * 0.7)}Q0 ${n(r * 1.15)} ${n(-r * 0.8)} ${n(r * 0.7)}Z" fill="${f}"/><ellipse cy="${n(r * 0.72)}" rx="${n(r * 0.5)}" ry="${n(r * 0.17)}" fill="${lip}" opacity=".75"/></g>`;
}

/* ---------- plants: origin at the root, y grows upward as negative ---------- */
const use = (id, x, y, s = 1, r = 0, delay = null) => {
  const t = `translate(${n(x)} ${n(y)})${r ? ` rotate(${n(r)})` : ''} scale(${+s.toFixed(2)})`;
  return delay == null ? `<use href="#${id}" transform="${t}"/>` : `<g transform="${t}"><use href="#${id}" class="b" style="animation-delay:${delay.toFixed(2)}s"/></g>`;
};
const size = (count) => Math.min(1.75, 0.62 + 0.42 * Math.log10(count + 1));
const extra = (count) => Math.min(5, Math.floor(Math.log2(count + 1) / 1.35));

// A trunk with one limb per active day; the biggest days sit nearest the top.
function limbs(days, H, r, { spread = 26, low = 0.42, lift = 12, lean = 8 }) {
  const top = between(r, -lean, lean), bend = between(r, -lean, lean) * 1.4;
  const at = (t) => [bend * 4 * t * (1 - t) + top * t, -H * t];
  const order = [...days].sort((a, b) => a.count - b.count);
  let side = r() < 0.5 ? -1 : 1;
  const nodes = order.map((day, i) => {
    const last = i === order.length - 1;
    const t = last ? 1 : low + ((1 - low) * (i + 0.4)) / order.length;
    const [x0, y0] = at(t);
    side = -side;
    const reach = last ? 0 : side * between(r, 0.55, 1) * spread * (1.15 - t * 0.5);
    return { day, x0, y0, x: x0 + reach, y: last ? y0 : y0 - between(r, 0.4, 1) * lift, side };
  });
  const [mx, my] = [bend * 2, -H / 2];
  return { trunk: `M0 0Q${n(mx)} ${n(my)} ${n(top)} ${n(-H)}`, nodes, at };
}
const twig = (q) => (q.x === q.x0 ? '' : `M${n(q.x0)} ${n(q.y0 + 6)}Q${n((q.x0 + q.x) / 2)} ${n(q.y0 + 3)} ${n(q.x)} ${n(q.y)}`);

function tree(days, H, r, c, delay, ids, opt = {}) {
  const L = limbs(days, H, r, opt);
  let back = `<path d="${L.trunk}" stroke="${opt.stem ?? c.bark}" stroke-width="${opt.w ?? 3.4}"/><path d="${L.nodes.map(twig).join('')}" stroke="${opt.stem ?? c.bark}" stroke-width="${(opt.w ?? 3.4) * 0.55}"/>`;
  let front = '';
  L.nodes.forEach((q, i) => {
    const s = size(q.day.count) * (opt.k ?? 0.85), d = delay + 0.5 + i * 0.09;
    for (let e = 0; e < extra(q.day.count); e++) {
      const a = between(r, 0, 360), R = between(r, 9, 17) * s;
      front += use(ids[e % ids.length], q.x + Math.cos(rad(a)) * R, q.y + Math.sin(rad(a)) * R * 0.8, s * between(r, 0.42, 0.68), opt.flat ? 0 : between(r, 0, 70), d + 0.1);
    }
    front += use(ids[0], q.x, q.y, s, opt.flat ? 0 : between(r, 0, 70), d);
  });
  return back + front;
}

const PLANTS = {
  1: (d, H, r, c, t) => tree(d, H, r, c, t, ['matsu'], { flat: true, w: 4.2, spread: 28, k: 1.05, lean: 12 }),
  2: (d, H, r, c, t) => tree(d, H, r, c, t, ['ume'], { w: 3.6, spread: 26, lean: 13, k: 0.82 }),
  3: (d, H, r, c, t) => tree(d, H, r, c, t, ['sakura'], { w: 3.6, spread: 28, lean: 9, k: 0.85 }),
  4: (d, H, r, c, t) => { // wisteria: an arch with one hanging cluster per day
    const dir = r() < 0.5 ? -1 : 1, span = 34 + d.length * 5;
    let out = `<path d="M0 0C${-10 * dir} ${n(-H * 0.6)} ${4 * dir} ${n(-H)} ${n(span * dir)} ${n(-H * 0.96)}" stroke="${c.bark}" stroke-width="3.2"/>`;
    d.forEach((day, i) => {
      const u = d.length === 1 ? 0.75 : 0.35 + (0.65 * i) / (d.length - 1);
      const x = span * dir * u, y = -H * (0.985 - 0.02 * u), rows = 5 + Math.round(4.2 * Math.log10(day.count + 1));
      let cl = `<path d="M0 0L0 ${rows * 5}" stroke="${c.stem}" stroke-width=".9"/>` + use('ha', 0, 0, 0.8, 20) + use('ha', 0, 0, 0.8, 160);
      for (let k = 0; k < rows; k++) {
        const w = 6.4 * (1 - k / rows) + 1, col = k < rows * 0.35 ? c.violet : k < rows * 0.75 ? c.purple : c.deep;
        cl += dot(-w * 0.72, 4 + k * 5, 1.6 + w * 0.32, col) + dot(w * 0.72, 5.5 + k * 5, 1.6 + w * 0.32, col);
        if (w > 4.5) cl += dot(0, 6.5 + k * 5, 1.9, c.white, 0.55);
      }
      out += `<g transform="translate(${n(x)} ${n(y)})"><g class="b" style="animation-delay:${(t + 0.5 + i * 0.1).toFixed(2)}s">${cl}</g></g>`;
    });
    return out;
  },
  5: (d, H, r, c, t) => { // iris: sword leaves and a stalk per day
    let out = '';
    for (let i = 0; i < 5 + d.length; i++) { const x = between(r, -12, 12), h = H * between(r, 0.45, 0.85), l = x * between(r, 0.6, 1.5); out += `<path d="M${n(x * 0.4 - 1.8)} 0Q${n(x * 0.5)} ${n(-h * 0.6)} ${n(x + l)} ${n(-h)}Q${n(x * 0.5 + 4)} ${n(-h * 0.5)} ${n(x * 0.4 + 1.8)} 0Z" fill="${i % 2 ? c.leaf : c.leaf2}"/>`; }
    const o = [...d].sort((a, b) => b.count - a.count);
    o.forEach((day, i) => { const x = i ? (i % 2 ? 1 : -1) * (7 + i * 4.2) : 0, y = -H * (1 - i * 0.085); out += `<path d="M${n(x * 0.2)} 0Q${n(x * 0.4)} ${n(y * 0.6)} ${n(x)} ${n(y)}" stroke="${c.stem}" stroke-width="1.9"/>` + use('ayame', x, y, size(day.count) * 0.8, x * 0.5, t + 0.5 + i * 0.08); });
    return out;
  },
  6: (d, H, r, c, t) => { // peony: heavy heads over dark leaves
    const o = [...d].sort((a, b) => b.count - a.count); let st = '', fl = '';
    o.forEach((day, i) => {
      const side = i % 2 ? 1 : -1, x = i ? side * (9 + i * 5) : between(r, -3, 3), y = -H * (1 - i * 0.12);
      st += `<path d="M0 0Q${n(x * 0.15)} ${n(y * 0.55)} ${n(x)} ${n(y)}" stroke="${c.stem}" stroke-width="2.3"/>`;
      for (const f of [0.38, 0.62]) st += use('ha', x * f * f, y * f, between(r, 1, 1.5), r() < 0.5 ? between(r, -50, -10) : between(r, 190, 230));
      fl = use('botan', x, y, size(day.count) * 0.95, between(r, 0, 60), t + 0.5 + i * 0.09) + fl;
    });
    return st + fl;
  },
  7: (d, H, r, c, t) => { // bush clover: long arching sprays
    let out = '';
    d.forEach((day, i) => {
      const dir = i % 2 ? 1 : -1, reach = dir * between(r, 26, 46), h = H * between(r, 0.8, 1.05), P = [[0, 0], [dir * 3, -h * 0.75], [reach * 0.5, -h * 1.15], [reach, -h * 0.72]];
      const B = (u) => [0, 1].map((k) => (1 - u) ** 3 * P[0][k] + 3 * (1 - u) ** 2 * u * P[1][k] + 3 * (1 - u) * u * u * P[2][k] + u ** 3 * P[3][k]);
      out += `<path d="M0 0C${P.slice(1).map((p) => p.map(n).join(' ')).join(' ')}" stroke="${c.stem}" stroke-width="1.5"/>`;
      const m = 7 + extra(day.count) * 2;
      for (let k = 0; k < m; k++) { const u = 0.3 + (0.7 * k) / (m - 1), [x, y] = B(u); if (k % 2) out += `<ellipse cx="${n(x)}" cy="${n(y + 3)}" rx="3" ry="2" fill="${c.leaf2}"/>`; out += use('hagi', x, y, 0.62 + 0.12 * extra(day.count), between(r, -60, 60), t + 0.5 + k * 0.05); }
    });
    return out;
  },
  8: (d, H, r, c, t) => { // pampas grass
    let out = '';
    for (let i = 0; i < 6; i++) out += `<path d="M0 0Q${n(between(r, -6, 6))} ${n(-H * 0.4)} ${n(between(r, -30, 30))} ${n(-H * between(r, 0.3, 0.6))}" stroke="${c.leaf}" stroke-width="1.4"/>`;
    d.forEach((day, i) => {
      const x = between(r, 6, 20) + i * 3, h = H * between(r, 0.78, 1), s = size(day.count);
      out += `<path d="M0 0Q${n(x * 0.2)} ${n(-h * 0.7)} ${n(x)} ${n(-h)}" stroke="${c.plume}" stroke-width="1.2"/>`;
      let p = ''; for (let k = 0; k < 11; k++) { const y0 = -k * 2.6 * s, l = (11 - k * 0.55) * s; p += `M0 ${n(y0)}q${n(l * 0.5)} ${n(-l * 0.75)} ${n(l)} ${n(l * 0.12)}`; if (k % 2) p += `M0 ${n(y0)}q${n(-l * 0.2)} ${n(-l * 0.7)} ${n(-l * 0.5)} ${n(-l * 0.25)}`; }
      out += `<g transform="translate(${n(x)} ${n(-h + 10)}) rotate(14)"><path class="b" style="animation-delay:${(t + 0.5 + i * 0.1).toFixed(2)}s" d="${p}" stroke="${c.plume}" stroke-width="1.5"/></g>`;
    });
    return out;
  },
  9: (d, H, r, c, t) => { // chrysanthemum
    const o = [...d].sort((a, b) => b.count - a.count); let st = '', fl = '';
    o.forEach((day, i) => {
      const x = i ? (i % 2 ? 1 : -1) * (8 + i * 4.6) : 0, y = -H * (1 - i * 0.11);
      st += `<path d="M0 0Q${n(x * 0.1)} ${n(y * 0.6)} ${n(x)} ${n(y)}" stroke="${c.stem}" stroke-width="1.9"/>` + use('ha', x * 0.2, y * 0.5, 1, x < 0 ? 200 : -20);
      fl = use('kiku', x, y, size(day.count) * 0.92, between(r, 0, 20), t + 0.5 + i * 0.08) + fl;
    });
    return st + fl;
  },
  10: (d, H, r, c, t) => tree(d, H, r, c, t, ['momiji', 'momiji2'], { w: 3.4, spread: 30, k: 0.9 }),
  11: (d, H, r, c, t) => { // willow
    const lean = between(r, -10, 10);
    let out = `<path d="M0 0Q${n(-lean)} ${n(-H * 0.6)} ${n(lean)} ${n(-H)}" stroke="${c.bark}" stroke-width="4"/>`;
    d.forEach((day, i) => {
      const m = 2 + extra(day.count);
      let p = '', lv = '';
      for (let k = 0; k < m; k++) {
        const dir = (i + k) % 2 ? 1 : -1, x = lean + dir * between(r, 8, 34), y0 = -H * between(r, 0.86, 1), len = H * between(r, 0.35, 0.7);
        p += `M${n(lean)} ${n(y0)}Q${n(x)} ${n(y0 - 14)} ${n(x)} ${n(y0 + len)}`;
        for (let q = 1; q < 6; q++) lv += `<ellipse cx="${n(x - dir * (5 - q) * 0.5 + (q % 2 ? 2 : -2))}" cy="${n(y0 + len * (0.35 + q * 0.13))}" rx="1.3" ry="4.4" fill="${q % 2 ? c.leaf2 : c.leaf}"/>`;
      }
      out += `<g class="b" style="animation-delay:${(t + 0.4 + i * 0.1).toFixed(2)}s"><path d="${p}" stroke="${c.leaf2}" stroke-width="1.1"/>${lv}</g>`;
    });
    return out;
  },
  12: (d, H, r, c, t) => { // paulownia: upright bell spikes over broad leaves
    const L = limbs(d, H * 0.9, r, { spread: 27, low: 0.34, lift: 8, lean: 5 });
    let lf = '', fl = '';
    L.nodes.forEach((q, i) => {
      const s = size(q.day.count), k = t + 0.5 + i * 0.09;
      lf += use('kiriha', q.x - 6 * s, q.y + 2, s * 0.62, 28) + use('kiriha', q.x + 6 * s, q.y + 2, s * 0.62, -28);
      if (q.day.count >= 15) fl += use('kiri', q.x - 7.5 * s, q.y + 1, s * 0.6, -16, k + 0.08) + use('kiri', q.x + 7.5 * s, q.y + 1, s * 0.6, 16, k + 0.08);
      fl += use('kiri', q.x, q.y, s * 0.84, 0, k);
    });
    return `<path d="${L.trunk}" stroke="${c.bark}" stroke-width="3.6"/><path d="${L.nodes.map(twig).join('')}" stroke="${c.bark}" stroke-width="2"/>` + lf + fl;
  },
};
const PETAL = { 1: 'leaf2', 2: 'red', 3: 'pink', 4: 'violet', 5: 'purple', 6: 'rose', 7: 'rose', 8: 'plume', 9: 'yellow', 10: 'orange', 11: 'leaf2', 12: 'violet' };
const MONTHS = ['', '睦月', '如月', '弥生', '卯月', '皐月', '水無月', '文月', '葉月', '長月', '神無月', '霜月', '師走'];

/* ---------- Morse, for the one firefly that is saying something ---------- */
const MORSE = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..', 0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.' };
export function morseTimeline(word) {
  const seq = [];
  for (const [i, ch] of [...word.toUpperCase()].filter((x) => MORSE[x]).entries()) {
    if (i) seq.push([0, 3]);
    [...MORSE[ch]].forEach((m, k) => { if (k) seq.push([0, 1]); seq.push([1, m === '-' ? 3 : 1]); });
  }
  seq.push([0, 9]);
  return seq;
}
function morseFrames(word, unit = 0.26) {
  const seq = morseTimeline(word), total = seq.reduce((a, [, l]) => a + l, 0);
  let at = 0, css = '';
  for (const [on, l] of seq) { css += `${+((at / total) * 100).toFixed(2)}%{opacity:${on ? 1 : 0.06}}`; at += l; }
  return { css: `@keyframes mo{${css}100%{opacity:.06}}`, dur: +(total * unit).toFixed(2) };
}

/* ---------- the picture ---------- */
export function render(days, { theme = 'dark', title = '花札', morse = 'HELLO' } = {}) {
  const c = THEMES[theme], night = theme === 'dark';
  days = [...days].sort((a, b) => (a.date < b.date ? -1 : 1));
  const first = new Date(days[0].date + 'T00:00:00Z');
  const lead = first.getUTCDay();
  const weeks = [];
  days.forEach((d, i) => (weeks[Math.floor((i + lead) / 7)] ??= []).push(d));
  const step = (W - LEFT - RIGHT) / Math.max(1, weeks.length - 1);
  const X = (w) => LEFT + w * step;
  const month = (d) => +d.date.slice(5, 7);
  const total = days.reduce((a, d) => a + d.count, 0);
  const best = days.reduce((a, d) => (d.count > a.count ? d : a), days[0]);
  const hill = (x) => GROUND - 9 * Math.sin((x / W) * Math.PI * 1.15 + 0.25) - 3 * Math.sin(x / 71);

  // Which columns belong to which month, for labels, the moon and the rain
  const spans = [];
  weeks.forEach((wk, w) => {
    const d = wk[wk.length - 1], key = d.date.slice(0, 7), s = spans[spans.length - 1];
    if (s && s.key === key) s.to = w; else spans.push({ key, m: month(d), from: w, to: w });
  });

  const plants = [];
  let grass = '';
  const g = rngFrom('grass');
  for (let x = 4; x < W; x += 5.5) { const h = between(g, 4, 13), l = between(g, -4, 5); grass += `M${n(x)} ${n(hill(x) + 3)}q${n(l * 0.2)} ${n(-h * 0.6)} ${n(l)} ${n(-h)}`; }
  weeks.forEach((wk, w) => {
    const act = wk.filter((d) => d.count > 0);
    if (!act.length) return;
    const sum = act.reduce((a, d) => a + d.count, 0), byM = {};
    act.forEach((d) => (byM[month(d)] = (byM[month(d)] ?? 0) + d.count));
    const m = +Object.entries(byM).sort((a, b) => b[1] - a[1])[0][0];
    const r = rngFrom(act[0].date);
    const H = Math.min(X(w) < 135 ? 148 : 222, 44 + 60 * Math.log10(sum + 1)) * between(r, 0.94, 1.04);
    const delay = 0.3 + (w / weeks.length) * 3.2;
    plants.push({ x: X(w), m, H, sum, delay, svg: PLANTS[m](act, H, r, c, delay), sway: between(r, 5, 8), phase: between(r, 0, 5), amp: r() < 0.5 ? 'sa' : 'sb' });
  });

  // The moon belongs to the eighth month, as on the pampas-grass card.
  const aug = spans.filter((s) => s.m === 8).sort((a, b) => b.to - b.from - (a.to - a.from))[0];
  const mx = Math.min(W - 110, Math.max(250, aug ? X((aug.from + aug.to) / 2) : W * 0.6)), my = 128;

  let rain = '';
  const rr = rngFrom('rain');
  spans.filter((s) => s.m === 11).forEach((s) => {
    const a = X(s.from) - step / 2, b = X(s.to) + step / 2;
    for (let i = 0; i < Math.round((b - a) / 5); i++) { const x = between(rr, a, b), L = between(rr, 14, 34); rain += `<path class="r" style="animation-delay:-${between(rr, 0, 1.8).toFixed(2)}s;animation-duration:${between(rr, 1.3, 1.9).toFixed(2)}s" d="M${n(x)} 40l-3 ${n(L)}"/>`; }
  });

  // Loose petals, shed by the busiest plants
  let fall = '';
  const fr = rngFrom('fall'), donors = [...plants].sort((a, b) => b.sum - a.sum).slice(0, 7);
  for (let i = 0; i < (donors.length ? 16 : 0); i++) {
    const p = donors[i % donors.length], x = p.x + between(fr, -30, 30), y = hill(p.x) - p.H * between(fr, 0.55, 0.95), dur = between(fr, 7, 13);
    fall += `<g transform="translate(${n(x)} ${n(y)})"><path class="p" style="--d:${n(hill(x) - y)}px;--s:${n(between(fr, -120, -30))}px;animation-duration:${dur.toFixed(1)}s;animation-delay:${(4 + between(fr, 0, 12)).toFixed(1)}s" d="M0-3.4C3-2 3 2 0 3.4C-3 2-3-2 0-3.4Z" fill="${c[PETAL[p.m]]}"/></g>`;
  }

  // Fireflies. All but one are just fireflies.
  let flies = '', mo = { css: '', dur: 1 };
  if (night) {
    const f = rngFrom('hotaru');
    for (let i = 0; i < 9; i++) flies += `<g class="w" style="animation-delay:-${between(f, 0, 9).toFixed(1)}s"><circle class="f" style="animation-delay:-${between(f, 0, 5).toFixed(1)}s;animation-duration:${between(f, 3, 6).toFixed(1)}s" cx="${n(between(f, 60, W - 60))}" cy="${n(between(f, 210, 318))}" r="1.7"/></g>`;
    if (morse) {
      mo = morseFrames(morse);
      const x = Math.max(180, mx - 86), y = 236;
      flies += `<g class="m"><circle cx="${n(x)}" cy="${y}" r="9" opacity=".22"/><circle cx="${n(x)}" cy="${y}" r="2.7"/></g>`;
    }
  }
  let stars = '';
  if (night) { const s = rngFrom('stars'); for (let i = 0; i < 46; i++) stars += `<circle cx="${n(between(s, 10, W - 10))}" cy="${n(between(s, 10, 190))}" r="${n(between(s, 0.4, 1.2))}" opacity="${between(s, 0.25, 0.8).toFixed(2)}"/>`; }

  const labels = spans.filter((s) => s.to - s.from >= 2 || spans.length < 6).map((s) => text(MONTHS[s.m], X((s.from + s.to) / 2), 383, 14.5, c.soft, { anchor: 'middle' })).join('');
  const [, bm, bd] = best.date.split('-').map(Number);
  const line1 = kanjiNumber(total) + '輪';
  const line2 = `盛り　${kanjiNumber(bm)}月${kanjiNumber(bd)}日`;
  const sealH = [...title].length * 23 + 12;
  const cap = `<g><rect x="30" y="26" width="35" height="${sealH}" rx="3" fill="${c.seal}"/>${text(title, 47.5, 32, 23, c.sealInk, { vertical: true })}</g>`
    + text(line1, 88, 28, 17, c.ink, { vertical: true, gap: 1 }) + (best.count ? text(line2, 114, 28, 13, night ? c.soft : c.ink, { vertical: true, gap: 1 }) : '');

  const ridge = (f, y) => { let d = `M0 ${HGT}`; for (let x = 0; x <= W; x += 20) d += `L${x} ${n(f(x) + y)}`; return d + `L${W} ${HGT}Z`; };
  const label = `${title}: ${total} contributions from ${days[0].date} to ${days[days.length - 1].date}, drawn as hanafuda flowers`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${HGT}" width="${W}" height="${HGT}" role="img" aria-label="${label}"><title>${label}</title><style>`
    + `.b{transform-origin:0 0;animation:b .9s cubic-bezier(.2,1.5,.4,1) backwards}@keyframes b{from{transform:scale(0)}}`
    + `.g{transform-origin:0 0;animation:g 1.3s cubic-bezier(.2,.8,.3,1) backwards}@keyframes g{from{transform:scale(.6,0)}}`
    + `.sa,.sb{transform-origin:0 0;animation:sa 6s ease-in-out infinite alternate}.sb{animation-name:sb}@keyframes sa{from{transform:rotate(-1.1deg)}to{transform:rotate(1.6deg)}}@keyframes sb{from{transform:rotate(1.4deg)}to{transform:rotate(-1deg)}}`
    + `.p{opacity:0;animation:p 9s linear infinite}@keyframes p{0%{opacity:0;transform:none}8%{opacity:.95}50%{transform:translate(calc(var(--s)*.35),calc(var(--d)*.5)) rotate(200deg)}90%{opacity:.9}100%{opacity:0;transform:translate(var(--s),var(--d)) rotate(420deg)}}`
    + (rain ? `.r{animation:r 1.6s linear infinite}@keyframes r{0%{transform:translate(18px,-60px);opacity:0}15%{opacity:.55}85%{opacity:.55}100%{transform:translate(-12px,270px);opacity:0}}` : '')
    + (night ? `.f{animation:f 4s ease-in-out infinite alternate}@keyframes f{from{opacity:.05}to{opacity:.85}}.w{animation:w 11s ease-in-out infinite alternate}@keyframes w{from{transform:translate(-9px,5px)}to{transform:translate(12px,-8px)}}` : '')
    + (mo.css ? `.m{animation:mo ${mo.dur}s step-end infinite}${mo.css}` : '')
    + `@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>`
    + `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.sky[0]}"/><stop offset=".55" stop-color="${c.sky[1]}"/><stop offset="1" stop-color="${c.sky[2]}"/></linearGradient><radialGradient id="glow"><stop offset=".3" stop-color="${c.glow}" stop-opacity="${c.glowO * 2}"/><stop offset="1" stop-color="${c.glow}" stop-opacity="0"/></radialGradient><clipPath id="card"><rect width="${W}" height="${HGT}" rx="14"/></clipPath>${symbols(c)}</defs>`
    + `<g clip-path="url(#card)"><rect width="${W}" height="${HGT}" fill="url(#sky)"/>`
    + (stars ? `<g fill="${c.ink}">${stars}</g>` : '')
    + `<circle cx="${n(mx)}" cy="${my}" r="150" fill="url(#glow)"/><circle cx="${n(mx)}" cy="${my}" r="62" fill="${c.orb}"/>`
    + `<path d="${ridge((x) => 292 - 26 * Math.sin(x / 190 + 1) - 12 * Math.sin(x / 83), 0)}" fill="${c.far}"/>`
    + (rain ? `<g stroke="${c.rain}" stroke-width="1.1" stroke-linecap="round">${rain}</g>` : '')
    + `<path d="${grass}" stroke="${c.grass}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`
    + `<g fill="none" stroke-linecap="round" stroke-linejoin="round">${plants.sort((a, b) => b.H - a.H).map((p) => `<g transform="translate(${n(p.x)} ${n(hill(p.x) + 4)})"><g class="${p.amp}" style="animation-duration:${p.sway.toFixed(1)}s;animation-delay:-${p.phase.toFixed(1)}s"><g class="g" style="animation-delay:${p.delay.toFixed(2)}s">${p.svg}</g></g></g>`).join('')}</g>`
    + `<path d="${ridge(hill, 0)}" fill="${c.near}"/>${fall}`
    + (flies ? `<g fill="#ffe27a">${flies}</g>` : '')
    + cap + labels + `</g></svg>`;
}
