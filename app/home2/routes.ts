/* Where the ribbon runs on /home2. Every route is a list of corners measured from the real page,
   so the ribbon always fits the layout. Corners are drawn as true, evenly nested curves. */

type Corner = [x: number, y: number, radius?: number];
export type Stripe = { id: string; color: number; width: number; round: boolean; d: string };
type Box = { l: number; r: number; t: number; b: number; cx: number; cy: number; w: number };

/** Turns a list of corners into an SVG path with round corners. */
function trace(corners: Corner[]) {
  const n = (v: number) => Math.round(v * 100) / 100;
  let d = `M${n(corners[0][0])} ${n(corners[0][1])}`;
  for (let i = 1; i < corners.length - 1; i++) {
    const [px, py] = corners[i - 1];
    const [x, y, r = 0] = corners[i];
    const [nx, ny] = corners[i + 1];
    const a = [Math.sign(x - px), Math.sign(y - py)];
    const b = [Math.sign(nx - x), Math.sign(ny - y)];
    const turn = a[0] * b[1] - a[1] * b[0];
    if (!r || !turn) d += `L${n(x)} ${n(y)}`;
    else d += `L${n(x - a[0] * r)} ${n(y - a[1] * r)}A${n(r)} ${n(r)} 0 0 ${turn > 0 ? 1 : 0} ${n(x + b[0] * r)} ${n(y + b[1] * r)}`;
  }
  const [x, y] = corners[corners.length - 1];
  return `${d}L${n(x)} ${n(y)}`;
}

/** Moves a route sideways, so four stripes run next to each other and their curves share one centre. */
function shift(route: Corner[], o: number): Corner[] {
  const dir = (i: number) => [Math.sign(route[i + 1][0] - route[i][0]), Math.sign(route[i + 1][1] - route[i][1])];
  return route.map(([x, y, r = 0], i) => {
    const a = dir(Math.max(0, i - 1));
    const b = dir(Math.min(route.length - 2, i));
    if (i === 0 || i === route.length - 1) return [x - a[1] * o, y + a[0] * o];
    const turn = a[0] * b[1] - a[1] * b[0];
    return [x - (a[1] + b[1]) * o, y + (a[0] + b[0]) * o, r - turn * o];
  });
}

const STRIPES = [0, 1, 2, 3];
const offset = (k: number, s: number) => (k - 1.5) * s;

const ribbon = (id: string, route: Corner[], s: number): Stripe[] =>
  STRIPES.map((k) => ({ id: id + k, color: 3 - k, width: s + 0.6, round: false, d: trace(shift(route, offset(k, s))) }));

/** The symbol of each service, drawn with one line. (x, t) is the top centre, `a` is the size. */
const SYMBOLS: { enter: (a: number) => number; draw: (x: number, t: number, a: number) => Corner[] }[] = [
  {
    // software: modules inside modules
    enter: () => 0,
    draw: (x, t, a) => {
      const h = a / 2, g = a * 0.25, b = t + a, r = a * 0.13;
      return [[x, t, r], [x + h, t, r], [x + h, b, r], [x - h, b, r], [x - h, t + g, r], [x + h - g, t + g, r], [x + h - g, b - g, r], [x - h + g, b - g, r], [x - h + g, t + g * 2, r * 0.7], [x + g * 0.2, t + g * 2]];
    },
  },
  {
    // website: a browser window
    enter: () => 0,
    draw: (x, t, a) => {
      const h = a / 2, b = t + a, r = a * 0.13;
      return [[x, t, 0], [x + h, t, r], [x + h, b, r], [x - h, b, r], [x - h, t, r], [x + h, t, r], [x + h, t + a * 0.32, 0], [x - h, t + a * 0.32]];
    },
  },
  {
    // growth: steps that climb inside a chart
    enter: () => 0,
    draw: (x, t, a) => {
      const h = a / 2, b = t + a, w = a / 3, r = a * 0.13, k = a * 0.05, top = t + a * 0.06, tip = a * 0.17;
      return [[x, t, r], [x - h, t, r], [x - h, b, r], [x - h + w, b, k], [x - h + w, b - w * 0.9, k], [x + h - w, b - w * 0.9, k], [x + h - w, b - w * 1.8, k], [x + h, b - w * 1.8, k], [x + h, top], [x + h - tip, top + tip], [x + h, top], [x + h + tip, top + tip]];
    },
  },
  {
    // automation: one loop that connects four points
    enter: (a) => -a * 0.17,
    draw: (x, t, a) => {
      const h = a / 2, u = a * 0.17, y = t + h, b = t + a, r = a * 0.15;
      return [[x - u, b, r], [x - h, b, r], [x - h, y + u, r], [x + h, y + u, r], [x + h, b, r], [x + u, b, r], [x + u, t, r], [x + h, t, r], [x + h, y - u, r], [x - h, y - u, r], [x - h, t, r], [x - u, t]];
    },
  },
];

