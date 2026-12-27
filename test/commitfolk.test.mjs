import test from 'node:test';
import assert from 'node:assert/strict';
import { toGrid, CRAFTS, header, divider } from '../src/render.mjs';
import { kit, plan } from '../src/cli.mjs';
import { sampleYear } from '../scripts/gallery.mjs';

const year = (f, len = 365, start = '2026-01-01') => Array.from({ length: len }, (_, i) => ({ date: new Date(Date.parse(start) + i * 864e5).toISOString().slice(0, 10), count: f(i) }));
const YEARS = { sample: sampleYear(), empty: year(() => 0), everyDay: year(() => 7), oneDay: year((i) => (i === 100 ? 1 : 0)), huge: year((i) => i * 97), leap: year((i) => i % 3, 366, '2028-01-01'), brandNew: year(() => 2, 1), long: year((i) => i % 5, 371, '2025-12-28') };

function wellFormed(svg, what) {
  assert.match(svg, /^<svg xmlns=/, what);
  assert.doesNotMatch(svg, /NaN|undefined|Infinity|\[object/, what);
  const stack = [];
  for (const m of svg.matchAll(/<(\/?)([a-zA-Z]+)((?:"[^"]*"|[^">])*?)(\/?)>/g)) { if (m[1]) assert.equal(stack.pop(), m[2], what); else if (!m[4]) stack.push(m[2]); }
  assert.deepEqual(stack, [], what);
  const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, `${what}: repeated id`);
  for (const m of svg.matchAll(/(?:href="#|url\(#)([^")]+)/g)) assert.ok(ids.includes(m[1]), `${what}: #${m[1]} is missing`);
  assert.doesNotMatch(svg, /<script|https?:\/\/(?!www\.w3\.org)/, `${what}: nothing may load or run`);
  assert.ok(svg.length < 650_000, `${what}: ${svg.length} bytes`);
}

for (const [name, days] of Object.entries(YEARS)) {
  test(`every craft can draw a year that is: ${name}`, () => { for (const [id] of plan('all', '2026-01-01')) for (const [f, svg] of Object.entries(kit(days, id, { name: 'a-b_c.9' }))) wellFormed(svg, `${name}/${f}`); });
}
test('the same year always gives the same picture', () => { assert.deepEqual(kit(YEARS.sample, 'jogakbo', { name: 'x' }), kit(YEARS.sample, 'jogakbo', { name: 'x' })); });
test('days land on the right weekday', () => {
  const g = toGrid(year((i) => i, 20, '2026-01-01')); // a Thursday
  assert.equal(g.at(0, 3), undefined); assert.equal(g.at(0, 4).date, '2026-01-01'); assert.equal(g.at(1, 0).date, '2026-01-04');
});
test('levels grow with the count and zero stays empty', () => {
  const g = toGrid(year((i) => [0, 1, 5, 40, 200][i % 5])), by = {}; for (let c = 0; c < g.cols; c++) for (let r = 0; r < 7; r++) { const d = g.at(c, r); if (d) by[d.count] = d.v; }
  assert.equal(by[0], 0); assert.ok(by[1] >= 1 && by[1] <= by[5] && by[5] <= by[40] && by[40] <= by[200]); assert.equal(by[200], 4);
});
test('a comeback after three weeks is mended, a holiday and the first day are not', () => {
  assert.deepEqual(toGrid(year((i) => (i === 5 || i === 27 ? 1 : 0), 40)).mends.map((m) => m.days), [21]);
  assert.equal(toGrid(year((i) => (i === 5 || i === 20 ? 1 : 0), 40)).mends.length, 0);
  assert.equal(toGrid(year((i) => (i === 39 ? 1 : 0), 40)).mends.length, 0);
});
test('text from the user cannot break out of the picture', () => { const svg = kit(YEARS.sample, 'delft', { title: '</title><script>alert(1)</script>"&' })['delft-graph.svg']; wellFormed(svg, 'title'); });
test('titles in any script are kept', () => { assert.match(kit(YEARS.sample, 'sashiko', { title: '刺し子の{count}日' })['sashiko-graph.svg'], /刺し子の/); });
test('unknown crafts and unusable names say so', () => { assert.throws(() => plan('macrame', '2026-01-01'), /macrame.*knitting/s); assert.throws(() => header('日本', 'delft'), /no letters/); });
test('daily visits every craft', () => { const seen = new Set(CRAFTS.map((_, i) => plan('daily', new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10))[0][0])); assert.equal(seen.size, CRAFTS.length); });
test('every craft says what it is and where it comes from', () => { for (const c of CRAFTS) { for (const k of ['id', 'name', 'place', 'made', 'unit', 'zero', 'about', 'ink', 'plate']) assert.ok(c[k], `${c.id}.${k}`); wellFormed(divider(c.id), c.id); } });
