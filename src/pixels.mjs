/** A 5 x 7 alphabet for names. Lower case is worked as capitals. */
const F = {
  A: '.xxx./x...x/x...x/xxxxx/x...x/x...x/x...x', B: 'xxxx./x...x/x...x/xxxx./x...x/x...x/xxxx.', C: '.xxxx/x..../x..../x..../x..../x..../.xxxx', D: 'xxxx./x...x/x...x/x...x/x...x/x...x/xxxx.', E: 'xxxxx/x..../x..../xxxx./x..../x..../xxxxx', F: 'xxxxx/x..../x..../xxxx./x..../x..../x....', G: '.xxxx/x..../x..../x..xx/x...x/x...x/.xxxx', H: 'x...x/x...x/x...x/xxxxx/x...x/x...x/x...x', I: 'xxx/.x./.x./.x./.x./.x./xxx', J: '..xxx/...x./...x./...x./...x./x..x./.xx..', K: 'x...x/x..x./x.x../xx.../x.x../x..x./x...x', L: 'x..../x..../x..../x..../x..../x..../xxxxx', M: 'x...x/xx.xx/x.x.x/x.x.x/x...x/x...x/x...x', N: 'x...x/xx..x/xx..x/x.x.x/x..xx/x..xx/x...x', O: '.xxx./x...x/x...x/x...x/x...x/x...x/.xxx.', P: 'xxxx./x...x/x...x/xxxx./x..../x..../x....', Q: '.xxx./x...x/x...x/x...x/x.x.x/x..x./.xx.x', R: 'xxxx./x...x/x...x/xxxx./x.x../x..x./x...x', S: '.xxxx/x..../x..../.xxx./....x/....x/xxxx.', T: 'xxxxx/..x../..x../..x../..x../..x../..x..', U: 'x...x/x...x/x...x/x...x/x...x/x...x/.xxx.', V: 'x...x/x...x/x...x/x...x/x...x/.x.x./..x..', W: 'x...x/x...x/x...x/x.x.x/x.x.x/xx.xx/x...x', X: 'x...x/x...x/.x.x./..x../.x.x./x...x/x...x', Y: 'x...x/x...x/.x.x./..x../..x../..x../..x..', Z: 'xxxxx/....x/...x./..x../.x.../x..../xxxxx',
  0: '.xxx./x...x/x..xx/x.x.x/xx..x/x...x/.xxx.', 1: '.x./xx./.x./.x./.x./.x./xxx', 2: '.xxx./x...x/....x/..xx./.x.../x..../xxxxx', 3: 'xxxx./....x/....x/.xxx./....x/....x/xxxx.', 4: 'x..x./x..x./x..x./xxxxx/...x./...x./...x.', 5: 'xxxxx/x..../xxxx./....x/....x/x...x/.xxx.', 6: '.xxx./x..../x..../xxxx./x...x/x...x/.xxx.', 7: 'xxxxx/....x/...x./..x../..x../..x../..x..', 8: '.xxx./x...x/x...x/.xxx./x...x/x...x/.xxx.', 9: '.xxx./x...x/x...x/.xxxx/....x/....x/.xxx.',
  '-': '.../.../.../xxx/.../.../...', _: '..../..../..../..../..../..../xxxx', '.': './././././x/x', ' ': '.../.../.../.../.../.../...',
};
export function pixels(name) {
  const chars = [...String(name).toUpperCase()].filter((c) => F[c]);
  if (!chars.length) throw new Error(`the name "${name}" has no letters this alphabet can draw (A-Z, 0-9, - _ .)`);
  const rows = Array.from({ length: 7 }, (_, r) => chars.map((c) => F[c].split('/')[r]).join('.'));
  rows.letter = chars.flatMap((c, i) => Array(F[c].split('/')[0].length + 1).fill(i));
  return rows;
}
