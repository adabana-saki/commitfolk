import { S, each, rect, path, circle, tools } from '../lib.mjs';
const W = '#f6f2e6', D = 'stroke-dasharray="3 1.500" stroke-linecap="round"';
export default {
  id: 'sashiko', name: 'Sashiko stitching', place: 'Japan', made: 'sashiko-stitched', unit: '1 motif', zero: 'just the chalk mark',
  ink: W, plate: '#22355f',
  about: 'Running stitch in white cotton on indigo cloth, once used to mend and warm work clothes. More work means more passes of the needle through the same square.',
  defs: (p) => `<pattern id="${p}c" width="3.400" height="3.400" patternUnits="userSpaceOnUse">${rect(0, 0, 3.4, 3.4, '#22355f')}<path d="M0 .500H3.400M.500 0V3.400" stroke="#2c4274" stroke-width=".6"/></pattern>`,
  ground: (x, y, w, h, p) => rect(x, y, w, h, `url(#${p}c)`),
  days(g) {
    let a = '', dots = '';
    each(g, (d, x, y) => {
      const c = x + 8.5, m = y + 8.5;
      if (!d.v) { dots += `M${c - 1} ${m}h2M${c} ${m - 1}v2`; return; }
      if (d.v === 1) a += `M${c} ${y + 4}V${y + 13}M${x + 4} ${m}H${x + 13}`;
      if (d.v >= 2) a += `M${c} ${y + 0.5}L${x + 16.5} ${m}L${c} ${y + 16.5}L${x + 0.5} ${m}Z`;
      if (d.v >= 3) a += `M${c} ${y + 0.5}V${y + 16.5}M${x + 0.5} ${m}H${x + 16.5}`;
      if (d.v === 4) a += `M${x + 1} ${y + 1}L${x + 16} ${y + 16}M${x + 16} ${y + 1}L${x + 1} ${y + 16}M${c} ${m - 4}L${c + 4} ${m}L${c} ${m + 4}L${c - 4} ${m}Z`;
    });
    return path(dots, 'none', '#7c90bf', 0.7) + path(a, 'none', W, 1.45, D);
  },
  band(x0, w) { let a = ''; for (let j = 0; j < 3; j++) for (let x = Math.floor(x0 / 34) * 34 - (j % 2 ? 17 : 0); x < x0 + w; x += 34) for (const r of [16, 11, 6]) a += `M${x + 17 - r} ${12 + j * 10.5}a${r} ${r * 0.72} 0 0 1 ${2 * r} 0`; return `<svg x="${x0}" y="0" width="${w}" height="34" viewBox="${x0} 0 ${w} 34">${path(a, 'none', W, 1.3, D)}</svg>`; },
  tool: () => tools.needle(W),
};
