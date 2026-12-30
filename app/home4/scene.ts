/* The small 3D world on /home4. Everything is made from simple blocks in the brand colours.
   It is loaded only in the browser, after the text is already on screen. */
import {
  BufferGeometry, Color, ConeGeometry, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group, HemisphereLight,
  IcosahedronGeometry, MathUtils, Mesh, MeshLambertMaterial, OrthographicCamera, Path, PCFShadowMap, PointLight, Scene,
  Shape, ShapeGeometry, TorusGeometry, Vector3, WebGLRenderer, type Object3D,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** What the visitor sees at one stop of the page. */
type Shot = {
  at: [x: number, y: number, z: number]; // where the camera looks
  view: number; // how much of the world fits in the height of the screen
  turn: number; // camera direction around the world, in degrees
  tilt: number; // camera height, in degrees
  side: 1 | -1; // world on the right or on the left of the text
  night: number;
  plan: number; // the lines of the blueprint on the ground
  build: number; // how much is built
  life: number; // trees and cars
};

const day = { night: 0, plan: 0, build: 1, life: 1 };
export const SHOTS: Shot[] = [
  { at: [0, 2.3, 0], view: 26, turn: 45, tilt: 31, side: 1, ...day },
  { at: [-4.7, 3.1, -4.7], view: 13.5, turn: 38, tilt: 24, side: 1, ...day },
  { at: [-4.6, 2, 4.9], view: 9.6, turn: 24, tilt: 20, side: 1, ...day },
  { at: [4.7, 1.9, -4.6], view: 10.5, turn: 28, tilt: 24, side: 1, ...day },
  { at: [4.9, 1, 4.9], view: 10, turn: 52, tilt: 30, side: 1, ...day, night: 1 },
  { at: [0, 0, 0], view: 25, turn: 20, tilt: 34, side: -1, night: 0, plan: 0, build: 0, life: 0 },
  { at: [0, 0, 0], view: 27.5, turn: 45, tilt: 58, side: -1, night: 0, plan: 1, build: 0, life: 0 },
  { at: [0, 2.2, 0], view: 26, turn: 62, tilt: 34, side: -1, night: 0, plan: 1, build: 0.72, life: 0 },
  { at: [0, 2.3, 0], view: 26, turn: 45, tilt: 31, side: -1, ...day },
];

const C = { white: "#ffffff", mint: "#d5ebc4", lime: "#c2f440", leaf: "#8be800", green: "#367f23", forest: "#0f3a22", ink: "#10241a" };
type Tint = keyof typeof C;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const settle = (v: number) => 1 + 2.2 * (v - 1) ** 3 + 1.2 * (v - 1) ** 2; // lands with a small bounce

export function createWorld(canvas: HTMLCanvasElement, small: boolean) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "low-power" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 140);
  const sky = [new Color("#eaf5e1"), new Color("#0a1f13")];
  scene.background = sky[0].clone();

  const ambient = new HemisphereLight("#ffffff", "#a9cf94", 2);
  const sun = new DirectionalLight("#fffdf0", 2.3);
  sun.position.set(9, 20, 13);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 50 });
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = 4;
  const lamp = new PointLight(C.lime, 0, 14, 1.4);
  lamp.position.set(4.9, 3.4, 5.6);
  scene.add(ambient, sun, lamp);

  /* ---------- small tools ---------- */
  const paint = Object.fromEntries(
    Object.entries(C).map(([k, color]) => [k, new MeshLambertMaterial({ color })]),
  ) as Record<Tint, MeshLambertMaterial>;
  const glow = new MeshLambertMaterial({ color: C.lime, emissive: C.lime, emissiveIntensity: 0 }); // lights up at night
  const geometries = new Map<string, BufferGeometry>();
  const cached = (key: string, make: () => BufferGeometry) => {
    let g = geometries.get(key);
    if (!g) geometries.set(key, (g = make()));
    return g;
  };
  const solid = (g: BufferGeometry, m: Tint | "glow", x: number, y: number, z: number) => {
    const mesh = new Mesh(g, m === "glow" ? glow : paint[m]);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    return mesh;
  };
  /** A block that stands on height y. */
  const block = (w: number, h: number, d: number, m: Tint | "glow", x = 0, y = 0, z = 0, r = 0.12) =>
    solid(cached(`b${w},${h},${d},${r}`, () => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01))), m, x, y + h / 2, z);
  const pole = (r: number, h: number, m: Tint | "glow", x = 0, y = 0, z = 0) =>
    solid(cached(`c${r},${h}`, () => new CylinderGeometry(r, r, h, 28)), m, x, y + h / 2, z);

  const pieces: { o: Object3D; y: number; from: number }[] = [];
  const living: { o: Object3D; from: number }[] = [];
  /** Adds a part of the world that arrives when the build reaches `from` (0 to 1). */
  const part = (from: number, x: number, y: number, z: number, ...children: Object3D[]) => {
    const o = new Group();
    if (children.length) o.add(...children);
    o.position.set(x, y, z);
    scene.add(o);
    pieces.push({ o, y, from });
    return o;
  };

  /* ---------- the plot ---------- */
  scene.add(block(19, 1, 19, "forest", 0, -1.55, 0, 0.5), block(19, 0.6, 19, "mint", 0, -0.6, 0, 0.3));
  const road = [block(17.6, 0.06, 1.5, "white", 0, -0.01, 0, 0.03), block(1.5, 0.06, 17.6, "white", 0, -0.01, 0, 0.03)];
  scene.add(...road);

  /* ---------- blueprint lines ---------- */
  const lines = new Group();
  const outline = (x: number, z: number, w: number, d: number) => {
    const s = new Shape();
    const hole = new Path();
    const t = 0.13;
    s.moveTo(-w / 2, -d / 2).lineTo(w / 2, -d / 2).lineTo(w / 2, d / 2).lineTo(-w / 2, d / 2).closePath();
    hole.moveTo(-w / 2 + t, -d / 2 + t).lineTo(w / 2 - t, -d / 2 + t).lineTo(w / 2 - t, d / 2 - t).lineTo(-w / 2 + t, d / 2 - t).closePath();
    s.holes.push(hole);
    const mesh = new Mesh(new ShapeGeometry(s), paint.green);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.03, z);
    lines.add(mesh);
  };
  [[-4.9, -5, 4.2, 4.2], [-4.9, -5, 2.6, 2.6], [-1.9, -7.4, 1.3, 1.3], [-4.9, 4.2, 7, 2], [-2.6, 6.7, 1.9, 1.1], [-6.4, 6.9, 2.6, 1.1], [5, -5.9, 7, 2], [4.6, -3, 5, 1.3], [4.9, 6.2, 7.2, 2], [4.9, 6.2, 1.4, 2.6], [6.9, 3, 2, 2], [0, 0, 2.6, 2.6]].forEach(
    ([x, z, w, d]) => outline(x, z, w, d),
  );
  scene.add(lines);

  /* ---------- 1. software: a tower made of modules, and a crane ---------- */
  part(0.05, -4.9, 0, -5, block(4.2, 0.3, 4.2, "white"));
  for (let i = 0; i < 5; i++) {
    const body: Tint = (["forest", "green", "forest", "leaf", "forest"] as const)[i];
    part(0.1 + i * 0.11, -4.9, 0.3 + i * 1.12, -5,
      block(3.2, 0.86, 3.2, body, 0, 0, 0, 0.1),
      block(2.5, 0.3, 0.1, "glow", 0, 0.28, 1.6, 0.04), block(0.1, 0.3, 2.5, "glow", 1.6, 0.28, 0, 0.04),
      block(3.7, 0.24, 3.7, "white", 0, 0.87, 0, 0.1));
  }
  part(0.66, -4.9, 5.92, -5, block(1.5, 0.5, 1.5, "lime", -0.6, 0, -0.6), pole(0.05, 1.7, "ink", 1.1, 0, -1), solid(new IcosahedronGeometry(0.17, 2), "glow", 1.1, 1.75, -1));
  const crane = part(0.06, -1.9, 0, -7.4,
    block(1.3, 0.35, 1.3, "forest"), block(0.34, 9, 0.34, "green", 0, 0.3, 0, 0.05), block(0.7, 0.7, 0.7, "white", 0, 8.4, 0.1),
    block(6.2, 0.26, 0.26, "green", -1.6, 9.1, 0, 0.05), block(0.8, 0.7, 0.6, "forest", 1.2, 8.75, 0));
  const load = new Group();
  load.add(pole(0.025, 1.5, "ink", 0, 0.5, 0), block(1.3, 0.5, 1.3, "lime"));
  load.position.set(-3.8, 7.1, 0);
  crane.add(load);

  /* ---------- 2. websites: a big screen and a phone ---------- */
  part(0.2, -4.9, 0, 4.2, block(7, 0.34, 2, "white"));
  part(0.3, -4.9, 0.34, 4.2, block(6.3, 4.4, 0.42, "forest", 0, 0, 0, 0.18), block(6, 3.55, 0.12, "white", 0, 0.16, 0.2, 0.06),
    ...[0, 1, 2].map((i) => pole(0.1, 0.1, i ? "mint" : "glow", 0, 0, 0)).map((m, i) => { m.rotation.x = Math.PI / 2; m.position.set(-2.75 + i * 0.34, 4.05, 0.24); return m; }));
  part(0.45, -4.9, 0.34, 4.5, block(2.5, 2.4, 0.2, "lime", 1.45, 0.75, 0, 0.1), block(1.1, 1.1, 0.24, "green", 1.45, 1.4, 0.1, 0.1));
  part(0.52, -4.9, 0.34, 4.5, block(2.5, 0.42, 0.2, "forest", -1.5, 2.72, 0, 0.08), block(1.8, 0.42, 0.2, "forest", -1.85, 2.16, 0, 0.08), block(2.3, 0.18, 0.12, "mint", -1.6, 1.75, 0, 0.05), block(2, 0.18, 0.12, "mint", -1.75, 1.45, 0, 0.05), block(1.3, 0.46, 0.24, "glow", -2.1, 0.72, 0, 0.2));
  part(0.62, -2.6, 0, 6.7, block(1.8, 0.24, 1, "white"), block(1.35, 2.5, 0.24, "ink", 0, 0.2, 0, 0.11), block(1.15, 2.2, 0.06, "white", 0, 0.35, 0.12, 0.03), block(0.9, 0.8, 0.12, "leaf", 0, 1.55, 0.14, 0.05), block(0.9, 0.16, 0.1, "forest", 0, 1.2, 0.14, 0.04), block(0.6, 0.16, 0.1, "mint", -0.15, 0.94, 0.14, 0.04), block(0.9, 0.28, 0.12, "glow", 0, 0.48, 0.14, 0.05));
  part(0.68, -6.4, 0, 6.9, block(2.5, 0.22, 1, "white"), ...[0, 1, 2].map((i) => block(0.56, 0.56, 0.56, (["green", "lime", "forest"] as const)[i], -0.76 + i * 0.76, 0.22, 0, 0.08)));

  /* ---------- 3. growth: rising bars and a search box ---------- */
  part(0.24, 5, 0, -5.9, block(7, 0.34, 2, "white"));
  [0.9, 1.5, 2.2, 3.1, 4.3].forEach((h, i) => part(0.32 + i * 0.07, 2.3 + i * 1.35, 0.34, -5.9, block(1, h, 1.1, i === 4 ? "glow" : i % 2 ? "leaf" : "green")));
  part(0.74, 7.7, 4.64, -5.9, pole(0.05, 1.5, "ink"), block(0.95, 0.55, 0.07, "forest", 0.5, 0.9, 0, 0.03));
  const lens = new Group();
  lens.add(solid(new TorusGeometry(0.62, 0.15, 16, 40), "forest", 0, 1.35, 0), block(0.26, 0.95, 0.26, "green", 0, -0.15, 0, 0.1));
  lens.rotation.z = -0.6;
  lens.position.set(-1.7, 0.42, 0);
  part(0.6, 4.6, 0, -3, block(5, 0.4, 1.3, "white", 0, 0, 0, 0.19), block(1.1, 0.16, 0.8, "glow", 1.75, 0.36, 0, 0.08), block(1.9, 0.08, 0.2, "mint", 0.1, 0.38, 0, 0.04), lens);

  /* ---------- 4. automation: a belt, a scanner and a robot arm ---------- */
  part(0.3, 4.9, 0, 6.2, block(7.2, 0.5, 1.9, "white", 0, 0, 0, 0.16), block(6.9, 0.16, 1.3, "forest", 0, 0.46, 0, 0.07));
  const belt = part(0.58, 4.9, 0.62, 6.2);
  const boxes = [0, 1, 2, 3, 4].map((i) => {
    const raw = block(0.72, 0.72, 0.72, "white", 0, 0, 0, 0.08);
    const done = new Group();
    done.add(block(0.72, 0.72, 0.72, "glow", 0, 0, 0, 0.08), block(0.74, 0.1, 0.74, "green", 0, 0.32, 0, 0.03));
    belt.add(raw, done);
    return { raw, done, i };
  });
  part(0.44, 4.9, 0, 6.2, block(1.2, 2.3, 0.34, "forest", 0, 0, -1.05, 0.1), block(1.2, 2.3, 0.34, "forest", 0, 0, 1.05, 0.1), block(1.2, 0.5, 2.44, "green", 0, 2, 0, 0.12), block(1.24, 0.14, 1.7, "glow", 0, 1.95, 0, 0.05));
  const arm = part(0.5, 6.9, 0, 3, block(2, 0.3, 2, "white"), pole(0.72, 0.6, "forest", 0, 0.3, 0));
  const shoulder = new Group();
  const elbow = new Group();
  const turnPole = (x: number, y: number, r: number, m: Tint | "glow") => { const p = pole(r, 0.72, m); p.rotation.x = Math.PI / 2; p.position.set(x, y, 0); return p; };
  elbow.add(block(1.75, 0.38, 0.38, "green", 0.8, -0.19, 0, 0.12), turnPole(0, 0, 0.3, "glow"), block(0.3, 0.5, 0.7, "forest", 1.75, -0.45, 0, 0.08), block(0.62, 0.62, 0.62, "glow", 1.75, -1.02, 0, 0.08));
  elbow.position.y = 2;
  shoulder.add(block(0.46, 2, 0.46, "green", 0, 0, 0, 0.14), turnPole(0, 0.05, 0.36, "forest"), elbow);
  shoulder.position.y = 1.05;
  arm.add(shoulder);

  /* ---------- the middle: the Devwings wing ---------- */
  const w = new Shape();
  w.moveTo(0.2, 3.7).bezierCurveTo(0.32, 3.3, 0.62, 3.2, 1.22, 3.1).bezierCurveTo(1.82, 3, 2.27, 2.84, 2.52, 2.64)
    .bezierCurveTo(2.97, 2.26, 3.12, 1.68, 3.06, 1.06).bezierCurveTo(3.03, 0.66, 2.96, 0.36, 2.84, 0.04)
    .bezierCurveTo(2.7, 0.64, 2.36, 1.26, 1.76, 1.62).bezierCurveTo(1.22, 1.74, 0.82, 1.9, 0.6, 2.18)
    .bezierCurveTo(0.7, 2.12, 0.82, 2.09, 0.94, 2.09).bezierCurveTo(0.57, 2.25, 0.32, 2.52, 0.18, 2.88)
    .bezierCurveTo(0.34, 2.68, 0.52, 2.56, 0.72, 2.5).bezierCurveTo(0.32, 2.73, 0.02, 3.18, 0.2, 3.7);
  const wing = solid(new ExtrudeGeometry(w, { depth: 0.5, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 20 }), "leaf", -1.95, 0.62, -0.25);
  wing.scale.setScalar(1.15);
  const sign = part(0.8, 0, 0, 0, pole(1.7, 0.3, "white"), pole(1.3, 0.62, "forest"), wing);
  sign.rotation.y = Math.PI / 4;

  /* ---------- trees and cars ---------- */
  const crown = new IcosahedronGeometry(0.62, 1);
  const pine = new ConeGeometry(0.6, 1.5, 7);
  [[-8.3, -8.3], [-8.4, -1.7], [-7.4, -2], [-1.8, -4], [-1.7, -2.2], [1.8, -8.3], [8.4, -8.2], [8.4, -2.2], [1.7, -2], [1.6, 2.1], [-8.4, 2], [-1.6, 2], [-8.4, 8.3], [-1.6, 8.5], [1.7, 8.4], [8.5, 8.4], [8.5, 1.7], [3.6, 2.4], [-4.4, 8.4]].forEach(([x, z], i) => {
    const t = new Group();
    const tall = i % 3 === 0;
    t.add(pole(0.09, 0.5, "ink"), solid(tall ? pine : crown, i % 2 ? "green" : "leaf", 0, tall ? 1.15 : 0.92, 0));
    t.position.set(x, 0, z);
    t.scale.setScalar(1);
    scene.add(t);
    living.push({ o: t, from: i / 24 });
  });
  const car = (m: Tint, van: boolean) => {
    const g = new Group();
    g.add(block(1.25, 0.36, 0.62, m, 0, 0.12, 0, 0.12), block(van ? 0.95 : 0.6, 0.36, 0.54, van ? m : "white", van ? -0.12 : -0.05, 0.42, 0, 0.1), ...[-0.38, 0.38].map((x) => { const p = pole(0.15, 0.66, "ink"); p.rotation.x = Math.PI / 2; p.position.set(x, 0.17, 0); return p; }));
    scene.add(g);
    living.push({ o: g, from: 0.5 });
    return g;
  };
  const cars = [car("lime", true), car("forest", false), car("green", true)];

  /* ---------- drawing one moment ---------- */
  let W = 1, H = 1;
  const look = new Vector3();
  const lerp = MathUtils.lerp;

  return {
    resize(width: number, height: number) {
      W = width;
      H = height;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
      renderer.setSize(W, H, false);
    },
    /** `moment` runs through SHOTS (1.5 is half way between shot 1 and 2). `intro` builds the world on arrival. */
    draw(moment: number, intro: number, pointer: { x: number; y: number }) {
      const i = Math.min(SHOTS.length - 2, Math.max(0, Math.floor(moment)));
      const t = smooth(clamp(moment - i));
      const a = SHOTS[i], b = SHOTS[i + 1];
      const mix = (k: "view" | "turn" | "tilt" | "side" | "night" | "plan" | "build" | "life") => lerp(a[k], b[k], t);
      const night = mix("night");
      const build = mix("build") * intro;
      const life = mix("life") * clamp(intro * 2.4 - 1.4);

      pieces.forEach(({ o, y, from }) => {
        const k = clamp((build - from) / 0.2);
        o.visible = k > 0;
        o.position.y = y + (1 - settle(k)) * 2.6;
        o.scale.setScalar(Math.max(0.001, clamp(k * 2)));
      });
      living.forEach(({ o, from }) => {
        const k = clamp((life - from * 0.6) / 0.4);
        o.visible = k > 0;
        o.scale.setScalar(Math.max(0.001, settle(k)));
      });
      const plan = mix("plan");
      lines.visible = plan > 0.01;
      lines.children.forEach((m, n) => m.scale.setScalar(Math.max(0.001, smooth(clamp(plan * 1.7 - n * 0.06)))));

      // scrolling also drives the crane, the belt, the robot and the cars
      load.position.y = 7.1 - Math.sin(moment * 1.7) * 0.7;
      crane.rotation.y = Math.sin(moment * 1.3) * 0.16;
      boxes.forEach(({ raw, done, i: n }) => {
        const x = ((((n / 5 + moment * 0.42) % 1) + 1) % 1) * 6.2 - 3.1;
        raw.position.x = done.position.x = x;
        raw.visible = x < 0;
        done.visible = x >= 0;
      });
      shoulder.rotation.set(0, -1.7 + Math.sin(moment * 2.6) * 0.5, -0.25);
      elbow.rotation.z = -0.1 + Math.sin(moment * 3.1) * 0.22;
      cars[0].position.set(((moment * 5 + 5) % 16) - 8, 0, 0.36);
      cars[1].position.set(7 - ((moment * 4) % 14), 0, -0.36);
      cars[1].rotation.y = Math.PI;
      cars[2].position.set(0.36, 0, 7.4 - ((moment * 3) % 14));
      cars[2].rotation.y = Math.PI / 2;

      (scene.background as Color).copy(sky[0]).lerp(sky[1], night);
      ambient.intensity = lerp(2, 0.62, night);
      sun.intensity = lerp(2.3, 0.4, night);
      glow.emissiveIntensity = night * 0.95;
      lamp.intensity = night * 46;

      const wide = W >= 1024;
      const aspect = W / H;
      const view = Math.max(mix("view"), (mix("view") * 1.06) / (aspect * (wide ? 0.56 : 0.98)));
      camera.top = view / 2;
      camera.bottom = -view / 2;
      camera.right = (view * aspect) / 2;
      camera.left = -camera.right;
      const turn = MathUtils.degToRad(mix("turn") + pointer.x * 7);
      const tilt = MathUtils.degToRad(mix("tilt") + pointer.y * 3);
      look.set(lerp(a.at[0], b.at[0], t), lerp(a.at[1], b.at[1], t), lerp(a.at[2], b.at[2], t));
      camera.position.set(Math.sin(turn) * Math.cos(tilt), Math.sin(tilt), Math.cos(turn) * Math.cos(tilt)).multiplyScalar(60).add(look);
      camera.lookAt(look);
      // the world stands beside the text on wide screens; below the opening text and above the cards on phones
      const down = lerp(0.24, -0.17, clamp(moment));
      if (wide) camera.setViewOffset(W, H, -mix("side") * W * 0.225, 0, W, H);
      else camera.setViewOffset(W, H, 0, -down * H, W, H);
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((o) => o instanceof Mesh && o.geometry.dispose());
      Object.values(paint).forEach((m) => m.dispose());
      glow.dispose();
      renderer.dispose();
    },
  };
}
