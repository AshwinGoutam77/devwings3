/* The 3D scene of /home7: one laptop whose screen shows what the text beside it says.
   It is loaded only in the browser, after the text is already on the page. */
import {
  BoxGeometry, CanvasTexture, Color, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group, HemisphereLight, MathUtils, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, ShadowMaterial,
  Shape, ShapeGeometry, SphereGeometry, SRGBColorSpace, Vector3, WebGLRenderer, type Material,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { CHECK, FLOW, GROW, PAGE, SEARCH, SITE, drawScreens, type Rect } from "./screens";

/** What the visitor sees at one stop of the page. 0 = not there, 1 = fully there. */
type Shot = {
  at: [x: number, y: number, z: number];
  wide: number; // how much of the scene must fit beside the text
  tall: number;
  turn: number;
  tilt: number;
  side: 1 | -1; // scene on the right or left of the text
  dark: number;
  site: number; plan: number; layers: number; phone: number; search: number; flow: number; check: number; grow: number;
};
const none = { side: 1, dark: 0, site: 0, plan: 0, layers: 0, phone: 0, search: 0, flow: 0, check: 0, grow: 0 } as const;
const left = { ...none, side: -1, dark: 1 } as const;
export const SHOTS: Shot[] = [
  { ...none, at: [0.75, 2.35, 0.8], wide: 11.6, tall: 8.6, turn: -24, tilt: 13, site: 1, phone: 1 },
  { ...none, at: [1.5, 3.1, -2.6], wide: 14.6, tall: 10.4, turn: 40, tilt: 17, site: 1, layers: 1 },
  { ...none, at: [1.3, 2.3, 1], wide: 10.4, tall: 7.4, turn: 12, tilt: 7, site: 1, phone: 1 },
  { ...none, at: [0.5, 2.5, 1], wide: 11.4, tall: 7.8, turn: -20, tilt: 9, search: 1 },
  { ...none, at: [-0.4, 2.5, 1], wide: 11.2, tall: 7.8, turn: 20, tilt: 10, flow: 1 },
  { ...left, at: [-0.5, 2.5, 1], wide: 11.4, tall: 7.8, turn: 20, tilt: 12, check: 1 },
  { ...left, at: [-0.2, 2.4, 1], wide: 10.8, tall: 7.6, turn: 9, tilt: 15, plan: 1 },
  { ...left, at: [-0.6, 2.8, 1.6], wide: 12, tall: 8.8, turn: 34, tilt: 14, plan: 1, site: 0.66 },
  { ...left, at: [0.5, 2.9, 0.8], wide: 12.2, tall: 9, turn: -22, tilt: 10, site: 1, phone: 1, grow: 1 },
];

const U = 8 / PAGE.w; // size of one drawn pixel in the scene
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const land = (v: number) => 1 - (1 - v) ** 3;

const loadPhoto = (src: string) =>
  new Promise<HTMLImageElement | null>((done) => {
    const img = new Image();
    img.onload = () => done(img);
    img.onerror = () => done(null);
    img.src = src;
  });

export async function createWorld(canvas: HTMLCanvasElement, small: boolean) {
  const [photo] = await Promise.all([
    loadPhoto("/images/businesses-brands-approach.webp"),
    document.fonts.load('700 40px "Plus Jakarta Sans"').catch(() => null),
  ]);
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "low-power" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene();
  const skies = [new Color("#f3f5f3"), new Color("#0f1814")];
  const back = skies[0].clone();
  scene.background = back;
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.38;
  room.dispose();
  pmrem.dispose();
  const camera = new PerspectiveCamera(24, 1, 1, 90);

  const ambient = new HemisphereLight("#ffffff", "#cfd8d2", 0.75);
  const sun = new DirectionalLight("#ffffff", 1.75);
  sun.position.set(2.5, 15, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 7;
  scene.add(ambient, sun);

  /* ---------- small tools ---------- */
  const art = drawScreens(small ? 0.7 : 1, photo);
  const pictures = Object.fromEntries(
    Object.entries(art).map(([k, c]) => {
      const t = new CanvasTexture(c);
      t.colorSpace = SRGBColorSpace;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      return [k, t];
    }),
  ) as Record<keyof typeof art, CanvasTexture>;
  const metal = (color: string, roughness = 0.42, metalness = 0.35) => new MeshStandardMaterial({ color, roughness, metalness });
  const silver = metal("#a9b2ad", 0.38, 0.45), ink = metal("#141d19", 0.5, 0.2), glass = metal("#c9d1cc", 0.7, 0), lime = metal("#c2f440", 0.5, 0), green = metal("#4c9a37", 0.5, 0);
  const picture = (k: keyof typeof art) => new MeshBasicMaterial({ map: pictures[k], transparent: true });
  const solid = (g: ConstructorParameters<typeof Mesh>[0], m: Material, x = 0, y = 0, z = 0) => {
    const mesh = new Mesh(g, m);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    return mesh;
  };
  const slab = (w: number, h: number, d: number, r: number, m: Material, x = 0, y = 0, z = 0) =>
    solid(new RoundedBoxGeometry(w, h, d, 5, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z);
  const rounded = (w: number, h: number, r: number) => {
    const s = new Shape();
    s.moveTo(-w / 2 + r, -h / 2).lineTo(w / 2 - r, -h / 2).absarc(w / 2 - r, -h / 2 + r, r, -Math.PI / 2, 0, false)
      .lineTo(w / 2, h / 2 - r).absarc(w / 2 - r, h / 2 - r, r, 0, Math.PI / 2, false)
      .lineTo(-w / 2 + r, h / 2).absarc(-w / 2 + r, h / 2 - r, r, Math.PI / 2, Math.PI, false)
      .lineTo(-w / 2, -h / 2 + r).absarc(-w / 2 + r, -h / 2 + r, r, Math.PI, Math.PI * 1.5, false);
    return s;
  };
  /** A flat rounded picture. `rect` is the part of the drawing that it shows. */
  const face = (m: Material, [px, py, pw, ph]: Rect, size: { w: number; h: number }, unit: number, r: number) => {
    const g = new ShapeGeometry(rounded(pw * unit, ph * unit, r), 8);
    const pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, (px + pw / 2 + pos.getX(i) / unit) / size.w, 1 - (py + ph / 2 - pos.getY(i) / unit) / size.h);
    return new Mesh(g, m);
  };

  /* ---------- the ground only catches shadows ---------- */
  const shade = new ShadowMaterial({ opacity: 0.1 });
  const ground = new Mesh(new PlaneGeometry(60, 60), shade);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  /* ---------- the laptop ---------- */
  const base = slab(8.5, 0.24, 5.5, 0.12, silver, 0, 0.12, 2.85);
  const keys = new Mesh(new PlaneGeometry(8.1, 5.06), new MeshStandardMaterial({ map: pictures.keys, roughness: 0.6 }));
  keys.rotation.x = -Math.PI / 2;
  keys.position.set(0, 0.245, 2.85);
  keys.receiveShadow = true;
  const lid = new Group();
  lid.position.set(0, 0.2, 0);
  lid.rotation.x = -0.12;
  const Y = 2.72; // middle of the screen
  const wall = solid(new PlaneGeometry(8, 5), glass, 0, Y, 0.105);
  wall.castShadow = false;
  lid.add(slab(8.5, 5.5, 0.18, 0.22, silver, 0, Y, -0.02), slab(8.3, 5.3, 0.06, 0.16, ink, 0, Y, 0.066), wall);
  scene.add(base, keys, lid);

  const planMat = picture("plan");
  const plan = new Mesh(new PlaneGeometry(8, 5), planMat);
  plan.position.set(0, Y, 0.112);
  lid.add(plan);

  /* ---------- the parts that appear on the screen ---------- */
  type Set = "site" | "search" | "flow" | "check" | "grow";
  const tiles: { set: Set; from: number; o: Group; x: number; y: number; z: number; mats: Material[]; body: Mesh }[] = [];
  const tile = (set: Set, from: number, rect: Rect, lift = 0, place?: [x: number, y: number], size = PAGE) => {
    const [x, y, w, h] = rect;
    const front = picture(set);
    const edge = metal("#b9c2bc", 0.6, 0);
    edge.transparent = true;
    const o = new Group();
    const body = solid(new ExtrudeGeometry(rounded(w * U, h * U, 0.13), { depth: 0.09, bevelEnabled: false, curveSegments: 6 }), edge);
    const top = face(front, rect, size, U, 0.13);
    top.position.z = 0.092;
    o.add(body, top);
    lid.add(o);
    const at = place ?? [(x + w / 2 - PAGE.w / 2) * U, Y + (PAGE.h / 2 - y - h / 2) * U];
    tiles.push({ set, from, o, x: at[0], y: at[1], z: 0.12 + lift, mats: [front, edge], body });
    return tiles[tiles.length - 1];
  };
  (["menu", "title", "photo", "orders", "bookings", "messages"] as const).forEach((k, i) => tile("site", i * 0.13, SITE[k]));
  tile("search", 0, SEARCH.bar, 0.12);
  const ours = tile("search", 0.3, SEARCH.ours, 0.5);
  const others = [tile("search", 0.15, SEARCH.second), tile("search", 0.2, SEARCH.third)];
  tile("search", 0.4, SEARCH.chart, 0.16);
  (["ask", "ai", "team", "done"] as const).forEach((k, i) => tile("flow", i * 0.16, FLOW[k], k === "ai" ? 0.75 : 0.45));
  (["goals", "users", "systems"] as const).forEach((k, i) => tile("check", i * 0.2, CHECK[k], 0.3));
  tile("grow", 0.1, GROW, 1.1, [-3.9, 5.55], { w: GROW[2], h: GROW[3] });

  /* the line between the steps of the workflow, and the message that travels along it */
  const route = [[380, 265], [1220, 265], [1220, 735], [380, 735]].map(([x, y]) => new Vector3((x - 800) * U, Y + (500 - y) * U, 0.42));
  const pipes = route.slice(1).map((b, i) => {
    const a = route[i];
    const long = a.distanceTo(b);
    const flat = a.y === b.y;
    const p = solid(new BoxGeometry(flat ? long : 0.07, flat ? 0.07 : long, 0.07), green);
    p.position.copy(a).lerp(b, 0.5);
    lid.add(p);
    return p;
  });
  const message = solid(new SphereGeometry(0.17, 24, 16), lime);
  lid.add(message);

  /* ---------- the layers behind the screen ---------- */
  const api = new Group();
  const apiFace = face(picture("api"), [0, 0, PAGE.w, PAGE.h], PAGE, U, 0.22);
  apiFace.position.z = 0.1;
  api.add(slab(8, 5, 0.18, 0.09, ink), apiFace);
  const store = new Group();
  [-1, 0, 1].forEach((n) => {
    const f = n
      ? new Mesh(new PlaneGeometry(0.1, 0.1), lime)
      : face(picture("store"), [0, 0, 1440, 270], { w: 1440, h: 270 }, 7.6 / 1440, 0.12);
    f.position.set(0, n * 1.68, 0.72);
    store.add(slab(8, 1.5, 1.4, 0.14, glass, 0, n * 1.68, 0), f);
    for (let k = 0; k < 3; k++) store.add(slab(0.16, 0.16, 0.05, 0.02, k ? green : lime, 4.02, n * 1.68 + 0.36, 0.3 - k * 0.3));
    if (n) for (let k = 0; k < 7; k++) store.add(slab(0.32, 0.8, 0.05, 0.02, silver, -3.3 + k * 0.62, n * 1.68, 0.71));
  });
  const wires = [[-3.4, 1.9], [3.4, 1.9], [-3.4, -1.9], [3.4, -1.9]].map(([x, y]) => {
    const w = solid(new CylinderGeometry(0.035, 0.035, 1, 10), green);
    lid.add(w);
    return { w, from: new Vector3(x, Y + y, 0), to: new Vector3(x + 1.9, Y + 0.9 + y * 0.86, -7) };
  });
  lid.add(api, store);

  /* ---------- the phone ---------- */
  const phone = new Group();
  const phoneFace = face(picture("phone"), [0, 0, 560, 1160], { w: 560, h: 1160 }, 1.72 / 560, 0.2);
  phoneFace.position.z = 0.115;
  phone.add(slab(1.92, 3.76, 0.2, 0.1, ink), phoneFace);
  scene.add(phone);

  /* ---------- drawing one moment ---------- */
  let W = 1, H = 1;
  const desk = window.matchMedia("(min-width: 1024px)"); // the same rule as in home7.module.css
  const look = new Vector3();
  const tip = new Vector3();
  const up = new Vector3(0, 1, 0);
  const lerp = MathUtils.lerp;

  return {
    resize(width: number, height: number) {
      W = width;
      H = height;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.75 : 2));
      renderer.setSize(W, H, false);
    },
    /** `moment` runs through SHOTS (1.5 is half way between shot 1 and 2). `intro` builds the first page on arrival.
        `under` is where the opening text ends on the screen, in pixels. */
    draw(moment: number, intro: number, pointer: { x: number; y: number }, under: number) {
      const i = Math.min(SHOTS.length - 2, Math.max(0, Math.floor(moment)));
      const raw = clamp(moment - i);
      const t = smooth(raw);
      const a = SHOTS[i], b = SHOTS[i + 1];
      type Num = Exclude<keyof Shot, "at">;
      const mix = (k: Num) => lerp(a[k], b[k], t);
      // what leaves the screen leaves first, then the new parts arrive
      const swap = (k: Num) => (a[k] === b[k] ? a[k] : a[k] > b[k] ? lerp(a[k], b[k], clamp(raw * 2.2)) : lerp(a[k], b[k], clamp(raw * 1.9 - 0.9)));
      const show: Record<Set, number> = { site: Math.min(swap("site"), intro), search: swap("search"), flow: swap("flow"), check: swap("check"), grow: swap("grow") };

      tiles.forEach(({ set, from, o, x, y, z, mats, body }) => {
        const k = clamp((show[set] - from * 0.9) / 0.34);
        const e = land(k);
        o.visible = k > 0;
        o.position.set(x + (1 - e) * x * 0.16, y + (1 - e) * 0.9, z + (1 - e) * 3.2);
        o.rotation.x = (1 - e) * -0.35;
        body.castShadow = k > 0.45;
        mats.forEach((m) => { m.opacity = clamp(k * 3.2); });
      });
      // the visitor's own result climbs from the third place to the first
      const climb = smooth(clamp(show.search * 1.7 - 0.7));
      const step = (SEARCH.second[1] - SEARCH.ours[1]) * U;
      ours.o.position.y -= (1 - climb) * step * 2;
      others.forEach((o) => { o.o.position.y += (1 - climb) * step; });

      const drawn = Math.max(swap("plan"), i === 0 && raw < 0.5 ? clamp(1.9 - intro * 1.9) : 0);
      planMat.opacity = drawn;
      plan.visible = drawn > 0.01;

      const line = clamp(show.flow * 2 - 1);
      pipes.forEach((p, n) => {
        const k = clamp(line * 3 - n);
        p.visible = k > 0.01;
        p.scale.setScalar(1);
        if (n % 2) p.scale.y = Math.max(0.001, k); else p.scale.x = Math.max(0.001, k);
      });
      message.visible = line > 0.5;
      const trip = ((((moment - 3.62) * 2.1) % 1) + 1) % 1 * 3;
      const leg = Math.min(2, Math.floor(trip));
      message.position.copy(route[leg]).lerp(route[leg + 1], trip - leg);

      const layers = smooth(mix("layers"));
      api.visible = store.visible = layers > 0.01;
      api.position.set(layers * 0.7, Y + layers * 0.35, -0.3 - layers * 3.1);
      store.position.set(layers * 1.9, Y + layers * 0.9, -0.9 - layers * 6.6);
      store.scale.setScalar(lerp(0.8, 1, layers));
      wires.forEach(({ w, from, to }) => {
        w.visible = layers > 0.05;
        tip.copy(from).lerp(to, layers);
        w.scale.y = Math.max(0.001, from.distanceTo(tip));
        w.position.copy(from).lerp(tip, 0.5);
        w.quaternion.setFromUnitVectors(up, tip.sub(from).normalize());
      });

      const p = land(clamp(swap("phone") * clamp(intro * 2.2 - 1.2)));
      phone.visible = p > 0.01;
      phone.position.set(lerp(6.4, 5.05, p), 1.98, 2.5);
      phone.rotation.set(-0.1, lerp(-1.4, -0.16, p), 0);
      phone.scale.setScalar(lerp(0.7, 1, p));

      const dark = mix("dark");
      back.copy(skies[0]).lerp(skies[1], dark);
      ambient.intensity = lerp(0.75, 0.55, dark);
      sun.intensity = lerp(1.75, 1.5, dark);
      shade.opacity = lerp(0.1, 0.4, dark);

      const wide = desk.matches;
      const aspect = W / H;
      // on phones the laptop first stands right under the opening text, then moves above the cards
      const first = 1 - smooth(clamp(moment));
      const free = Math.max(0.3, 1 - Math.max(0, under + scrollY) / H);
      const middle = lerp(0.31, under / H + free / 2, first);
      const view = Math.max(mix("tall") / (wide ? 0.82 : lerp(0.5, free * 0.94, first)), mix("wide") / (aspect * (wide ? 0.52 : 0.85)));
      const turn = MathUtils.degToRad(mix("turn") + pointer.x * 6);
      const tilt = MathUtils.degToRad(mix("tilt") + pointer.y * 3);
      const far = view / 2 / Math.tan(MathUtils.degToRad(camera.fov / 2));
      look.set(lerp(a.at[0], b.at[0], t), lerp(a.at[1], b.at[1], t), lerp(a.at[2], b.at[2], t));
      camera.aspect = aspect;
      camera.far = far + 40;
      camera.position.set(Math.sin(turn) * Math.cos(tilt), Math.sin(tilt), Math.cos(turn) * Math.cos(tilt)).multiplyScalar(far).add(look);
      camera.lookAt(look);
      if (wide) camera.setViewOffset(W, H, -mix("side") * W * 0.225, 0, W, H);
      else camera.setViewOffset(W, H, 0, (0.5 - middle) * H, W, H);
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((o) => {
        if (!(o instanceof Mesh)) return;
        o.geometry.dispose();
        (o.material as Material).dispose();
      });
      Object.values(pictures).forEach((p) => p.dispose());
      env.dispose();
      renderer.dispose();
    },
  };
}
