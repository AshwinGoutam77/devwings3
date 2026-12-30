import { Cam, facing, hull, poly, prism, proj, ringAt, rings, rrect, type Camera, type Projector, type Vec2 } from "./hairline/iso";
import b from "./boards.module.css";

/* Interface boards drawn with Hairline's geometry. Rendered on the server, so the picture is there before any script. */

export type Kind = "table" | "chart" | "page" | "shop" | "search" | "chat" | "phone" | "data" | "flow" | "form" | "days" | "blank";
export interface Board { id: string; kind: Kind; x: number; y: number; w: number; h: number; z?: number; tone?: "white" | "forest" | "lime" | "mist"; from?: number; label?: string }
export interface Scene { S: number; view: [number, number]; origin: [number, number]; boards: Board[]; links?: [string, string][]; brief?: [number, number, number, number]; grid?: [number, number, number, number, number] }

type Mark = [x0: number, y0: number, x1: number, y1: number, r: number, c: "a" | "b" | "c" | "s"];

/** What is on each board, in the board's own units: x along the reading line, y down the page. */
function marks(kind: Kind, w: number, h: number): Mark[] {
  const m: Mark[] = [];
  const bar = (x0: number, y: number, x1: number, c: Mark[5] = "b", t = 3) => m.push([x0, y, x1, y + t, t / 2, c]);
  const p = 7;
  switch (kind) {
    case "table": {
      bar(p, p, w * 0.42, "a", 4); m.push([w - p - 20, p - 1, w - p, p + 6, 2, "c"]);
      const rows = Math.floor((h - 26) / 10);
      for (let r = 0; r < rows; r++) {
        const y = 21 + r * 10;
        if (r === 1) m.push([p - 3, y - 3.4, w - p + 3, y + 6.4, 1.6, "s"]);
        bar(p, y, w * (0.24 + (r % 3) * 0.04), r === 1 ? "a" : "b"); bar(w * 0.46, y, w * 0.6); bar(w * 0.7, y, w * (0.8 + (r % 2) * 0.05));
      }
      break;
    }
    case "chart": {
      bar(p, p, w * 0.36, "a", 4);
      const n = 7, gap = (w - 2 * p) / n;
      [0.32, 0.44, 0.38, 0.58, 0.52, 0.74, 0.9].forEach((v, k) => m.push([p + k * gap, h - p - v * (h - 28), p + k * gap + gap * 0.62, h - p, 1.4, k === n - 1 ? "c" : "b"]));
      break;
    }
    case "page":
      bar(p, p, p + 14, "a", 3); bar(w - p - 34, p, w - p - 20); bar(w - p - 14, p, w - p);
      bar(p, 22, w * 0.5, "a", 6); bar(p, 32, w * 0.4, "a", 6); bar(p, 44, w * 0.36); m.push([p, 52, p + 24, 60, 1.6, "c"]);
      m.push([w * 0.56, 20, w - p, 62, 2, "s"]); for (let k = 0; k < 3; k++) m.push([p + k * ((w - 2 * p) / 3 + 1), 70, p + (k + 0.9) * ((w - 2 * p) / 3), Math.max(72, h - p), 2, "s"]);
      break;
    case "shop":
      bar(p, p, w * 0.34, "a", 4);
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { const cw = (w - 2 * p) / 3, x = p + c * cw, y = 18 + r * ((h - 22) / 2); m.push([x, y, x + cw - 4, y + (h - 22) / 2 - 9, 2, "s"]); bar(x, y + (h - 22) / 2 - 6.5, x + cw * 0.5, "b", 2.4); }
      break;
    case "search":
      m.push([p, p, w - p, p + 11, 5.5, "s"]); bar(p + 6, p + 4.2, w * 0.5, "a");
      for (let r = 0; r < Math.floor((h - 28) / 17); r++) { const y = 26 + r * 17; bar(p, y, w * (r ? 0.5 : 0.62), r ? "b" : "c", r ? 3 : 4); bar(p, y + 7, w * 0.84, "b", 2); }
      break;
    case "chat":
      m.push([p, p, w * 0.66, p + 16, 4, "s"]); bar(p + 5, p + 4, w * 0.52); bar(p + 5, p + 9, w * 0.4);
      m.push([w * 0.34, 30, w - p, 52, 4, "c"]); if (h > 66) { m.push([p, h - p - 9, w - p, h - p, 4.5, "s"]); }
      break;
    case "phone":
      bar(w * 0.36, 4, w * 0.64, "b", 2); m.push([5, 11, w - 5, 34, 3, "s"]); bar(6, 40, w * 0.7, "a", 3.4); bar(6, 47, w * 0.56); bar(6, 53, w * 0.62); m.push([5, h - 15, w - 5, h - 6, 3, "c"]);
      break;
    case "data": {
      const n = Math.floor((h - 8) / 11);
      for (let r = 0; r < n; r++) { m.push([6, 6 + r * 11, w - 6, 13.5 + r * 11, 2, "s"]); bar(10, 8.2 + r * 11, 24 + (r % 3) * 6, r === 0 ? "c" : "b", 2.6); bar(w - 24, 8.2 + r * 11, w - 11, "b", 2.6); }
      break;
    }
    case "flow":
      m.push([p, h * 0.38, p + 20, h * 0.62, 3, "s"], [w * 0.4, p, w * 0.4 + 22, p + 14, 3, "s"], [w * 0.4, h - p - 14, w * 0.4 + 22, h - p, 3, "s"], [w - p - 20, h * 0.36, w - p, h * 0.64, 3, "c"]);
      bar(p + 22, h * 0.49, w * 0.4 - 3, "b", 1.4); bar(w * 0.4 + 25, h * 0.49, w - p - 23, "b", 1.4);
      break;
    case "form":
      bar(p, p, w * 0.5, "a", 4);
      for (let r = 0; r < Math.floor((h - 34) / 14); r++) { bar(p, 17 + r * 14, w * 0.3, "b", 2); m.push([p, 21 + r * 14, w - p, 28 + r * 14, 1.6, "s"]); }
      m.push([p, h - p - 8, w * 0.46, h - p, 1.6, "c"]);
      break;
    case "days": {
      bar(p, p, w * 0.4, "a", 4);
      const cw = (w - 2 * p) / 6, rows = Math.floor((h - 22) / 11);
      for (let r = 0; r < rows; r++) for (let c = 0; c < 6; c++) m.push([p + c * cw, 18 + r * 11, p + c * cw + cw - 2.6, 26.4 + r * 11, 1.6, r === 1 && c > 1 && c < 5 ? "c" : (r * 6 + c) % 5 === 0 ? "b" : "s"]);
      break;
    }
  }
  return m.filter((k) => k[2] > k[0] && k[3] > k[1] && k[3] <= h - 2);
}

