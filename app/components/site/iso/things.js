/* eslint-disable */
/* The objects our drawings are made of. Each one stands on the ground (z = -8) around the point u, v. */
import { ICONS } from '../../art/icons.ts';
import { K, DG, M, Y, W, T, S, P, f1, slab, cyl, wall, onV, shade, R, C, ln, m, server, db, page, light } from './kit.js';

const G = '#8fae98', D2 = '#174a38', L2 = '#3f8a68';
export const pts = (...a) => 'M' + a.map((p) => P(...p).map(f1).join(' ')).join('L');
export const glyph = (n, x, y, s, c, w = 2) => { if (!ICONS[n]) throw new Error('No icon ' + n); return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${(s / 24).toFixed(3)})" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</g>`; };
export const tick = (x, y, k = 1, c = K, w = 7) => ln(`M${x} ${y}l${11 * k} ${11 * k} ${20 * k}-${22 * k}`, c, w);
export const man = (x, y, k, c) => C(x, y, 9 * k, c) + `<path d="M${x - 17 * k} ${y + 29 * k}a${17 * k} ${16 * k} 0 0 1 ${34 * k} 0z" fill="${c}"/>`;
export const base = (w, d, c = DG) => slab(-w / 2, -d / 2, -30, w, d, 22, 34, c, R(12, 12, w - 24, d - 24, 24, 'none', `stroke="${S}" stroke-opacity=".34" stroke-width="2" stroke-dasharray="3 10"`));
export const bob = (s, i = 0, z = 12) => m('bobA', s, [0, 0, -z], i, 5);
export const go = (s, u, v, i = 0, t = 7) => m('xb', s, [u, v, 0], i, t);
export const dot = (...a) => ln(pts(...a), Y, 5, 'stroke-dasharray="2 12"');

