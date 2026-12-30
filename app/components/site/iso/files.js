/* eslint-disable */
/* Every drawing is a small picture file: /art/scene-seo-1-a.svg, /art/mini-seo-0.svg, /art/hero-services.websites.svg */
import { scene, mini, pair } from './scenes.js';
import { HEROES } from './heroes.js';
import { TOPICS } from './topics.js';
import { DG, M, K } from './kit.js';
import { aud, five, learn, plain, ask } from './home.js';

const HOME = { aud, five, learn, plain: [plain], ask: [ask] };

const PLATE = { a: DG, b: M, c: K };
const CSS = `.m{animation:none var(--T) calc(var(--i)*1s) infinite both cubic-bezier(.3,0,.2,1)}.bobA{animation-name:b}@keyframes b{0%,100%{transform:none}50%{transform:translate(var(--x),var(--y))}}
.xb{animation-name:x;animation-timing-function:linear;animation-delay:calc(var(--i)*-1s)}@keyframes x{0%{transform:none;opacity:0}7%,92%{opacity:1}to{transform:translate(var(--x),var(--y));opacity:0}}
.scan{animation-name:s}@keyframes s{0%,100%{transform:none}50%{transform:translate(var(--x),var(--y))}}.led{animation-name:l}@keyframes l{0%,55%,100%{opacity:1}70%{opacity:.25}}
@media(prefers-reduced-motion:reduce){.m{animation:none!important}.xb{opacity:0}}`;

/** The frame fits around what is drawn. */
function fit(s, minW, minH, pad) {
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
  for (const x of s.matchAll(/<path d="M([-\d. L]+)Z" fill="url/g)) for (const p of x[1].split('L')) { const [u, v] = p.split(' ').map(Number); a = Math.min(a, u); c = Math.max(c, u); b = Math.min(b, v); d = Math.max(d, v); }
  // map pins, padlocks and the magnifier are drawn as lines, so they need room of their own
  if (/<ellipse/.test(s)) b -= 58; else if (/r="45"/.test(s)) b -= 48; else if (/a[\d.]+ [\d.]+ 0 0 1 [\d.]+ 0v/.test(s)) b -= 34;
  const w = Math.max(c - a + pad * 2, minW), h = Math.max(d - b + pad * 2, minH);
  return [(a + c - w) / 2, d + pad - h, w, h].map((n) => Math.round(n));
}

export function drawing(name) {
  let [, kind, key, n, c] = name.match(/^(scene|mini|pair)-([a-z]+)-(\d)(?:-([abc]))?\.svg$/) ?? [], s, box;
  if (kind) {
    if (!TOPICS.some(([k]) => k === key)) return null;
    s = { scene, mini, pair }[kind](key, +n, c && PLATE[c]);
    box = kind === 'mini' ? fit(s, 176, 150, 4) : fit(s, 440, kind === 'pair' ? 320 : 330, 8);
  } else if ((c = name.match(/^home-([a-z]+)-(\d)\.svg$/))) {
    s = HOME[c[1]]?.[+c[2]];
    if (!s) return null;
  } else {
    const h = name.match(/^hero-([a-z0-9.-]+)\.svg$/)?.[1];
    const make = h && HEROES[h === 'other' ? h : '/' + h.replaceAll('.', '/')];
    if (!make) return null;
    s = make();
    box = fit(s, 760, 560, 14);
  }
  const vb = box ? box.join(' ') : s.match(/viewBox="([^"]+)"/)[1], [, , w, h] = vb.split(' ');
  return s.replace(/^<svg[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}"><style>${CSS}</style>`);
}

const boxes = new Map();
/** Width and height of a drawing, so the page can keep its place before it loads. */
export function box(name) {
  if (!boxes.has(name)) { const s = drawing(name); if (!s) throw new Error('No drawing ' + name); boxes.set(name, s.match(/width="(\d+)" height="(\d+)"/).slice(1).map(Number)); }
  return boxes.get(name);
}
