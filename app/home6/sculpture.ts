import {
  Color, DirectionalLight, Group, HemisphereLight, InstancedMesh, Matrix4, MeshStandardMaterial, PerspectiveCamera,
  PMREMGenerator, Quaternion, Scene, SRGBColorSpace, Vector3, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/* One sculpture of 168 pieces. Every shape below is a list of 168 places, and scrolling moves each piece from
   its place in one shape to its place in the next. It is a single object for the graphics card, so it stays light. */
const N = 168;
const TAU = Math.PI * 2;
const PALETTE = {
  ink: "#0c1d12", forest: "#0f3a22", green: "#2f7a1d", bright: "#7fd800", lime: "#bdf235", mint: "#cfe8bd", white: "#e2eadd",
} as const;
type Tone = keyof typeof PALETTE;

type Place = { p: Vector3; q: Quaternion; s: Vector3; c: Color };
type Shape = { places: Place[]; wide: number; high: number };

const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);
const tones = Object.fromEntries(Object.entries(PALETTE).map(([k, hex]) => [k, new Color(hex)])) as Record<Tone, Color>;
const blend = (steps: Tone[], t: number) => {
  const at = Math.min(0.9999, Math.max(0, t)) * (steps.length - 1);
  return tones[steps[Math.floor(at)]].clone().lerp(tones[steps[Math.floor(at) + 1]], at % 1);
};
const chance = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
/** Turns a piece so its length follows `along` and its width follows `across`. */
const facing = (along: Vector3, across: Vector3) => {
  const x = along.clone().normalize();
  const z = x.clone().cross(across).normalize();
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, z.clone().cross(x), z));
};
const each = (make: (i: number, t: number) => Place) => Array.from({ length: N }, (_, i) => make(i, i / N));

/* A ring that twists once on its way round, wide enough to hold the headline. */
const ring = (rx: number, ry: number, twist: number, colours: Tone[], length = 1): Place[] =>
  each((_, t) => {
    const a = t * TAU;
    const out = v(Math.cos(a) / rx, Math.sin(a) / ry).normalize();
    const way = v(-Math.sin(a) * rx, Math.cos(a) * ry).normalize();
    const f = a * twist;
    const along = out.clone().multiplyScalar(Math.cos(f)).add(v(0, 0, Math.sin(f)));
    return { p: v(Math.cos(a) * rx, Math.sin(a) * ry), q: facing(along, way), s: v(length, 0.62, 0.8), c: blend([...colours, colours[0]], t) };
  });

/* A double spiral staircase: software that keeps growing. */
const spiral = each((i, t) => {
  const a = t * TAU * 2.4 + (i % 2) * Math.PI;
  const out = v(Math.cos(a), 0, Math.sin(a));
  return {
    p: out.clone().multiplyScalar(1.75).setY((t - 0.5) * 8.4),
    q: facing(out, v(-Math.sin(a), 0.16, Math.cos(a))),
    s: v(1.12, 1.15, 1),
    c: i % 2 ? blend(["forest", "green"], t) : blend(["white", "white", "mint"], t),
  };
});

/* A website: 12 columns and 14 rows of pieces, coloured like a page. */
const PAGE = [
  "LGGGGGGGGLLG", "WWWWWWWWWWWW", "WWWWWWWGGGGW", "WGGGGWWGGGGW", "WGGGWWWGGLLW", "WWWWWWWGGLLW", "WMMMMWWGGGGW",
  "WMMMWWWGBGGW", "WWWWWWWBBBGW", "WLLWWWWBBBBW", "WWWWWWWWWWWW", "WBBBWGGGWLLL", "WBBBWGGGWLLL", "WWWWWWWWWWWW",
];
const LETTERS: Record<string, Tone> = { L: "lime", G: "green", W: "white", M: "mint", B: "bright" };
const screen = each((i) => {
  const col = i % 12, row = Math.floor(i / 12), key = PAGE[row][col];
  return {
    p: v((col - 5.5) * 0.76, (6.5 - row) * 0.46, key === "W" ? 0 : 0.28),
    q: new Quaternion(), s: v(0.305, 1.02, 1.5), c: tones[LETTERS[key]],
  };
});

/* Twelve columns that climb: growth. */
const HEIGHTS = [2, 3, 5, 7, 9, 11, 14, 17, 20, 23, 27, 30];
const spots = HEIGHTS.flatMap((h, col) => Array.from({ length: h }, (_, level) => ({ col, level })));
const chart = each((i) => {
  const { col, level } = spots[i];
  const top = level === HEIGHTS[col] - 1;
  return {
    p: v((col - 5.5) * 0.78, level * 0.25 - 3.8, -Math.cos((col - 5.5) * 0.22) * 1.6),
    q: facing(v(1), v(0, 0, 1)), s: v(0.27, 1.9, 1.35), c: top ? tones.lime : blend(["bright", "green", "forest"], col / 11),
  };
});