/* what a screen shows: 190 × 150 */
const dark = R(9, 9, 172, 132, 9, K) + R(24, 24, 58, 10, 5, Y), pale = R(9, 9, 172, 132, 9, T);
export const F = {
  list: dark + [0, 1, 2].map((i) => R(24, 46 + i * 29, 142, 22, 7, D2) + R(34, 54 + i * 29, [60, 42, 52][i], 6, 3, S) + R(128, 51 + i * 29, 28, 12, 6, i == 1 ? S : Y)).join(''),
  bars: dark + [32, 50, 40, 66, 82].map((h, i) => R(28 + i * 28, 130 - h, 18, h, 5, i == 4 ? Y : i % 2 ? S : L2)).join(''),
  line: dark + R(24, 44, 142, 84, 8, D2) + ln('M34 112l26-22 22 10 28-34 20 10 24-22', Y, 6) + C(154, 54, 6, W),
  form: dark + [0, 1].map((i) => R(24, 44 + i * 28, 142, 20, 6, D2) + R(33, 51 + i * 28, [48, 70][i], 6, 3, S)).join('') + R(24, 104, 72, 24, 12, Y) + ln('M48 116h22m-8-7l8 7-8 7', K, 4),
  table: dark + [0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => R(24 + c * 49, 44 + r * 22, 44, 17, 4, r ? (c == 1 && r == 2 ? Y : D2) : L2)).join('')).join(''),
  cards: dark + [0, 1, 2, 3].map((i) => R(24 + (i % 2) * 73, 44 + (i >> 1) * 43, 68, 38, 7, [D2, S, Y, D2][i]) + R(32 + (i % 2) * 73, 53 + (i >> 1) * 43, 34, 6, 3, i % 3 ? DG : S)).join(''),
  code: R(9, 9, 172, 132, 9, K) + [0, 1, 2, 3, 4, 5].map((i) => R([24, 40, 40, 56, 40, 24][i], 24 + i * 19, [74, 48, 96, 42, 66, 38][i], 8, 4, i % 3 == 1 ? Y : S)).join(''),
  map: pale + ln('M20 96l50-28 40 22 62-34M64 132l14-62-10-52M126 132l-14-46 22-68', W, 9) + `<path d="M112 34a23 23 0 0 1 23 23c0 17-23 37-23 37s-23-20-23-37a23 23 0 0 1 23-23z" fill="${M}"/>` + C(112, 57, 9, W),
  cal: R(9, 9, 172, 132, 9, W) + R(9, 9, 172, 32, 9, Y) + [...Array(15)].map((_, i) => R(24 + (i % 5) * 29, 54 + (i / 5 | 0) * 28, 22, 20, 5, [3, 7, 8].includes(i) ? M : T)).join(''),
  chat: R(9, 9, 172, 132, 9, K) + R(24, 24, 92, 30, 13, D2) + R(36, 36, 58, 7, 3.5, S) + R(70, 62, 96, 34, 13, Y) + R(83, 71, 66, 6, 3, K) + R(83, 82, 44, 6, 3, K) + R(24, 104, 70, 26, 13, D2) + [0, 1, 2].map((i) => C(44 + i * 15, 117, 4, S)).join(''),
  shop: pale + [0, 1, 2].map((i) => R(20 + i * 52, 22, 46, 62, 8, W) + [C(43, 47, 14, M), R(84, 34, 22, 26, 6, K), `<path d="M133 60l14-26 14 26z" fill="${M}"/>`][i] + R(28 + i * 52, 70, 28, 6, 3, G)).join('') + R(20, 98, 62, 8, 4, M) + R(20, 114, 40, 7, 3.5, G) + R(112, 96, 60, 30, 15, Y) + tick(130, 110, .7, K, 5),
  play: R(9, 9, 172, 132, 9, DG) + `<path d="M9 141v-40l44-36 38 34 30-22 60 46v18z" fill="${M}"/>` + C(95, 72, 30, Y) + `<path d="M86 56l26 16-26 16z" fill="${K}"/>`,
  image: R(9, 9, 172, 132, 9, S) + C(138, 48, 17, Y) + `<path d="M9 130l54-66 34 40 24-26 60 56v7H9z" fill="${M}"/><path d="M9 141v-20l40-24 50 44z" fill="${DG}"/>`,
  results: pale + R(20, 20, 150, 26, 13, W, `stroke="${M}" stroke-width="3"`) + `<circle cx="36" cy="32" r="6" fill="none" stroke="${M}" stroke-width="3.500"/>` + R(52, 29, 64, 7, 3.5, K) + [0, 1, 2].map((i) => R(20, 56 + i * 26, 150, 21, 6, i ? W : Y) + R(30, 63 + i * 26, [84, 62, 74][i], 7, 3.5, i ? G : K)).join(''),
  text: R(9, 9, 172, 132, 9, W) + R(24, 26, 96, 14, 7, K) + [0, 1, 2, 3, 4].map((i) => R(24, 54 + i * 15, [138, 122, 134, 100, 64][i], 7, 3.5, '#a9c3ae')).join(''),
  checks: dark + [0, 1, 2].map((i) => R(24, 46 + i * 29, 22, 22, 6, i == 2 ? D2 : Y) + (i == 2 ? '' : tick(28, 57 + i * 29, .65, K, 4)) + R(56, 53 + i * 29, [98, 74, 88][i], 8, 4, S)).join(''),
  web: R(9, 9, 172, 132, 9, W) + R(9, 9, 172, 24, 9, T) + [0, 1, 2].map((i) => C(22 + i * 12, 21, 4, i ? G : M)).join('') + R(22, 48, 76, 11, 5.5, K) + R(22, 66, 58, 11, 5.5, K) + R(22, 86, 66, 6, 3, G) + R(22, 104, 50, 20, 10, Y) + R(110, 44, 60, 82, 10, S) + C(140, 72, 13, Y) + `<path d="M110 118l20-24 14 14 10-10 16 18v2a8 8 0 0 1-8 8h-44a8 8 0 0 1-8-8z" fill="${M}"/>`,
  dial: R(9, 9, 172, 132, 9, K) + `<path d="M42 106a53 53 0 0 1 106 0" fill="none" stroke="${D2}" stroke-width="16" stroke-linecap="round"/><path d="M42 106a53 53 0 0 1 80-46" fill="none" stroke="${Y}" stroke-width="16" stroke-linecap="round"/>` + ln('M95 106l22-32', W, 7) + C(95, 106, 9, W),
  board: dark + [0, 1, 2].map((c) => R(24 + c * 49, 44, 44, 84, 7, D2) + [...Array([3, 2, 1][c])].map((_, r) => R(29 + c * 49, 50 + r * 25, 34, 19, 5, c == 2 ? Y : r % 2 ? S : W)).join('')).join(''),
  rules: dark + [0, 1, 2].map((i) => R(24, 53 + i * 28, [66, 52, 74][i], 8, 4, S) + R(130, 47 + i * 28, 36, 20, 10, i == 1 ? D2 : Y) + C(i == 1 ? 140 : 156, 57 + i * 28, 7, i == 1 ? S : K)).join(''),
  split: R(9, 9, 172, 132, 9, W) + R(20, 22, 70, 106, 9, T) + R(100, 22, 70, 106, 9, Y) + R(30, 34, 44, 9, 4.5, M) + R(30, 52, 50, 6, 3, G) + R(30, 104, 40, 14, 7, G) + R(110, 34, 44, 9, 4.5, K) + R(110, 52, 50, 32, 6, K) + R(110, 100, 50, 18, 9, K),
  net: R(9, 9, 172, 132, 9, K) + ln('M50 46l46 30 46-34M96 76l-42 36M96 76l48 34', S, 5) + [[50, 46, S], [142, 42, W], [54, 112, W], [144, 110, S]].map(([x, y, c]) => C(x, y, 13, c)).join('') + C(96, 76, 20, Y) + tick(86, 77, .7, K, 5),
  type: R(9, 9, 172, 132, 9, W) + `<text x="24" y="86" font-size="72" font-weight="700" fill="${K}" font-family="Plus Jakarta Sans,Arial,sans-serif" letter-spacing="-3">Aa</text>` + [K, M, Y, S].map((c, i) => R(24 + i * 36, 102, 30, 24, 7, c)).join('') + R(128, 40, 40, 8, 4, G) + R(128, 56, 28, 8, 4, G),
  money: dark + [0, 1, 2].map((i) => R(24, 50 + i * 21, [70, 56, 64][i], 7, 3.5, S) + R(136, 50 + i * 21, 30, 7, 3.5, L2)).join('') + R(24, 110, 142, 20, 7, Y) + R(34, 117, 46, 6, 3, K) + R(130, 117, 28, 6, 3, K),
  user: dark + R(24, 44, 56, 84, 8, D2) + man(52, 74, 1.1, Y) + [0, 1, 2, 3].map((i) => R(92, 50 + i * 21, [70, 50, 62, 40][i], 8, 4, i ? L2 : S)).join(''),
};