export function buildRoutes(main: HTMLElement): Stripe[] {
  const W = main.clientWidth;
  const origin = main.getBoundingClientRect();
  const find = (name: string): Box[] =>
    [...main.querySelectorAll<HTMLElement>(`[data-way="${name}"]`)].map((el) => {
      const r = el.getBoundingClientRect();
      const l = r.left - origin.left;
      const t = r.top - origin.top;
      return { l, t, r: l + r.width, b: t + r.height, cx: l + r.width / 2, cy: t + r.height / 2, w: r.width };
    });
  const [art] = find("art");
  const [split] = find("split");
  const icons = find("icon");
  const stops = find("stop");
  const [photo] = find("photo");
  const [form] = find("form");
  if (!art || !split || icons.length < 4 || stops.length < 4 || !photo || !form) return [];

  const wide = window.matchMedia("(min-width: 1024px)").matches; // same as home2.module.css
  const s = wide ? Math.min(26, W * 0.0165) : W >= 700 ? 16 : 11;
  const T = s * 4;
  const out: Stripe[] = [];

  // 1. Opening: in from the right, then one big wave
  const x1 = art.l + T / 2;
  const x3 = art.r - T / 2;
  const x2 = (x1 + x3) / 2;
  const top = art.t + T / 2;
  const inner = top + T * 1.3;
  const low = art.b - T / 2;
  const R = Math.min((x2 - x1) / 2, (low - inner) / 2);
  const wave: Corner[] = [[W + T, top], [x1, top, R], [x1, low, R], [x2, low, R], [x2, inner, R], [x3, inner, R]];

  if (wide) {
    // 2. Down beside the numbers, to the middle, then one stripe goes to each service
    const line = split.t + T / 2;
    const common: Corner[] = [...wave, [x3, line, R], [split.cx, line, T], [split.cx, split.b]];
    const fork = split.t + T * 2.1;
    STRIPES.forEach((k) => {
      const col = 3 - k;
      const icon = icons[col];
      const outer = col === 0 || col === 3;
      const x = split.cx - offset(k, s);
      const y = fork + (outer ? 0 : s);
      const to = icon.cx + SYMBOLS[col].enter(icon.w);
      const path = shift(common, offset(k, s)).slice(0, -1);
      path.push([x, y, s * (outer ? 1.6 : 2.6)], [to, y, s * 2.2], ...SYMBOLS[col].draw(icon.cx, icon.t, icon.w));
      out.push({ id: "main" + k, color: col, width: s + 0.6, round: true, d: trace(path) });
    });
  } else {
    out.push(...ribbon("main", [...wave, [x3, low, R], [W + T, low]], s));
    icons.forEach((icon, col) => {
      const x = icon.cx + SYMBOLS[col].enter(icon.w);
      const y = icon.t - icon.w * 0.42;
      out.push({ id: "service" + col, color: col, width: icon.w * 0.125, round: true, d: trace([[icon.cx > W / 2 ? W + s : -s, y], [x, y, icon.w * 0.2], ...SYMBOLS[col].draw(icon.cx, icon.t, icon.w)]) });
    });
  }

  // 3. Process: a line with four stops
  const p = s * 0.72;
  if (wide) {
    const route: Corner[] = [[-T, stops[0].cy]];
    for (let i = 0; i < 3; i++) {
      const x = stops[i + 1].l - p * 4.8;
      const r = (stops[i].cy - stops[i + 1].cy) / 2;
      route.push([x, stops[i].cy, r], [x, stops[i + 1].cy, r]);
    }
    out.push(...ribbon("process", [...route, [W + T, stops[3].cy]], p));
  } else {
    const x = stops[0].cx;
    const [end] = find("end");
    out.push(...ribbon("process", [[-T, end.t + p * 2], [x, end.t + p * 2, p * 3.4], [x, end.b - p * 2, p * 3.4], [-T, end.b - p * 2]], p));
  }

  // 4. Around the founder's photo, and into the contact form
  const gap = wide ? 74 : 44;
  const big = wide ? 150 : 60;
  out.push(...ribbon("founder", [[W + T, photo.t - gap], [photo.cx, photo.t - gap, big], [photo.cx, photo.b + gap, big], [W + T, photo.b + gap]], s));
  out.push(...ribbon("contact", [[wide ? -T : W + T, form.t - gap], [form.cx, form.t - gap, wide ? 110 : 50], [form.cx, form.t + 60]], s));
  return out;
}
