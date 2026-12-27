import { S, BAND, n, rect, times, esc, lettering, path, rng } from './lib.mjs';
import { CRAFTS, WORLD, craft } from './crafts/index.mjs';
import { pixels } from './pixels.mjs';
import { render as garden } from './garden.mjs';

const W = 1000, GX = 34, GY = 102, T = 22;
const GREEN = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];

/** Days in, columns of weeks out. Levels are relative to the busiest day, on a log scale. */
export function toGrid(days) {
  days = [...days].sort((a, b) => (a.date < b.date ? -1 : 1));
  if (!days.length) throw new Error('no days to draw');
  const max = Math.max(...days.map((d) => d.count)), lead = new Date(days[0].date + 'T00:00:00Z').getUTCDay();
  const level = (c, m = max) => (c <= 0 ? 0 : m <= 4 ? Math.min(4, c) : Math.min(4, 1 + Math.floor((Math.log(c) / Math.log(m)) * 3.6)));
  const cells = new Map(), sums = [];
  days.forEach((d, i) => { const k = i + lead, c = Math.floor(k / 7); cells.set(c + ':' + (k % 7), { ...d, v: level(d.count) }); sums[c] = (sums[c] ?? 0) + d.count; });
  const cols = sums.length, top = Math.max(...sums);
  const month = (c) => { for (let r = 6; r >= 0; r--) { const d = cells.get(c + ':' + r); if (d) return +d.date.slice(5, 7); } return 0; };
  // A comeback: the first working day after three quiet weeks or more.
  const mends = []; let quiet = 0, worked = false;
  days.forEach((d, i) => { if (d.count) { if (worked && quiet >= 21) mends.push({ c: Math.floor((i + lead) / 7), r: (i + lead) % 7, days: quiet }); worked = true; quiet = 0; } else quiet++; });
  const last = days.length - 1 + lead;
  return { from: 0, to: cols, first: 0, last: cols, cols, at: (c, r) => cells.get(c + ':' + r), month, weekLevel: (c) => level(sums[c] ?? 0, top), mends, today: [Math.floor(last / 7), last % 7], total: days.reduce((a, d) => a + d.count, 0), days };
}
const slice = (g, from, to) => ({ ...g, from, to });

/* The plain GitHub squares sweep in, and the craft is worked over them week by week. */
const css = `.q{opacity:0;animation:q ${T}s linear infinite backwards}@keyframes q{0%,7%{opacity:1}8.500%,94%{opacity:0}95.500%,100%{opacity:1}}`
  + `.t{animation:t ${T}s linear infinite backwards}@keyframes t{0%,7%{transform:translate(var(--b),0)}30%,100%{transform:none}}`
  + `@media(prefers-reduced-motion:reduce){.q,.t{animation:none}}`;
function squares(g) {
  return times(g.cols, (c) => `<g class="q" style="animation-delay:${n(((c * 0.23 * T) / g.cols) * 10) / 10}s">${rect(c * S - 0.2, -0.5, S + 0.4, 7 * S + 1, '#0d1117')}${times(7, (r) => { const d = g.at(c, r); return d ? rect(c * S + 1.5, r * S + 1.5, S - 3, S - 3, GREEN[d.v], 'rx="2.500"') : ''; })}</g>`);
}
/* Kintsugi: the seam where you came back is mended in gold, and a long rest gets a sewn-on label. */
function mended(g, k) {
  return g.mends.map((m) => {
    const x = m.c * S, q = rng('mend' + g.at(m.c, m.r).date); let d = `M${n(x + q(-1.5, 1.5))} -3`, bars = '';
    for (let i = 1; i <= 7; i++) d += `L${n(x + q(-2.6, 2.6))} ${n(i * S + (i === 7 ? 3 : q(-3, 3)))}`;
    for (let i = 0; i < 7; i++) bars += `M${n(x - 4.5)} ${n(i * S + 10 + q(-1, 1))}L${n(x + 4.5)} ${n(i * S + 7 + q(-1, 1))}`;
    let tag = '';
    if (m.days >= 56) { const t = lettering(`rested ${m.days} days, then came back`, 0, 0, 13.5, k.ink, { font: 'body' }), w = t.width + 26, mid = x - ((m.days / 7) * S) / 2; if (w < (m.days / 7) * S - 12) tag = `<g transform="translate(${n(mid - w / 2)} ${n(3 * S - 5)})">${rect(0, 0, w, 27, k.plate, 'rx="3"')}${rect(3, 3, w - 6, 21, 'none', 'rx="1.500" stroke="#d9a521" stroke-width="1.300" stroke-dasharray="4 2.500"')}<g transform="translate(13 18.200)">${t.svg}</g></g>`; }
    return tag + path(d, 'none', '#7a5510', 5, 'stroke-linejoin="round" stroke-linecap="round" opacity=".55"') + path(d, 'none', '#e8b52a', 3.2, 'stroke-linejoin="round" stroke-linecap="round"') + path(bars, 'none', '#e8b52a', 1.5, 'stroke-linecap="round"') + path(d, 'none', '#fff0b3', 0.9, 'stroke-linejoin="round" stroke-linecap="round"');
  }).join('');
}
function open(w, h, label, defs) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}"><title>${esc(label)}</title><style>${css}</style><defs><clipPath id="card"><rect width="${w}" height="${h}" rx="10"/></clipPath>${defs}</defs><g clip-path="url(#card)">`;
}
function legend(k, p, x, y, ink) {
  const one = { from: 0, to: 1, first: 0, last: 1, at: (c, r) => (c === 0 && r === 0 ? { v: 4, count: 9, date: 'legend' } : undefined), month: () => 1, weekLevel: () => 0 };
  const words = lettering('1 day = ' + k.unit, x, y + 14.5, 15.5, ink, { font: 'body', anchor: 'end' }), x1 = x - words.width - 12 - S, x0 = x1 - 26 - S;
  return words.svg + rect(x0, y, S, S, GREEN[4], 'rx="3"') + path(`M${n(x0 + S + 6)} ${y + 8.5}h13m-4.500-4.500l4.500 4.500-4.500 4.500`, 'none', ink, 2, 'stroke-linecap="round" stroke-linejoin="round"')
    + `<svg x="${n(x1)}" y="${y}" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">${k.ground(0, 0, S, S, p)}${k.days(one, p)}</svg>`;
}