export const scr = (f, u = -112, v = -92, c = W, z = -8) => wall(u, v, z, 190, 150, 13, 14, c, F[f]);
export const phone = (f, u, v, c = K) => wall(u - 52, v, -8, 104, 178, 13, 20, c, R(8, 8, 88, 162, 14, c == K ? T : K) + f);
/* small phone screens, 104 × 178 */
const P1 = (a, b) => R(20, 24, 42, 9, 4.5, a) + b;
export const PF = {
  list: P1(Y, [0, 1, 2].map((i) => R(20, 46 + i * 30, 64, 23, 7, D2) + R(28, 54 + i * 30, [34, 26, 40][i], 6, 3, S)).join('') + R(20, 140, 64, 20, 10, Y)),
  chat: R(18, 24, 48, 24, 10, W) + R(26, 33, 30, 5, 2.5, G) + R(32, 58, 54, 32, 10, M) + R(40, 67, 38, 5, 2.5, W) + R(40, 77, 26, 5, 2.5, S) + R(18, 100, 48, 24, 10, W) + [0, 1, 2].map((i) => C(31 + i * 11, 112, 3, M)).join('') + R(18, 138, 68, 20, 10, Y),
  map: ln('M14 64l28-16 46 22M34 134l8-24 46-20M42 50v58', W, 7) + `<path d="M52 62a21 21 0 0 1 21 21c0 15-21 34-21 34s-21-19-21-34a21 21 0 0 1 21-21z" fill="${M}"/>` + C(52, 83, 8, W) + R(18, 136, 68, 24, 9, K) + tick(26, 148, .5, Y, 4),
  shop: R(18, 22, 68, 70, 10, W) + C(52, 54, 20, M) + R(18, 102, 50, 8, 4, K) + R(18, 118, 32, 7, 3.5, G) + R(18, 136, 68, 24, 12, Y) + tick(42, 147, .6, K, 5),
  user: R(8, 8, 88, 56, 14, Y) + man(52, 24, .9, K) + [0, 1].map((i) => R(20, 78 + i * 20, [62, 46][i], 8, 4, M)).join('') + R(20, 132, 64, 26, 13, K),
  wire: ln('M20 24h64v44H20zM20 24l64 44M84 24L20 68', L2, 3) + [0, 1, 2].map((i) => R(20, 82 + i * 16, [64, 50, 58][i], 7, 3.5, 'none', `stroke="${L2}" stroke-width="2.500"`)).join('') + R(20, 138, 64, 20, 10, 'none', `stroke="${L2}" stroke-width="3"`),
};