const T = 3;
const at = (v: Vec2) => v.map((n) => Math.round(n * 10) / 10);

function camera(s: Scene): Camera {
  const C = Cam(45, 0.5, s.S);
  [C.ox, C.oy] = s.origin;
  return C;
}

function Slab({ P, front, k, near }: { P: Projector; front: ReturnType<typeof facing>; k: Board; near: number }) {
  const z = k.z ?? 10;
  const [ring, inner] = rings(k.x, k.y, k.x + k.w, k.y + k.h, 4, 1.1);
  const body = prism(P, front, ring, inner, z, z + T);
  const mid = P(k.x + k.w / 2, k.y + k.h / 2, z + T);
  const edge = P(k.x + k.w, k.y, z + T / 2);
  return (
    <g className={b.board} data-b={k.id} data-from={k.from ?? 2} data-at={at(mid).join(",")} data-tone={k.tone ?? "white"} style={{ "--n": near } as React.CSSProperties}>
      <path className={b.foot} d={poly(ringAt(P, ring, 0))} />
      {z < 40 && <path className={b.shade} d={poly(ringAt(P, ring, 0))} />}
      <g data-lift>
        <g className={b.rise}>
          <path className={b.side} d={body.sil} />
          <path className={b.top} d={poly(hull(ringAt(P, ring, z + T)))} />
          {marks(k.kind, k.w, k.h).map(([x0, y0, x1, y1, r, c], n) => <path key={n} className={b[c]} d={poly(ringAt(P, rrect(k.x + x0, k.y + y0, k.x + x1, k.y + y1, r, 3), z + T))} />)}
          {k.label && <g className={b.tag}><path d={`M${edge[0] + 6} ${edge[1]}h34`} /><text x={edge[0] + 50} y={edge[1] + 7}>{k.label}</text></g>}
        </g>
      </g>
    </g>
  );
}

export function Boards({ scene, title, briefLabel, dark = false, children }: { scene: Scene; dark?: boolean; title?: string; briefLabel?: string; children?: (P: Projector) => React.ReactNode }) {
  const C = camera(scene), P = proj(C), front = facing(C);
  const [vw, vh] = scene.view;
  const mid = (k: Board): [number, number] => [k.x + k.w / 2, k.y + k.h / 2];
  const byId = Object.fromEntries(scene.boards.map((k) => [k.id, k]));
  const order = [...scene.boards].sort((p, q) => p.x + p.y - q.x - q.y);
  const [bx, by, bX, bY] = scene.brief ?? [0, 0, 0, 0];
  const far = (k: Board) => Math.hypot(mid(k)[0] - (bx + bX) / 2, mid(k)[1] - (by + bY) / 2);
  const near = [...scene.boards].sort((p, q) => far(p) - far(q)).map((k) => k.id);
  const lines = (scene.links ?? []).map(([p, q]) => {
    const [x0, y0] = mid(byId[p]), [x1, y1] = mid(byId[q]);
    return "M" + [P(x0, y0, 0), P(x1, y0, 0), P(x1, y1, 0)].map((v) => at(v).join(" ")).join("L");
  });
  const grid: string[] = [];
  if (scene.grid) {
    const [gx, gy, gX, gY, step] = scene.grid;
    for (let x = gx; x <= gX; x += step) grid.push(`M${at(P(x, gy, 0)).join(" ")}L${at(P(x, gY, 0)).join(" ")}`);
    for (let y = gy; y <= gY; y += step) grid.push(`M${at(P(gx, y, 0)).join(" ")}L${at(P(gX, y, 0)).join(" ")}`);
  }
  const corner = P(bx, bY, 0);
  return (
    <svg viewBox={`0 0 ${vw} ${vh}`} className={`${b.svg} ${dark ? b.onDark : ""}`} {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}>
      {grid.length > 0 && <path className={b.grid} d={grid.join("")} />}
      {scene.brief && <path className={b.brief} d={poly(ringAt(P, rrect(bx, by, bX, bY, 3), 0))} />}
      {lines.map((l, k) => <path key={k} className={b.link} d={l} />)}
      {lines.map((l, k) => <circle key={k} className={b.pulse} r="4" style={{ offsetPath: `path("${l}")`, "--k": k } as React.CSSProperties} />)}
      {briefLabel && <text className={b.label} transform={`matrix(.894 .447 -.894 .447 ${corner[0].toFixed(1)} ${corner[1].toFixed(1)})`} x="6" y="20">{briefLabel}</text>}
      {order.map((k) => <Slab key={k.id} P={P} front={front} k={k} near={near.indexOf(k.id)} />)}
      {children?.(P)}
    </svg>
  );
}