/** The contribution graph, worked in one craft. */
export function graph(days, id, { title, mend = true } = {}) {
  const k = craft(id), g = toGrid(days), p = 'k', H = 272, count = g.total.toLocaleString('en-US');
  const head = (title ?? '{count} contributions, {made}').replaceAll('{count}', count).replaceAll('{made}', k.made).replaceAll('{place}', k.place).replaceAll('{craft}', k.name);
  const big = lettering(head, GX, 41, 27, k.ink), [tc, tr] = g.today;
  const right = GX + 53 * S, wide = GX + big.width + 18;
  const label = `${g.total} contributions from ${g.days[0].date} to ${g.days.at(-1).date}, drawn as ${k.name} (${k.place})`;
  return open(W, H, label, k.defs(p))
    + `<g transform="translate(${GX} ${GY})">${k.ground(-GX, -GY, W, H, p)}</g>` + rect(0, 0, W, 57, k.plate)
    + big.svg + (wide < 700 ? legend(k, p, W - GX, 24, k.ink) : '')
    + `<g transform="translate(0 ${n(GY - 5.667 - BAND)})">${k.band(0, W, p)}</g><g transform="translate(0 ${n(GY + 7 * S + 5.667)})">${k.band(0, W, p)}</g>`
    + `<g transform="translate(${GX} ${GY})">${k.days(g, p)}${mend ? mended(g, k) : ''}${squares(g)}<g class="t" style="--b:-${n(tc * S)}px"><g transform="translate(${n(tc * S + S / 2)} ${n(tr * S + S / 2)})">${k.tool(p)}</g></g></g></g></svg>`;
}

/** One year shared between nine crafts: the sampler. */
export function world(days, { title, crafts = WORLD, mend = true } = {}) {
  const g = toGrid(days), H = 292, ink = '#f3efe6', bg = '#12151c', count = g.total.toLocaleString('en-US'), list = crafts.map((id) => { const k = craft(id); if (!k) throw new Error(`unknown craft "${id}"`); return k; });
  const head = (title ?? '{count} contributions, made by hand around the world').replaceAll('{count}', count);
  let body = '', labels = ''; const N = list.length;
  list.forEach((k, i) => {
    const a = Math.round((i * g.cols) / N), b = Math.round(((i + 1) * g.cols) / N), p = 'w' + i, x = a * S, w = (b - a) * S, h = 7 * S + 2 * (BAND + 5.667);
    body += `<svg x="${GX + x}" y="${n(GY - BAND - 5.667)}" width="${w - 1.5}" height="${n(h)}" viewBox="${x} ${n(-BAND - 5.667)} ${w - 1.5} ${n(h)}">${k.ground(x, -BAND - 5.667, w, h, p)}<g transform="translate(0 ${n(-BAND - 5.667)})">${k.band(x, w, p)}</g>${k.days(slice(g, a, b), p)}<g transform="translate(0 ${n(7 * S + 5.667)})">${k.band(x, w, p)}</g></svg>`;
    labels += lettering(k.short ?? k.place.replace(/^.*, /, '').replace('United States', 'USA'), GX + x + w / 2, 282, 14.5, ink, { font: 'body', anchor: 'middle' }).svg;
  });
  const [tc, tr] = g.today, k = list[N - 1];
  return open(W, H, `${g.total} contributions from ${g.days[0].date} to ${g.days.at(-1).date}, drawn in ${N} crafts: ${list.map((c) => `${c.name} (${c.place})`).join(', ')}`, list.map((c, i) => c.defs('w' + i)).join(''))
    + rect(0, 0, W, H, bg) + lettering(head, GX, 41, 27, ink).svg + body + labels
    + `<g transform="translate(${GX} ${GY})">${mend ? mended(g, { ink, plate: bg }) : ''}${squares(g)}<g class="t" style="--b:-${n(tc * S)}px"><g transform="translate(${n(tc * S + S / 2)} ${n(tr * S + S / 2)})">${k.tool()}</g></g></g></g></svg>`;
}