const face = (c, h) => (light(c) ? h : W);
/* a solid tile with one sign on top */
export const tile = (g, u, v, c = Y, h = 26, w = 88) => slab(u - w / 2, v - w / 2, -8, w, w, h, 20, c, glyph(g, w * .2, w * .2, w * .6, light(c) ? K : Y, 2.3));
export const coin = (g, u, v, c = Y, h = 24, r = 46) => cyl(u, v, -8, r, h, c, glyph(g, r * .46, r * .46, r * 1.08, light(c) ? K : Y, 2.4));
/* the same sign on an upright plate */
export const sign = (g, u, v, c = Y, s = 104) => wall(u - s / 2, v - 8, -8, s, s, 16, 24, c, glyph(g, s * .2, s * .2, s * .6, light(c) ? K : Y, 2.1));
export const one = (u, v, c = Y, k, h = 28, r = 38) => cyl(u, v, -8, r, h, c, man(r, r * .72, r * .026, k || (light(c) ? K : Y)));
export const doc = (u, v, c = W, z = -8, h = 12) => slab(u - 42, v - 52, z, 84, 104, h, 12, c, R(14, 16, 46, 9, 4.5, light(c) ? M : Y) + [0, 1, 2, 3].map((i) => R(14, 36 + i * 14, [56, 44, 52, 30][i], 6, 3, light(c) ? G : S)).join(''));
export const docs = (u, v, c = Y) => doc(u, v, W) + doc(u, v, S, 6) + bob(doc(u, v, c, 20), 0, 10);
export const mail = (u, v, c = Y, z = -8) => slab(u - 48, v - 34, z, 96, 68, 13, 10, c, ln('M9 12L48 42 87 12', light(c) ? K : Y, 5.5));
export const box = (u, v, c = W, s = 66, h = 56, z = -8) => slab(u - s / 2, v - s / 2, z, s, s, h, 8, c, R(s / 2 - 6, 0, 12, s, 0, light(c) ? (c == Y ? K : M) : Y));
export const coins = (u, v, n = 3, c = Y) => [...Array(n)].map((_, i) => cyl(u, v, -8 + i * 17, 34, 14, i % 2 ? W : c, C(34, 34, 21, 'none', `stroke="${light(c) ? K : W}" stroke-width="5"`))).join('');
export const card = (u, v, c = K, z = -8) => slab(u - 66, v - 42, z, 132, 84, 12, 12, c, R(0, 16, 132, 15, 0, light(c) ? M : L2) + R(14, 46, 28, 20, 5, Y) + R(74, 56, 42, 8, 4, light(c) ? K : W));
export const shop = (u, v, c = W, a = M) => slab(u - 46, v - 40, -8, 92, 80, 48, 12, c) + onV(u - 46, v + 40, 40, R(12, 16, 26, 20, 4, T) + R(54, 12, 24, 34, 4, a)) + slab(u - 54, v - 48, 40, 108, 96, 13, 12, a, [0, 1, 2].map((i) => R(13 + i * 30, 0, 15, 96, 0, c)).join(''));
export const truck = (u, v, c = W, a = Y) => slab(u - 74, v - 32, 6, 92, 64, 60, 10, c, R(12, 12, 68, 40, 7, T)) + slab(u + 22, v - 28, 6, 46, 56, 42, 10, a) + onV(u + 22, v + 28, 48, R(11, 8, 24, 15, 4, K)) + [-52, -8, 40].map((d) => onV(u + d, v + 32, 14, C(8, 0, 12, K) + C(8, 0, 5, W))).join('');
export const srv = (u, v, n = 3, c = W) => server(u - 50, v - 44, -8, 100, 88, n, c, light(c) ? M : Y);
export const data = (u, v, n = 3, c = W, c2 = S) => db(u, v, -8, 46, n, c, c2);
export const steps3 = (u, v, n = 4, w = 52) => [...Array(n)].map((_, i) => slab(u + (i - n / 2) * (w + 4), v - 46, -8, w, 92, 24 + i * 28, 12, [W, S, L2, Y, W][i + (5 - n > 1 ? 0 : 0)], i == n - 1 ? tick(w / 2 - 14, 46, 1, K, 8) : '')).join('');
export const target = (u, v) => cyl(u, v, -8, 104, 18, W) + cyl(u, v, 10, 76, 18, M) + cyl(u, v, 28, 48, 18, W) + bob(cyl(u, v, 46, 24, 24, Y, C(24, 24, 9, K)), 0, 14);
export const flag = (u, v, z = -8, h = 96, c = Y) => { const [x, y] = P(u, v, z); return ln(`M${f1(x)} ${f1(y)}v-${h}`, W, 7) + `<path d="M${f1(x + 3)} ${f1(y - h)}l52 16-52 20z" fill="${c}"/>`; };
export const lens = (u, v, z = 74) => { const [x, y] = P(u, v, z); return m('scan', `<g transform="translate(${f1(x)} ${f1(y)})"><path d="M34 32l32 34" stroke="${K}" stroke-width="15" stroke-linecap="round"/><circle r="45" fill="${Y}" fill-opacity=".5" stroke="${K}" stroke-width="10"/></g>`, [-54, 30, 0], 0, 7); };
export const clock = (u, v, c = W, h = 28, r = 58) => cyl(u, v, -8, r, h, c, C(r, r, r - 13, 'none', `stroke="${light(c) ? M : S}" stroke-width="6"`) + ln(`M${r} ${r * .52}V${r}l${r * .34} ${r * .2}`, light(c) ? K : Y, 8));
export const cal = (u, v, c = W) => slab(u - 62, v - 56, -8, 124, 112, 22, 16, c, R(0, 0, 124, 30, 14, Y) + [...Array(12)].map((_, i) => R(14 + (i % 4) * 25, 42 + (i / 4 | 0) * 21, 18, 14, 4, [2, 5, 6].includes(i) ? M : T)).join(''));
export const tower = (u, v, w, d, h, c = W) => slab(u - w / 2, v - d / 2, -8, w, d, h, 8, c) + onV(u - w / 2, v + d / 2, h - 8, [...Array(Math.max(1, Math.floor((h - 16) / 22)))].map((_, r) => [0, 1, 2].map((k) => R(10 + k * (w - 20) / 3, 12 + r * 22, (w - 20) / 3 - 7, 11, 3, light(c) ? (r % 3 == 1 && k == 1 ? Y : L2) : r % 2 == k % 2 ? Y : S)).join('')).join(''));
export const lock = (u, v, c = Y, k = 1) => slab(u - 50 * k, v - 30 * k, -8, 100 * k, 60 * k, 60 * k, 18 * k, c) + onV(u - 50 * k, v + 30 * k, 60 * k - 8, C(50 * k, 26 * k, 9 * k, light(c) ? K : Y) + R(46 * k, 28 * k, 8 * k, 20 * k, 4 * k, light(c) ? K : Y)) + onV(u - 28 * k, v, 60 * k + 26 * k - 8, ln(`M6 ${34 * k}V${2}a${22 * k} ${22 * k} 0 0 1 ${44 * k} 0v${34 * k - 2}`, W, 12 * k));
export const pin = (u, v, c = Y, k = 1) => { const [x, y] = P(u, v, -7); return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${13 * k}" ry="${7 * k}" fill="#04130d" opacity=".25"/>` + bob(`<path transform="translate(${f1(x)} ${f1(y)}) scale(${k})" d="M0 0c-24-26-34-40-34-57a34 34 0 0 1 68 0C34-40 24-26 0 0z" fill="${c}"/><circle cx="${f1(x)}" cy="${f1(y - 57 * k)}" r="${13 * k}" fill="${light(c) ? K : W}"/>`, 0, 10); };
export const chip = (u, v, k = 1) => { const w = 116 * k; let s = ''; for (let i = 0; i < 4; i++) s += slab(u - w / 2 + 12 * k + i * 25 * k, v - w / 2 - 14 * k, -4, 12 * k, w + 28 * k, 8, 3, S) ; for (let i = 0; i < 4; i++) s += slab(u - w / 2 - 14 * k, v - w / 2 + 12 * k + i * 25 * k, -4, w + 28 * k, 12 * k, 8, 3, S); return s + slab(u - w / 2, v - w / 2, -8, w, w, 40 * k, 20 * k, K, R(16 * k, 16 * k, w - 32 * k, w - 32 * k, 13 * k, D2) + `<text x="${w / 2}" y="${w / 2 + 17 * k}" text-anchor="middle" font-weight="700" font-size="${48 * k}" fill="${Y}" font-family="Plus Jakarta Sans,Arial,sans-serif">AI</text>`); };
export const bubble = (u, v, c = Y, z = -8, f = 0) => slab(u - 62, v - 40, z, 124, 80, 24, 24, c, f == 1 ? glyph('Quote', 38, 18, 46, light(c) ? K : Y, 2.4) : f == 2 ? `<text x="62" y="58" text-anchor="middle" font-size="56" font-weight="700" fill="${light(c) ? K : Y}" font-family="Plus Jakarta Sans,Arial,sans-serif">?</text>` : f == 3 ? [0, 1, 2].map((i) => C(36 + i * 26, 40, 8, light(c) ? K : Y)).join('') : R(24, 24, 74, 9, 4.5, light(c) ? K : Y) + R(24, 44, 50, 9, 4.5, light(c) ? M : S)) + slab(u - 44, v + 34, z, 26, 22, 24, 6, c);
export const funnel = (u, v) => cyl(u, v, -8, 24, 34, Y, '') + cyl(u, v, 26, 46, 24, M, '') + cyl(u, v, 50, 70, 24, S, '') + cyl(u, v, 74, 96, 22, W, C(96, 96, 78, DG) + [[70, 74, Y], [112, 66, W], [96, 116, S], [130, 106, Y]].map(([x, y, c]) => C(x, y, 13, c)).join(''));
export const scale = (u, v, a, b) => cyl(u, v, -8, 40, 14, W) + slab(u - 9, v - 9, 6, 18, 18, 112, 9, W) + slab(u - 118, v - 9, 112, 236, 18, 13, 9, Y) + slab(u - 128, v - 38, 26, 76, 76, 10, 20, S, a) + slab(u + 52, v - 38, 26, 76, 76, 10, 20, S, b) + [[-90, 0], [90, 0]].map(([d]) => ln(pts([u + d, v, 112], [u + d - 26, v, 38]) + pts([u + d, v, 112], [u + d + 26, v, 38]), W, 4)).join('');
export const chimney = (u, v, w = 150) => slab(u - w / 2, v - 48, -8, w, 96, 62, 10, W) + onV(u - w / 2, v + 48, 54, [0, 1, 2, 3].map((i) => R(12 + i * 34, 14, 22, 20, 4, i == 2 ? Y : L2)).join('')) + [0, 1].map((i) => cyl(u - w / 4 + i * 54, v - 14, 54, 17, 60 + i * 18, i ? S : M)).join('');
export const cross = (u, v, k = 1) => slab(u - 66 * k, v - 46 * k, -8, 132 * k, 92 * k, 84 * k, 12, W, R(12, 12, 132 * k - 24, 92 * k - 24, 10, T)) + onV(u - 66 * k, v + 46 * k, 84 * k - 8, R(46 * k, 14 * k, 40 * k, 40 * k, 8, M) + ln(`M${66 * k} ${22 * k}v${24 * k}M${54 * k} ${34 * k}h${24 * k}`, W, 7 * k) + R(12 * k, 20 * k, 22 * k, 16 * k, 4, S) + R(98 * k, 20 * k, 22 * k, 16 * k, 4, S) + R(54 * k, 62 * k, 24 * k, 22 * k, 3, DG));
export const camera = (u, v, c = K) => slab(u - 60, v - 26, -8, 120, 56, 72, 16, c) + slab(u - 24, v - 16, 64, 46, 34, 14, 8, Y) + onV(u - 60, v + 30, 64, C(60, 36, 30, W) + C(60, 36, 22, DG) + C(60, 36, 10, Y) + R(12, 10, 18, 9, 4.5, Y));
export const map = (u, v, w = 230, d = 190) => slab(u - w / 2, v - d / 2, -8, w, d, 12, 18, W, R(10, 10, w - 20, d - 20, 12, T) + ln(`M10 ${d * .62}L${w * .36} ${d * .4}L${w * .62} ${d * .66}L${w - 10} ${d * .36}M${w * .3} 10L${w * .36} ${d * .4}L${w * .28} ${d - 10}M${w * .7} 10L${w * .62} ${d * .66}L${w * .72} ${d - 10}`, W, 10));
export { page, onV, shade, G, D2, L2, face };
