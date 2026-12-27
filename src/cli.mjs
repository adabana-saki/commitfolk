#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { graph, world, header, divider, garden, CRAFTS } from './render.mjs';

const HELP = `commitfolk: your year of commits, made by hand

  node src/cli.mjs --user <login> --craft <craft>[,<craft>...] [--out dist]

  --craft   ${[...CRAFTS.map((c) => c.id), 'hanafuda', 'hanafuda-day', 'world', 'daily', 'all'].join(', ')}
  --user    GitHub login (needs a token in GITHUB_TOKEN)
  --data    read days from a JSON file instead: [{"date":"2026-01-31","count":3}, ...]
  --name    text for the header (default: the login)
  --title   words above the graph; {count}, {made}, {place} and {craft} are filled in
  --mend    "false" to leave long breaks unmarked
  --out     folder for the pictures (default: dist)`;

export async function fetchDays(user, token, endpoint = process.env.GITHUB_GRAPHQL_URL || 'https://api.github.com/graphql') {
  const query = 'query($u:String!){user(login:$u){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}';
  const res = await fetch(endpoint, { method: 'POST', headers: { authorization: `bearer ${token}`, 'content-type': 'application/json', 'user-agent': 'commitfolk' }, body: JSON.stringify({ query, variables: { u: user } }) });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}. Is the token valid?`);
  const { data, errors } = await res.json();
  if (!data?.user) throw new Error(errors?.[0]?.message ?? `there is no GitHub user called "${user}"`);
  return data.user.contributionsCollection.contributionCalendar.weeks.flatMap((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })));
}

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

async function main() {
  const arg = (k) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : undefined; }, e = process.env;
  if (process.argv.includes('--help')) return console.log(HELP);
  const user = arg('user') || e.COMMITFOLK_USER, file = arg('data'), token = e.GITHUB_TOKEN, out = arg('out') || e.COMMITFOLK_OUT || 'dist';
  const jobs = plan(arg('craft') || e.COMMITFOLK_CRAFT || 'world', new Date().toISOString().slice(0, 10));
  if (!file && !(user && token)) throw new Error('give --user and a token in GITHUB_TOKEN, or --data <file>. See --help.');
  const days = file ? JSON.parse(readFileSync(file, 'utf8')) : await fetchDays(user, token);
  const opt = { name: arg('name') || e.COMMITFOLK_NAME || user, title: arg('title') || e.COMMITFOLK_TITLE || undefined, mend: (arg('mend') ?? e.COMMITFOLK_MEND) !== 'false' };
  mkdirSync(out, { recursive: true });
  for (const [id, as] of jobs) for (const [f, svg] of Object.entries(kit(days, id, { ...opt, as }))) { writeFileSync(join(out, f), svg); console.log(`${join(out, f)}  ${Math.round(svg.length / 1024)} KB`); }
}
if (import.meta.main ?? process.argv[1]?.endsWith('cli.mjs')) main().catch((err) => { console.error('commitfolk: ' + err.message); process.exit(1); });