/* Three rings inside each other: systems that work together. */
const rings = each((i) => {
  const k = i % 3, a = (Math.floor(i / 3) / 56) * TAU, r = [4, 2.95, 1.9][k];
  const [u, w] = [[v(1, 0.25, 0), v(-0.1, 0.5, 1)], [v(0.4, 1, 0), v(0.5, -0.2, 1)], [v(1, 0, 0), v(0, 1, 0.3)]][k].map((d) => d.normalize());
  const axis = u.clone().cross(w).normalize();
  const side = axis.clone().cross(u);
  const out = u.clone().multiplyScalar(Math.cos(a)).addScaledVector(side, Math.sin(a));
  const way = u.clone().multiplyScalar(-Math.sin(a)).addScaledVector(side, Math.cos(a));
  return { p: out.clone().multiplyScalar(r), q: facing(axis, way), s: v([0.62, 0.55, 0.5][k], [0.92, 0.7, 0.46][k], 0.9), c: tones[(["lime", "bright", "white"] as const)[k]] };
});

/* Process: loose pieces, a neat plan, a half-built shape and the finished wings. */
const loose = each((i) => {
  const [a, b, c, d] = [1, 2, 3, 4].map((n) => chance(i * 7 + n));
  return {
    p: v((a - 0.5) * 9.5, (b - 0.5) * 8, (c - 0.5) * 6),
    q: new Quaternion().set(a - 0.5, b - 0.5, c - 0.5, d - 0.5).normalize(),
    s: v(0.45 + d * 0.4, 0.9, 1), c: tones[(["forest", "green", "bright", "lime", "white"] as const)[i % 5]],
  };
});
const plan = each((i) => ({
  p: v(((i % 12) - 5.5) * 0.82, (6.5 - Math.floor(i / 12)) * 0.58, 0), q: new Quaternion(), s: v(0.27, 0.8, 0.6),
  c: blend(["forest", "green", "bright", "lime"], (i % 12) / 11),
}));
const wings = each((i) => {
  const side = i % 2 ? 1 : -1, n = Math.floor(i / 2), row = n % 3, u = (Math.floor(n / 3) + row * 0.33) / 28.5;
  const angle = -1.75 + u * 1.72;
  const along = v(Math.cos(angle), Math.sin(angle), -0.12 * row);
  const long = [2.0, 1.3, 0.72][row] * (0.5 + 0.62 * Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.5));
  const p = v(0.25 + u * 3.5, Math.sin(u * 2.3) * 2.2 - 0.2, 0.16 * row + u * u * 0.9).addScaledVector(along, long * 1.1);
  const q = facing(v(along.x * side, along.y, along.z), v(-along.y * side, along.x, 0.25));
  return { p: v(p.x * side, p.y, p.z), q, s: v(long, 0.95, 0.75), c: blend((["green", "lime"] as Tone[]).concat(row ? "lime" : "bright"), row * 0.3 + u * 0.4) };
});
wings.forEach((w, i) => { w.c = [blend(["forest", "green"], i / N), blend(["green", "bright"], i / N), blend(["bright", "lime"], i / N)][Math.floor(i / 2) % 3]; });
const half = wings.map((w, i) => {
  if (chance(i + 40) < 0.62) return w;
  const l = loose[i];
  return { ...w, p: w.p.clone().multiplyScalar(1.25).add(l.p.clone().multiplyScalar(0.35)), q: l.q };
});

const SHAPES: Record<string, Shape> = {
  ring: { places: ring(7.3, 3.75, 1, ["forest", "green", "bright", "lime", "bright", "green"]), wide: 17.6, high: 9.3 },
  spiral: { places: spiral, wide: 6.6, high: 9 },
  screen: { places: screen, wide: 11.8, high: 7.6 },
  chart: { places: chart, wide: 11.8, high: 8.6 },
  rings: { places: rings, wide: 9, high: 9 },
  loose: { places: loose, wide: 11.4, high: 10 },
  plan: { places: plan, wide: 12.2, high: 8.6 },
  half: { places: half, wide: 17, high: 8.6 },
  wings: { places: wings, wide: 16.6, high: 8 },
  gate: { places: ring(7.1, 3.9, 2, ["lime", "white", "bright", "green"]), wide: 17.4, high: 10.8 },
};

