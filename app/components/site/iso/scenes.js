/* eslint-disable */
/* Scenes: a ground plate, a screen, the object the text is about and a second one. */
import * as t from './things.js';
import { at, svg, K, DG, M, Y, W, S, T, cyl, slab, wall, m, C, R, ln } from './kit.js';
import { TOPICS } from './topics.js';

const by = Object.fromEntries(TOPICS.map((x) => [x[0], x]));
const get = (k) => by[k] ?? by.target;

/** The large picture of one point. n changes the arrangement, so neighbours do not look alike. */
export function scene(k, n = 0, c = DG, cls = 'pq') {
  const [, , f, a, b] = get(k);
  at(230, 232);
  const en = (i, s) => `<g class="en" style="--i:${i}">${s}</g>`;
  const s = n % 3 == 1
    ? t.base(330, 300, c) + en(0, t.scr(f, -140, -104)) + en(1, b(98, -66)) + en(2, a(-6, 74))
    : n % 3 == 2
      ? t.base(320, 300, c) + en(0, b(-96, -84)) + en(1, t.scr(f, -46, -116)) + en(2, a(-22, 62)) + t.dot([52, 60, -7], [120, 60, -7]) + en(3, t.bob(cyl(118, 60, -8, 17, 13, Y), 1, 7))
      : t.base(330, 300, c) + en(0, t.scr(f, -112, -114)) + en(1, b(-98, 70)) + en(2, a(66, 38));
  return svg(460, 400, s, cls, 'xMidYMid meet', '4 -4 452 420');
}

/** One object on a round plate, for rows, steps and links. */
export function mini(k, n = 0, c, cls = 'xi') {
  const [, , , a, b] = get(k), p = c ?? [M, DG, K][n % 3];
  at(110, 104);
  return svg(220, 190, cyl(0, 0, -26, 88, 18, p) + (n % 2 && n > 90 ? b : a)(0, 4), cls, 'xMidYMid meet', '16 -18 188 212');
}

/** Two objects, for bands and short texts. */
export function pair(k, n = 0, c = DG, cls = 'xi') {
  const [, , f, a, b] = get(k);
  at(230, 210);
  return svg(460, 380, t.base(350, 220, c) + t.scr(f, -150, -76) + b(-112, 60) + a(84, 20) + t.dot([-60, 78, -7], [20, 78, -7]), cls, 'xMidYMid meet', '0 -6 460 366');
}

/** Finds the subject of a text. The title counts most. A subject is used once on a page as long as another one fits. */
export function pick(items, used = new Set()) {
  return items.map(({ title, text = '' }) => {
    const plain = (x) => (x ?? '').replace(/\]\([^)]*\)/g, ']');
    let best = 'target', top = -1;
    TOPICS.forEach(([k, re], i) => {
      const g = new RegExp(re.source, 'gi'), a = (plain(title).match(g) ?? []).length, b = (plain(text).match(g) ?? []).length;
      const score = k == 'target' ? 0 : Math.min(a, 2) * 5 + Math.min(b, 2) * 1.6 - i * .012 - (used.has(k) ? 7 : 0);
      if ((a || b || k == 'target') && score > top) { top = score; best = k; }
    });
    used.add(best);
    return best;
  });
}
