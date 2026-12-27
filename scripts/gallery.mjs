// Draws the pictures shown in the README from an invented year.
import { mkdirSync, writeFileSync } from 'node:fs';
import { rng } from '../src/lib.mjs';
import { kit, plan } from '../src/cli.mjs';

export function sampleYear(seed = 'commitfolk', end = '2026-12-27') {
  const r = rng(seed), last = Date.parse(end + 'T00:00:00Z');
  return Array.from({ length: 365 }, (_, i) => {
    const date = new Date(last - (364 - i) * 864e5), day = date.getUTCDay(), rest = i > 82 && i < 112, burst = 1 + 1.5 * Math.max(0, Math.sin(i / 23));
    const off = rest || r() < (day === 0 || day === 6 ? 0.62 : 0.24);
    return { date: date.toISOString().slice(0, 10), count: off ? 0 : Math.max(1, Math.round(Math.exp(r(0, 1.75)) * burst)) };
  });
}
if (process.argv[1].endsWith('gallery.mjs')) {
  mkdirSync('gallery', { recursive: true });
  const days = sampleYear();
  for (const [id] of plan('all', '2026-01-01')) for (const [f, svg] of Object.entries(kit(days, id, { name: id === 'world' ? 'hello-world' : 'octo-crafter' }))) writeFileSync('gallery/' + f, svg);
}