/** `x` is the side of the screen, `turn` and `tilt` the angle, `spin` how far it turns while the visitor scrolls past. */
const STOPS = [
  { shape: "ring", x: 0, turn: 0, tilt: -0.1, spin: 0.25 },
  { shape: "spiral", x: 1, turn: 0.3, tilt: 0.24, spin: 2.4 },
  { shape: "screen", x: -1, turn: 0.5, tilt: 0.1, spin: -0.7 },
  { shape: "chart", x: 1, turn: -0.45, tilt: 0.2, spin: 0.6 },
  { shape: "rings", x: -1, turn: 0.2, tilt: 0.1, spin: 1.6 },
  { shape: "loose", x: 1, turn: 0, tilt: 0, spin: 0.7 },
  { shape: "plan", x: 1, turn: 0.35, tilt: -0.85, spin: 0.3 },
  { shape: "half", x: 1, turn: -0.35, tilt: 0.05, spin: 0.5 },
  { shape: "wings", x: 1, turn: -0.2, tilt: 0.12, spin: 0.5 },
  { shape: "gate", x: 0, turn: 0, tilt: 0.12, spin: 0.5 },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const clamp = (t: number) => Math.min(1, Math.max(0, t));

export function createSculpture(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.outputColorSpace = SRGBColorSpace;
  const scene = new Scene();
  const light = new PMREMGenerator(renderer);
  const room = light.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = room.texture;
  scene.environmentIntensity = 0.48;
  const sun = new DirectionalLight("#ffffff", 1.7);
  sun.position.set(4, 8, 9);
  scene.add(sun, new HemisphereLight("#ffffff", "#7fae6a", 0.6));

  const camera = new PerspectiveCamera(35, 1, 1, 60);
  camera.position.z = 16;
  const geometry = new RoundedBoxGeometry(2.4, 0.42, 0.14, 3, 0.065);
  const material = new MeshStandardMaterial({ roughness: 0.32, metalness: 0.08 });
  const pieces = new InstancedMesh(geometry, material, N);
  pieces.frustumCulled = false;
  const group = new Group();
  group.add(pieces);
  scene.add(group);

  let wide = true, W = 1, H = 1;
  const p = v(), q = new Quaternion(), s = v(), c = new Color(), m = new Matrix4(), hand = v();

  const fit = (i: number) => {
    const shape = SHAPES[STOPS[i].shape], middle = STOPS[i].x === 0;
    if (wide) return Math.min((W * (middle ? 0.99 : 0.5)) / shape.wide, (H * (middle ? 0.94 : 0.8)) / shape.high);
    return Math.min((W * (i === 0 ? 1.06 : 0.94)) / shape.wide, (H * 0.4) / shape.high);
  };
  const spot = (i: number) => {
    if (wide) return { x: STOPS[i].x * W * 0.24, y: i === 0 ? -0.5 : STOPS[i].x === 0 ? -0.45 : -0.25 };
    return { x: 0, y: i === 0 ? -H * 0.24 : H * 0.17 };
  };

  return {
    resize(w: number, h: number) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      H = 2 * 16 * Math.tan((35 * Math.PI) / 360);
      W = H * camera.aspect;
      wide = w >= 1024;
    },
    /** `moment` is the place on the page in stops, `drift` the exact scroll place, `push` how strongly the mouse moves pieces. */
    draw(moment: number, drift: number, intro: number, pointer: { x: number; y: number }, push: number) {
      const i = Math.min(STOPS.length - 1, Math.floor(moment)), j = Math.min(STOPS.length - 1, i + 1), t = moment - i;
      const a = STOPS[i], b = STOPS[j], e = smooth(t);
      const from = intro < 1 ? loose : SHAPES[a.shape].places, to = intro < 1 ? SHAPES[a.shape].places : SHAPES[b.shape].places;
      const go = intro < 1 ? intro : t;

      const A = spot(i), B = spot(j);
      group.position.set(lerp(A.x, B.x, e), lerp(A.y, B.y, e), 0);
      group.scale.setScalar(lerp(fit(i), fit(j), e));
      const angle = (n: number) => STOPS[n].turn + (drift - n) * STOPS[n].spin;
      group.rotation.set(
        lerp(a.tilt, b.tilt, e) + pointer.y * 0.07,
        lerp(angle(i), angle(j), e) + pointer.x * 0.1 + (intro < 1 ? (1 - smooth(intro)) * 1.1 : 0),
        i === 0 && moment < 1 ? (1 - e) * (0.06 - pointer.x * 0.02) : 0,
      );
      group.updateMatrixWorld();
      hand.set((pointer.x * W) / 2, (-pointer.y * H) / 2, 0);
      group.worldToLocal(hand);
      const reach = 1.6 / group.scale.x;

      for (let n = 0; n < N; n++) {
        const f = from[n], g = to[n];
        const k = smooth(clamp(go * 1.55 - chance(n) * 0.55));
        p.lerpVectors(f.p, g.p, k);
        // on the way, pieces fly out in a wide curve
        const arc = Math.sin(k * Math.PI);
        if (arc > 0.001) {
          p.multiplyScalar(1 + arc * 0.22);
          p.z += arc * (chance(n + 9) - 0.35) * 3.2;
        }
        q.slerpQuaternions(f.q, g.q, k);
        if (push > 0.001) {
          const dx = p.x - hand.x, dy = p.y - hand.y, d = Math.hypot(dx, dy) || 1;
          const near = Math.exp(-(d * d) / (reach * reach)) * push;
          p.x += (dx / d) * near * 0.75;
          p.y += (dy / d) * near * 0.75;
          p.z += near * 1.1;
        }
        s.lerpVectors(f.s, g.s, k);
        pieces.setMatrixAt(n, m.compose(p, q, s));
        pieces.setColorAt(n, c.lerpColors(f.c, g.c, k));
      }
      pieces.instanceMatrix.needsUpdate = true;
      pieces.instanceColor!.needsUpdate = true;
      renderer.render(scene, camera);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      room.dispose();
      light.dispose();
      pieces.dispose();
      renderer.dispose();
    },
  };
}
