/** Reads a file next to this one, in Node or in a browser. */
export async function loadJson(name) {
  const url = new URL(name, import.meta.url);
  if (url.protocol !== 'file:') return (await fetch(url)).json();
  const { readFile } = await import('node:fs/promises');
  return JSON.parse(await readFile(url, 'utf8'));
}
const GLYPHS = await loadJson('glyphs.json');

/** One day is a 17 x 17 square. Every craft draws inside that square. */
export const S = 17;
export const BAND = 34;

export const n = (v) => { const r = Math.round(v * 10) / 10; return Object.is(r, -0) ? 0 : r; };
export const times = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const rect = (x, y, w, h, fill, extra = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}"${extra && ' ' + extra}/>`;
export const circle = (x, y, r, fill, extra = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}"${extra && ' ' + extra}/>`;
export const path = (d, fill = 'none', stroke, width, extra = '') => (d ? `<path d="${d}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${width}"` : ''}${extra && ' ' + extra}/>` : '');
export const use = (id, x, y, extra = '') => `<use href="#${id}" x="${n(x)}" y="${n(y)}"${extra && ' ' + extra}/>`;

/** The same day always gets the same hand-made wobble. */
export function rng(seed) {
  let h = 2166136261;
  for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return (a = 0, b = 1) => {
    h |= 0; h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return a + (((t ^ (t >>> 14)) >>> 0) / 4294967296) * (b - a);
  };
}

/** Visit every day of a grid. */
export function each(g, f) {
  let out = '';
  for (let c = g.from; c < g.to; c++) for (let r = 0; r < 7; r++) { const d = g.at(c, r); if (d) out += f(d, c * S, r * S, c, r) ?? ''; }
  return out;
}

/** Small bitmaps such as ['.x.', 'x.x'] become one path per letter. */
export function bitmapPaths(rows, x, y, step, mark, into) {
  rows.forEach((line, j) => [...line].forEach((ch, i) => { if (ch !== '.') into[ch] = (into[ch] ?? '') + mark(x + i * step, y + j * step); }));
  return into;
}

/** Outlined lettering, so no font is needed where the picture is shown. Other scripts fall back to the viewer's own font. */
export function lettering(str, x, y, size, fill, { font = 'title', anchor = 'start', opacity } = {}) {
  const set = GLYPHS[font], chars = [...String(str)], o = opacity ? ` opacity="${opacity}"` : '';
  if (!chars.every((c) => set[c])) {
    return { width: chars.reduce((a, c) => a + (c.charCodeAt(0) < 0x2e80 ? 0.58 : 1) * size, 0), svg: `<text x="${n(x)}" y="${n(y)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="700" font-family="system-ui,sans-serif"${o}>${esc(str)}</text>` };
  }
  const k = size / 1000, width = chars.reduce((a, c) => a + set[c][0], 0) * k;
  let at = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x, out = '';
  for (const c of chars) { if (set[c][1]) out += `<path transform="translate(${n(at)} ${n(y)}) scale(${+k.toFixed(4)})" d="${set[c][1]}"/>`; at += set[c][0] * k; }
  return { width, svg: `<g fill="${fill}"${o}>${out}</g>` };
}

/* ---- tools: the tip is at 0,0 and the handle leaves up and to the right ---- */
const tilt = (deg, inner) => `<g transform="rotate(${deg})">${inner}</g>`;
export const tools = {
  needle: (thread) => path('M-6 2C-22 18-30-8-44 10', 'none', thread, 1.6, 'stroke-linecap="round"') + tilt(-32, path('M0 0L48-2.2Q54-2.4 54 0Q54 2.4 48 2.2Z', '#dfe5ea', '#5d6872', 0.8) + path('M44 0H50', 'none', '#5d6872', 1.2)),
  knitting: (yarn) => tilt(-24, path('M-8 0L62-2V2Z', '#e3b878', '#7b5427', 0.8) + circle(64, 0, 4.5, '#c2382e')) + tilt(18, path('M-8 0L56-2V2Z', '#e3b878', '#7b5427', 0.8) + circle(58, 0, 4.5, '#c2382e')) + path('M2 2C14 26 34 30 26 44', 'none', yarn, 2.2, 'stroke-linecap="round"'),
  brush: (paint) => tilt(-38, path('M0 0Q6-5 14-3.4V3.4Q6 5 0 0Z', paint) + rect(14, -3.6, 9, 7.2, '#c9a44c') + path('M23-3L62-1.6Q65 0 62 1.6L23 3Z', '#7a4a28')),
  shuttle: (yarn) => tilt(-24, path('M-4 0Q14-10 36-9.5T74 0Q56 9.500 36 9.500T-4 0Z', '#b87f45', '#5e3a1b', 1) + rect(18, -4.6, 34, 9.2, '#5e3a1b', 'rx="2"') + times(7, (i) => rect(20 + i * 4.4, -4, 3, 8, yarn, 'rx="1"'))),
  hammer: () => tilt(-40, path('M8-2L64-2.6V2.600L8 2Z', '#a4713f', '#5e3a1b', 0.8) + path('M-3-3L4-11H11V11H4L-3 3Z', '#8c969e', '#3e474e', 0.9)),
  chisel: () => tilt(-42, path('M0-3.4L22-2.6V2.600L0 3.400Z', '#cfd6da', '#4b555c', 0.8) + rect(22, -4.6, 34, 9.2, '#d8893b', 'rx="3"') + rect(52, -5.4, 5, 10.8, '#8c969e', 'rx="1.500"')),
  scissors: () => tilt(-36, path('M0 0L36-6L38-2ZM0 0L36 6L38 2Z', '#dfe5ea', '#4b555c', 0.9) + circle(46, -9, 7.5, 'none', 'stroke="#1e1f24" stroke-width="3.6"') + circle(46, 9, 7.5, 'none', 'stroke="#1e1f24" stroke-width="3.6"')),
  flour: () => path('M0 0Q10-8 18-20', 'none', '#fffdf6', 2.6, 'stroke-linecap="round" stroke-dasharray=".1 4"') + path('M12-22H46Q44-2 29-2T12-22Z', '#c8963a', '#6b4814', 1) + `<ellipse cx="29" cy="-22" rx="17" ry="4.6" fill="#fffdf6" stroke="#6b4814"/>`,
};
