/* eslint-disable */
/* The drawing of the page that does not exist: 4, 0 and 4 as pieces on a plate, the middle one loose. */
import { at, slab, shade, m, ln, R, svg, K, DG, W, S, Y } from './kit.js';

const FOUR = 'M76 24L28 92H96M76 58V130', ZERO = 'M60 24C28 24 28 128 60 128S92 24 60 24Z';
const piece = (u, d, c, z = 0) => slab(u, -76, z, 122, 152, 34, 26, c, ln(d, K, 15));

export const missing = (() => {
  at(330, 290);
  return svg(660, 560, shade(-240, -130, -44, 500, 280, 40, .3)
    + slab(-246, -126, -34, 492, 252, 26, 40, DG, R(16, 16, 460, 220, 28, 'none', 'stroke="#ffffff33" stroke-width="2" stroke-dasharray="3 12" stroke-linecap="round"') + R(178, 42, 136, 166, 30, '#0a3528'))
    + piece(-208, FOUR, W) + m('bobA', piece(-61, ZERO, Y, 22), [0, 0, -20], 0, 5) + piece(86, FOUR, S), 'xhero');
})();
