import { ICONS, type IconName } from "./icons";

/*
 * Parts for every drawing on the site: white screens, soft greens, one dark tile with a lime icon.
 * A drawing is plain SVG text. That keeps pages light, because React does not have to rebuild hundreds of shapes.
 * The last arguments of most parts are a motion class and a delay step (see design.css):
 * pp = pops in, gx = grows sideways, up = grows up, fd = fades, dr = line draws itself.
 */

export const COLOURS = { full: "#367f23", mid: "#c3d9bd", soft: "#e6efe3", lime: "#C2F440", ink: "#10241a", white: "#fff", line: "#a3c49a", deep: "#0c1d12" };
/** A name from the list above, or any colour value */
export type Colour = string;
export type Motion = "pp" | "gx" | "up" | "fd" | "dr" | "rank" | "slide" | "lens" | "in" | "lnb" | "";

export const colour = (c: Colour) => (COLOURS as Record<string, string>)[c] ?? c;
export const motion = (cls?: Motion, step = 0) => (cls ? ` class="${cls}" style="--i:${step}"` : "");

/** Lucide icon placed inside a drawing. */
export const ic = (name: IconName, x: number, y: number, size: number, c: Colour = "full", w = 1.8) =>
  `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${colour(c)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;

/** Rectangle */
export const R = (x: number, y: number, w: number, h: number, r: number, fill: Colour, cls?: Motion, step?: number, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${colour(fill)}"${motion(cls, step)} ${extra}/>`;

/** Rounded bar: text lines and buttons */
export const bar = (x: number, y: number, w: number, fill: Colour = "soft", step = 0, h = 5) => R(x, y, w, h, Math.min(h / 2, 6), fill, "gx", step);

/** Part that is not there yet: dashed outline */
export const dash = (x: number, y: number, w: number, h: number, r = 5, step = 0, fill: Colour = "none", stroke: Colour = "line") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${colour(fill)}" stroke="${colour(stroke)}" stroke-width="1.5" stroke-dasharray="4 4"${motion("fd", step)}/>`;

/** Path */
export const P = (d: string, stroke: Colour = "full", w = 2, cls: Motion = "dr", step = 0, extra = "") =>
  `<path d="${d}" fill="none" stroke="${colour(stroke)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${cls === "dr" ? ' pathLength="1"' : ""}${motion(cls, step)} ${extra}/>`;

export const dots = (d: string, step = 0, stroke: Colour = "line", w = 1.5) => P(d, stroke, w, "fd", step, 'stroke-dasharray="4 5"');

/** Circle */
export const O = (x: number, y: number, r: number, fill: Colour, cls?: Motion, step?: number, extra = "") =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour(fill)}"${motion(cls, step)} ${extra}/>`;

/** Group that moves together */
export const G = (s: string, cls: Motion = "pp", step = 0) => `<g${motion(cls, step)}>${s}</g>`;
export const at = (x: number, y: number, s: string, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;

/** White app screen with a title bar */
export const screen = (x: number, y: number, w: number, h: number, b = 16, fill: Colour = "white") =>
  R(x, y + 4, w, h, 10, "soft") + R(x, y, w, h, 10, fill, "", 0, 'stroke="#b0cba8" stroke-width="1.5"') +
  `<path d="M${x} ${y + b}h${w}" stroke="#d2e2cd" stroke-width="1.5"/>` +
  [0, 1, 2].map((i) => O(x + 11 + i * 8, y + b / 2, 2.2, i ? "mid" : "full")).join("");

/** White panel without a title bar */
export const panel = (x: number, y: number, w: number, h: number, r = 9, step = 0) => R(x, y, w, h, r, "white", "pp", step, 'stroke="#b0cba8" stroke-width="1.5"');

/** The one dark tile in each drawing */
export const tile = (x: number, y: number, name: IconName, step = 6, s = 38) =>
  G(R(x, y, s, s, s * 0.27, "ink", "", 0, 'stroke="#fff" stroke-width="3"') + ic(name, x + s / 4, y + s / 4, s / 2, "lime"), "pp", step);

/** Small white tile with a green icon */
export const chip = (x: number, y: number, name: IconName, step = 4, s = 28) =>
  G(R(x, y, s, s, s * 0.28, "white", "", 0, 'stroke="#b0cba8" stroke-width="1.5"') + ic(name, x + s / 4, y + s / 4, s / 2), "pp", step);

export const done = (x: number, y: number, step = 3, r = 6) =>
  G(O(x, y, r, "full") + `<path d="m${x - r * 0.42} ${y}l${r * 0.32} ${r * 0.32} ${r * 0.55} ${-r * 0.6}" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, "pp", step);

export const person = (x: number, y: number, k = 1, fill: Colour = "full", cls: Motion = "pp", step = 0) =>
  G(at(x, y, `<circle cy="-13" r="9" fill="${colour(fill)}"/><path d="M-17 18v-4a17 14 0 0 1 34 0v4z" fill="${colour(fill)}"/>`, k), cls, step);

/** A person who is not there yet */
export const ghost = (x: number, y: number, k = 1, step = 0, stroke: Colour = "line") =>
  G(at(x, y, `<g fill="#fff" fill-opacity=".6" stroke="${colour(stroke)}" stroke-width="${1.5 / k}" stroke-dasharray="4 4"><circle cy="-13" r="9"/><path d="M-17 18v-4a17 14 0 0 1 34 0v4z"/></g>`, k), "fd", step);

/** Sheet of paper with a folded corner */
export const sheet = (x: number, y: number, w: number, h: number, fill: Colour = "white") =>
  `<path d="M${x + 8} ${y}h${w - 26}l18 18v${h - 26}a8 8 0 0 1-8 8h${16 - w}a8 8 0 0 1-8-8v${16 - h}a8 8 0 0 1 8-8z" fill="${colour(fill)}" stroke="#b0cba8" stroke-width="1.5"/><path d="M${x + w - 18} ${y}v10a8 8 0 0 0 8 8h10" fill="#e6efe3" stroke="#b0cba8" stroke-width="1.5" stroke-linejoin="round"/>`;

/** Database */
export const cyl = (x: number, y: number, w: number, h: number, fill: Colour = "soft", step = 0) =>
  G(`<path d="M${x} ${y}v${h}a${w / 2} 7 0 0 0 ${w} 0v${-h}" fill="${colour(fill)}" stroke="#8fb585" stroke-width="1.5"/><ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2}" ry="7" fill="#fff" stroke="#8fb585" stroke-width="1.5"/><path d="M${x} ${y + h / 2}a${w / 2} 7 0 0 0 ${w} 0" fill="none" stroke="#8fb585" stroke-width="1.5"/>`, "up", step);

/** Arrow to the right */
export const arrow = (x: number, y: number, w: number, step = 3, stroke: Colour = "full", sw = 2.5) =>
  P(`M${x} ${y}h${w}`, stroke, sw, "dr", step) + P(`M${x + w - 7} ${y - 6}l7 6-7 6`, stroke, sw, "dr", step + 2);

export const each = <T>(list: readonly T[], f: (item: T, i: number) => string) => list.map(f).join("");

export interface Art { box: string; body: string; cls?: string }
export const svg = (w: number, h: number, body: string, cls = "", x = 0): Art => ({ box: `${x} 0 ${w} ${h}`, body, cls });