function lettersGrid(name, W0) {
  const bits = pixels(name), cols = bits[0].length, scale = Math.min(1.15, W0 / ((cols + 2) * S)), span = Math.ceil(W / scale / S) + 2, off = Math.floor((span - cols) / 2);
  const at = (c, r) => (r >= 0 && r < 7 && c >= 0 && c < span ? { v: bits[r][c - off] === 'x' ? 4 : 0, count: 1, date: `${c}-${r}` } : undefined);
  return { bits, cols, scale, span, off, dx: W / 2 - (off + cols / 2) * S * scale, g: { from: 0, to: span, first: 0, last: span, cols: span, at, month: (c) => (c < off ? 0 : (bits.letter[c - off] ?? 99) + 1), weekLevel: () => 0, mends: [] } };
}

/** Your name, worked in the same squares. */
export function header(name, id) {
  if (id === 'world') return worldHeader(name);
  const k = craft(id), H = 220, { scale, dx, g } = lettersGrid(name, W - 60), gh = 7 * S * scale, y = (H - gh) / 2;
  return open(W, H, `${name}, in ${k.name} (${k.place})`, k.defs('h')) + `<g transform="translate(0 ${n(y)})">${k.ground(0, -y, W, H, 'h')}</g><g transform="translate(0 ${n(y - BAND - 6)})">${k.band(0, W, 'h')}</g><g transform="translate(0 ${n(y + gh + 6)})">${k.band(0, W, 'h')}</g><g transform="translate(${n(dx)} ${n(y)}) scale(${+scale.toFixed(4)})">${k.days(g, 'h')}</g></g></svg>`;
}

/** Every letter in another craft. */
function worldHeader(name) {
  const { bits, cols, scale, off, g } = lettersGrid(name, W - 40), H = 220, count = bits.letter.at(-1) + 1, pad = BAND + 6, h = 7 * S + 2 * pad, used = new Set();
  let body = '';
  for (let i = 0; i < count; i++) {
    const k = craft(WORLD[i % WORLD.length]), p = 'w' + (i % WORLD.length), a = bits.letter.indexOf(i) + off - (i ? 0 : 1), b = bits.letter.lastIndexOf(i) + 1 + off, x = a * S, w = (b - a) * S;
    used.add(i % WORLD.length);
    body += `<svg x="${x}" y="0" width="${w - 1}" height="${h}" viewBox="${x} ${-pad} ${w - 1} ${h}">${k.ground(x, -pad, w, h, p)}<g transform="translate(0 ${-pad})">${k.band(x, w, p)}</g>${k.days(slice(g, a, b), p)}<g transform="translate(0 ${7 * S + 6})">${k.band(x, w, p)}</g></svg>`;
  }
  const s = Math.min(scale, 1.08);
  return open(W, H, `${name}, every letter in a different craft`, [...used].map((i) => craft(WORLD[i]).defs('w' + i)).join('')) + rect(0, 0, W, H, '#12151c') + `<g transform="translate(${n(W / 2 - (off - 0.5 + (cols + 1) / 2 - 0) * S * s)} ${n((H - h * s) / 2)}) scale(${+s.toFixed(4)})">${body}</g></g></svg>`;
}

/** A strip to put between sections. */
export function divider(id) {
  if (id !== 'world') { const k = craft(id); return open(W, BAND, `${k.name} border`, k.defs('d')) + k.ground(0, 0, W, BAND, 'd') + k.band(0, W, 'd') + '</g></svg>'; }
  const w = W / WORLD.length;
  return open(W, BAND, 'Borders from nine crafts', WORLD.map((c, i) => craft(c).defs('w' + i)).join('')) + WORLD.map((c, i) => { const k = craft(c), x = Math.round(i * w); return `<svg x="${x}" width="${n(w + 1)}" height="${BAND}" viewBox="${x} 0 ${n(w + 1)} ${BAND}">${k.ground(x, 0, w + 1, BAND, 'w' + i)}${k.band(x, w + 1, 'w' + i)}</svg>`; }).join('') + '</g></svg>';
}

export { garden, CRAFTS };
