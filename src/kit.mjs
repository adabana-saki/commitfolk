import { graph, world, header, divider, garden, CRAFTS } from './render.mjs';

/** Every file for one craft: name -> svg. */
export function kit(days, id, { name, title, mend = true, as = id } = {}) {
  if (id.startsWith('hanafuda')) return { [`${as}-graph.svg`]: garden(days, { theme: id === 'hanafuda' ? 'dark' : 'light' }) };
  const draw = id === 'world' ? world(days, { title, mend }) : graph(days, id, { title, mend });
  return { [`${as}-graph.svg`]: draw, ...(name ? { [`${as}-header.svg`]: header(name, id) } : {}), [`${as}-divider.svg`]: divider(id) };
}

export function plan(wanted, today) {
  const ids = [...CRAFTS.map((c) => c.id), 'hanafuda', 'hanafuda-day', 'world'], list = wanted.split(',').map((s) => s.trim()).filter(Boolean);
  const out = list.flatMap((id) => (id === 'all' ? ids.map((x) => [x, x]) : id === 'daily' ? [[CRAFTS[Math.floor(Date.parse(today) / 864e5) % CRAFTS.length].id, 'daily']] : [[id, id]]));
  const bad = out.find(([id]) => !ids.includes(id));
  if (!out.length || bad) throw new Error(`${bad ? `there is no craft called "${bad[0]}"` : 'no craft was given'}. Choose from: ${[...ids, 'daily', 'all'].join(', ')}`);
  return out;
}
