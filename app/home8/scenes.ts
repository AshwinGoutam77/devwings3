/* The pictures on the turning wall (Wall.tsx). Everything is drawn as shapes and text at the real screen
   resolution, so it stays sharp. `t` is the time in seconds since the picture arrived. */
export type Box = { x: number; y: number; w: number; h: number };
export type Scene = {
  back: string; dark?: boolean; length: number;
  /** returns true while something still moves after `length` */
  draw: (c: Pen, box: Box, t: number) => boolean | void;
  /** the face that opens when this point is clicked */
  pick?: (box: Box, x: number, y: number) => number | undefined;
};
/** `mouse` is the pointer position on the wall, or undefined */
export type Pen = CanvasRenderingContext2D & { family?: string; mouse?: { x: number; y: number }; calm?: boolean };

const INK = "#10241a", NIGHT = "#101915", PAPER = "#f2f4f1", STONE = "#e9e4db", MIST = "#dde5e6", PEACH = "#f4d3c3";
const WHITE = "#ffffff", LINE = "#dfe5e0", GREY = "#66736b", LIME = "#c2f440", GREEN = "#367f23", ORANGE = "#ff5e29";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** 0 to 1, starting at `from` seconds and taking `time` seconds */
const go = (t: number, from: number, time = 0.7) => 1 - Math.pow(1 - clamp((t - from) / time), 4);
const glide = (t: number, from: number, time = 0.9) => { const k = clamp((t - from) / time); return k * k * k * (k * (6 * k - 15) + 10); };

function rect(c: Pen, x: number, y: number, w: number, h: number, r: number, fill: string, line = "") {
  if (w <= 0 || h <= 0) return;
  c.beginPath();
  c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (line) { c.strokeStyle = line; c.lineWidth = 1.5; c.stroke(); }
}
function text(c: Pen, words: string, x: number, y: number, size: number, color: string, weight = 600, align: CanvasTextAlign = "left") {
  c.font = `${weight} ${size}px ${c.family}`;
  c.fillStyle = color;
  c.textAlign = align;
  c.textBaseline = "middle";
  c.fillText(words, x, y);
}
function card(c: Pen, x: number, y: number, w: number, h: number, r = 18, fill = WHITE) {
  c.save();
  c.shadowColor = "rgba(16,36,26,0.16)";
  c.shadowBlur = 36;
  c.shadowOffsetY = 16;
  rect(c, x, y, w, h, r, fill);
  c.restore();
}
/** Draws `paint` inside a rounded window */
function inside(c: Pen, x: number, y: number, w: number, h: number, r: number, paint: () => void) {
  c.save();
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.clip();
  paint();
  c.restore();
}
/** Moves in from below while fading in */
function enter(c: Pen, k: number, paint: () => void, dx = 0, dy = 40) {
  if (k <= 0) return;
  c.save();
  c.globalAlpha *= clamp(k * 1.6);
  c.translate(dx * (1 - k), dy * (1 - k));
  paint();
  c.restore();
}
/** Scales a W by H drawing into the free space */
function fit(c: Pen, box: Box, W: number, H: number, paint: () => void) {
  const k = Math.min(box.w / W, box.h / H);
  c.save();
  c.translate(box.x + (box.w - W * k) / 2, box.y + (box.h - H * k) / 2);
  c.scale(k, k);
  paint();
  c.restore();
}
function tick(c: Pen, x: number, y: number, r: number, k = 1, fill = LIME, line = INK) {
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill();
  c.save();
  c.strokeStyle = line; c.lineWidth = r * 0.24; c.lineCap = c.lineJoin = "round";
  c.setLineDash([r * 1.6]); c.lineDashOffset = r * 1.6 * (1 - k);
  c.beginPath(); c.moveTo(x - r * 0.42, y + r * 0.04); c.lineTo(x - r * 0.1, y + r * 0.36); c.lineTo(x + r * 0.46, y - r * 0.32); c.stroke();
  c.restore();
}
/** A path that draws itself */
function trace(c: Pen, points: number[][], k: number, color: string, width = 2) {
  if (k <= 0) return;
  let left = 0;
  const sizes = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
  left = sizes.reduce((a, b) => a + b, 0) * k;
  c.beginPath(); c.moveTo(points[0][0], points[0][1]);
  sizes.forEach((size, i) => {
    if (left <= 0) return;
    const part = Math.min(1, left / size), [a, b] = [points[i], points[i + 1]];
    c.lineTo(lerp(a[0], b[0], part), lerp(a[1], b[1], part));
    left -= size;
  });
  c.strokeStyle = color; c.lineWidth = width; c.lineJoin = c.lineCap = "round"; c.stroke();
}
function mark(c: Pen, x: number, y: number, s: number) {
  rect(c, x, y, s, s, s * 0.28, INK);
  rect(c, x + s * 0.27, y + s * 0.27, s * 0.46, s * 0.46, s * 0.23, LIME);
}

/* Furniture for the example shop */
function lamp(c: Pen, x: number, y: number, s: number, shade = ORANGE) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = INK; c.lineWidth = 4; c.lineCap = "round";
  c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -150); c.stroke();
  rect(c, -34, -6, 68, 8, 4, INK);
  c.beginPath(); c.moveTo(-26, -210); c.lineTo(26, -210); c.lineTo(52, -142); c.lineTo(-52, -142); c.closePath(); c.fillStyle = shade; c.fill();
  c.restore();
}
function chair(c: Pen, x: number, y: number, s: number, body = INK) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = "#a9764f"; c.lineWidth = 8; c.lineCap = "round";
  c.beginPath(); c.moveTo(-62, -40); c.lineTo(-72, 0); c.moveTo(62, -40); c.lineTo(72, 0); c.stroke();
  rect(c, -62, -170, 124, 120, 34, body);
  rect(c, -88, -104, 40, 68, 20, body); rect(c, 48, -104, 40, 68, 20, body);
  rect(c, -58, -82, 116, 42, 16, "#2d4a3b");
  c.restore();
}
function vase(c: Pen, x: number, y: number, s: number, body = "#c98d6b") {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = INK; c.lineWidth = 3; c.lineCap = "round";
  for (const [a, b] of [[-26, -150], [4, -172], [30, -142]]) { c.beginPath(); c.moveTo(0, -70); c.quadraticCurveTo(a * 0.2, -120, a, b); c.stroke(); c.beginPath(); c.arc(a, b, 9, 0, 7); c.fillStyle = WHITE; c.fill(); c.stroke(); }
  c.beginPath(); c.moveTo(-14, -82); c.lineTo(14, -82); c.bezierCurveTo(14, -62, 40, -54, 34, -22); c.quadraticCurveTo(30, 0, 14, 0); c.lineTo(-14, 0); c.quadraticCurveTo(-30, 0, -34, -22); c.bezierCurveTo(-40, -54, -14, -62, -14, -82); c.fillStyle = body; c.fill();
  c.restore();
}

/* ---------- Hero: four tall columns, one for each service ---------- */
const TOWERS: { name: string; tall: number; back: string; paint: (c: Pen, H: number, t: number) => void }[] = [
  {
    name: "Software", tall: 0.76, back: INK,
    paint(c, H, t) {
      rect(c, 18, 20, 164, 150, 16, "#1d3528");
      [0.4, 0.62, 0.5, 0.78, 1].forEach((v, i) => { const h = 104 * v * go(t, 0.9 + i * 0.09); rect(c, 34 + i * 27, 154 - h, 18, h, 5, i === 4 ? LIME : "#6e8478"); });
      for (let y = 188, i = 0; y < H; y += 58, i++) enter(c, go(t, 1.1 + i * 0.1), () => {
        rect(c, 18, y, 164, 48, 12, "#1d3528");
        rect(c, 30, y + 13, 22, 22, 7, ["#f4d3c3", "#dde5e6", "#e9e4db"][i % 3]);
        rect(c, 62, y + 15, 54, 7, 4, WHITE); rect(c, 62, y + 28, 36, 6, 3, "#6e8478");
        if (i % 3 === 0) tick(c, 162, y + 24, 9); else rect(c, 142, y + 18, 28, 12, 6, "#4c6156");
      }, 0, 20);
    },
  },
  {
    name: "Websites", tall: 1, back: WHITE,
    paint(c, H, t) {
      mark(c, 18, 18, 18); rect(c, 118, 24, 26, 6, 3, LINE); rect(c, 152, 24, 30, 6, 3, LINE);
      rect(c, 12, 50, 176, 230, 18, STONE);
      lamp(c, 146, 264, lerp(0.6, 0.86, go(t, 1)));
      chair(c, 72, 264, lerp(0.5, 0.62, go(t, 1.1)));
      rect(c, 18, 300, 150, 13, 6, INK); rect(c, 18, 321, 104, 13, 6, INK);
      rect(c, 18, 350, 132, 7, 4, LINE); rect(c, 18, 365, 112, 7, 4, LINE);
      enter(c, go(t, 1.4), () => { rect(c, 18, 390, 84, 30, 15, LIME); rect(c, 38, 402, 44, 6, 3, INK); }, 0, 14);
      for (let y = 444, i = 0; y < H; y += 116, i++) {
        rect(c, 12, y, 84, 104, 14, i % 2 ? MIST : PEACH); rect(c, 104, y, 84, 104, 14, i % 2 ? STONE : MIST);
        vase(c, 54, y + 92, 0.5, i % 2 ? INK : "#c98d6b"); lamp(c, 146, y + 92, 0.4, i % 2 ? GREEN : INK);
      }
    },
  },
  {
    name: "Search", tall: 0.62, back: MIST,
    paint(c, H, t) {
      rect(c, 14, 18, 172, 38, 19, WHITE);
      c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(34, 36, 6, 0, 7); c.moveTo(39, 41); c.lineTo(43, 45); c.stroke();
      rect(c, 54, 33, 92 * go(t, 1, 0.9), 7, 4, INK);
      const up = glide(t, 1.8);
      [[lerp(2, 0, up), 1], [lerp(0, 1, up), 0], [lerp(1, 2, up), 0]].reverse().forEach(([row, ours]) => {
        const y = 70 + row * 76;
        rect(c, 14, y, 172, 66, 14, ours ? INK : "#eef2f2");
        rect(c, 28, y + 16, 70, 8, 4, ours ? LIME : "#a9b5b6"); rect(c, 28, y + 32, 124, 6, 3, ours ? "#8fa398" : "#cbd4d5"); rect(c, 28, y + 44, 96, 6, 3, ours ? "#8fa398" : "#cbd4d5");
      });
      if (H < 380) return;
      rect(c, 14, 298, 172, H - 312, 14, WHITE); rect(c, 28, 314, 60, 8, 4, INK);
      const base = H - 34, tall = H - 312 - 74;
      trace(c, [[30, base], [66, base - tall * 0.3], [98, base - tall * 0.24], [136, base - tall * 0.7], [170, base - tall]], glide(t, 2), GREEN, 5);
    },
  },
  {
    name: "AI", tall: 0.88, back: PEACH,
    paint(c, H, t) {
      const says: [number, number, number][] = [[0, 118, 48], [1, 138, 66], [0, 92, 40], [1, 126, 54], [0, 130, 48], [1, 104, 48], [0, 110, 48], [1, 130, 60], [0, 124, 48], [1, 112, 48], [0, 96, 40], [1, 136, 54], [0, 118, 48], [1, 124, 48], [0, 104, 48]];
      let y = 24;
      says.forEach(([ours, w, h], i) => {
        const x = ours ? 184 - w : 16, top = y;
        if (top < H) enter(c, go(t, 1 + i * 0.22), () => {
          rect(c, x, top, w, h, 16, ours ? INK : WHITE);
          for (let line = 0, at = top + 15; at < top + h - 10; line++, at += 14) rect(c, x + 14, at, (w - 28) * [1, 0.72, 0.5][line % 3], 6, 3, ours ? (line ? "#8fa398" : LIME) : "#c5cdc8");
        }, ours ? 24 : -24, 0);
        y += h + 14;
      });
    },
  },
];

const lift = [0, 0, 0, 0];
const plan = (box: Box) => { const gap = Math.max(6, box.w * 0.022); return { gap, cw: (box.w - gap * 3) / 4 }; };

const hero: Scene = {
  back: PAPER, length: 5,
  pick(box, x, y) {
    const { gap, cw } = plan(box), i = Math.floor((x - box.x) / (cw + gap));
    return i >= 0 && i < 4 && y > box.y ? i + 1 : undefined;
  },
  draw(c, box, t) {
    const { x, y, w, h } = box, { gap, cw } = plan(box), k = cw / 200, name = Math.max(11, Math.min(17, cw * 0.1));
    const over = c.mouse && c.mouse.x > x - gap && c.mouse.y > y;
    // a wave runs through the columns once, to show that they react
    const wave = t > 2.4 && t < 4.4 && !c.calm ? x + w * lerp(-0.2, 1.25, (t - 2.4) / 2) : undefined, focus = over ? c.mouse!.x : wave;
    let moving = false;
    TOWERS.forEach((tower, i) => {
      const middle = x + i * (cw + gap) + cw / 2, goal = focus === undefined ? 0 : Math.exp(-(((focus - middle) / (cw * 0.95)) ** 2)) * (over ? 1 : 0.55);
      lift[i] += (goal - lift[i]) * 0.11;
      if (Math.abs(goal - lift[i]) < 0.002) lift[i] = goal; else moving = true;
      const tall = (h - name * 2.2) * lerp(tower.tall, 1, lift[i]), up = go(t, 0.1 + i * 0.13, 1.3), left = x + i * (cw + gap), top = y + h - tall * up;
      c.save();
      c.globalAlpha = clamp(up * 1.5);
      text(c, tower.name, left + 2, top - name * 1.15, name, INK, 700);
      c.restore();
      inside(c, left, top, cw, tall + 60, 26 * k, () => {
        c.fillStyle = tower.back; c.fillRect(left, top, cw, tall + 60);
        c.translate(left, top); c.scale(k, k);
        tower.paint(c, tall / k, t);
      });
      if (over && lift[i] > 0.6) rect(c, left + 2, top - name * 0.42, cw * 0.32 * clamp((lift[i] - 0.6) * 2.6), 3, 1.5, GREEN);
    });
    return moving;
  },
};

/* ---------- Services ---------- */
const software: Scene = {
  back: NIGHT, dark: true, length: 4.2,
  draw: (c, box, t) => fit(c, box, 720, 620, () => {
    enter(c, go(t, 0), () => {
      card(c, 0, 20, 620, 420, 22);
      inside(c, 0, 20, 620, 420, 22, () => {
        c.fillStyle = PAPER; c.fillRect(0, 20, 150, 420);
        mark(c, 24, 44, 28);
        ["Orders", "Stock", "Customers", "Reports"].forEach((n, i) => { if (!i) rect(c, 12, 98, 126, 40, 12, INK); text(c, n, 28, 118 + i * 46, 16, i ? GREY : WHITE); });
        text(c, "Orders", 178, 60, 27, INK, 700);
        [["New today", 48], ["Packed", 36], ["Sent", 29]].forEach(([n, v], i) => {
          rect(c, 178 + i * 122, 90, 112, 84, 14, [LIME, MIST, STONE][i]);
          text(c, String(Math.round(+v * go(t, 0.4 + i * 0.12, 1.2))), 193 + i * 122, 122, 29, INK, 700);
          text(c, String(n), 193 + i * 122, 153, 14, INK);
        });
        ["Oak chair", "Floor lamp", "Clay vase", "Side table"].forEach((n, i) => {
          const y = 194 + i * 58, state = t < 2.1 + i * 0.3 ? 0 : 1;
          enter(c, go(t, 0.7 + i * 0.1), () => {
            rect(c, 178, y, 356, 48, 12, "", LINE);
            text(c, n, 196, y + 25, 16, INK, 700); text(c, `Order ${1042 + i}`, 296, y + 25, 15, GREY, 500);
            rect(c, 430, y + 10, 94, 28, 14, state ? "#e2f5c4" : "#f6e3da");
            text(c, state ? "Sent" : "Packing", 477, y + 25, 14, INK, 600, "center");
          }, 0, 18);
        });
      });
    });
    // the parts that work together behind the screen
    [["Payments", 96], ["Accounts", 300], ["Email", 504]].forEach(([n, x], i) => {
      const at = +x, k = go(t, 1.3 + i * 0.16);
      trace(c, [[at + 60, 440], [at + 60, 512]], glide(t, 1.3 + i * 0.16, 0.6), LIME, 3);
      enter(c, k, () => { rect(c, at - 20, 512, 160, 64, 16, "#22332a"); tick(c, at + 12, 544, 12, glide(t, 1.8 + i * 0.16, 0.5)); text(c, String(n), at + 34, 545, 17, WHITE); });
    });
    enter(c, go(t, 0.5), () => {
      card(c, 556, 124, 164, 330, 28, INK); rect(c, 563, 131, 150, 316, 22, WHITE);
      text(c, "Order 1042", 580, 162, 16, INK, 700);
      rect(c, 577, 184, 122, 112, 14, STONE); chair(c, 638, 284, 0.5);
      text(c, "Oak chair", 580, 320, 15, INK, 700); text(c, "Ready to send", 580, 342, 13, GREY, 500);
      const sent = t > 2.1; rect(c, 577, 390, 122, 40, 20, sent ? INK : LIME); text(c, sent ? "Sent" : "Send", 638, 411, 15, sent ? WHITE : INK, 700, "center");
    }, 50, 0);
  }),
};

const websites: Scene = {
  back: STONE, length: 3,
  draw: (c, box, t) => fit(c, box, 720, 620, () => {
    enter(c, go(t, 0), () => {
      card(c, 0, 20, 640, 560, 22);
      inside(c, 0, 20, 640, 560, 22, () => {
        mark(c, 26, 42, 26); text(c, "Your Brand", 62, 56, 18, INK, 700);
        ["Shop", "Rooms", "About"].forEach((n, i) => text(c, n, 380 + i * 74, 56, 15, GREY));
        c.fillStyle = PEACH; c.fillRect(0, 92, 640, 290);
        c.fillStyle = "#e6b9a4"; c.fillRect(0, 338, 640, 44);
        text(c, "Furniture for", 30, 158, 37, INK, 700); text(c, "real homes", 30, 202, 37, INK, 700);
        text(c, "Made to order, delivered to you.", 31, 246, 15, INK, 500);
        rect(c, 30, 274, 122, 42, 21, INK); text(c, "Shop now", 91, 296, 15, WHITE, 700, "center");
        const k = go(t, 0.4, 1);
        chair(c, 402, 364, 1.12 * lerp(0.9, 1, k)); lamp(c, 516, 364, 1.08 * lerp(0.8, 1, go(t, 0.55, 1)));
        [[STONE, "Clay vase"], [MIST, "Desk lamp"], [PAPER, "Reading chair"]].forEach(([back, n], i) => enter(c, go(t, 0.7 + i * 0.14), () => {
          const x = 26 + i * 200; rect(c, x, 402, 188, 124, 14, back);
          if (i === 0) vase(c, x + 94, 514, 0.6); if (i === 1) lamp(c, x + 94, 514, 0.5, GREEN); if (i === 2) chair(c, x + 94, 516, 0.62, "#7a4a34");
          text(c, n, x + 4, 548, 15, INK, 600);
        }));
      });
    });
    enter(c, go(t, 0.6), () => {
      card(c, 552, 216, 168, 350, 30, INK);
      inside(c, 559, 223, 154, 336, 24, () => {
        c.fillStyle = WHITE; c.fillRect(559, 223, 154, 336);
        mark(c, 573, 238, 20); [0, 6, 12].forEach((y) => rect(c, 682, 241 + y, 18, 2.5, 1, INK));
        c.fillStyle = PEACH; c.fillRect(559, 270, 154, 142); chair(c, 636, 402, 0.68);
        text(c, "Furniture for", 573, 434, 18, INK, 700); text(c, "real homes", 573, 456, 18, INK, 700);
        rect(c, 573, 484, 126, 40, 20, LIME); text(c, "Shop now", 636, 505, 14, INK, 700, "center");
      });
    }, 60, 0);
  }),
};

const search: Scene = {
  back: MIST, length: 4.4,
  draw: (c, box, t) => fit(c, box, 720, 620, () => {
    const words = "furniture shop near me";
    enter(c, go(t, 0), () => {
      card(c, 0, 10, 560, 68, 34);
      c.strokeStyle = INK; c.lineWidth = 3.5; c.lineCap = "round"; c.beginPath(); c.arc(36, 42, 9, 0, 7); c.moveTo(43, 49); c.lineTo(50, 56); c.stroke();
      text(c, words.slice(0, Math.round(words.length * clamp((t - 0.3) / 1))), 70, 45, 21, INK, 500);
    });
    const up = glide(t, 1.7, 1.1), ours = lerp(2, 0, up);
    ([["Other shop", lerp(0, 1, up)], ["Another shop", lerp(1, 2, up)], ["Your Brand", ours]] as [string, number][]).forEach(([n, row], i) => enter(c, go(t, 0.7 + i * 0.12), () => {
      const y = 104 + row * 128, us = i === 2;
      if (us) card(c, 0, y, 560, 112, 20, INK); else rect(c, 0, y, 560, 112, 20, "#f0f4f4");
      rect(c, 24, y + 24, 64, 64, 14, us ? PEACH : "#cfd9da"); if (us) chair(c, 56, y + 82, 0.31, "#7a4a34");
      text(c, n, 110, y + 38, 22, us ? WHITE : GREY, 700);
      rect(c, 110, y + 60, 290, 8, 4, us ? "#5f7569" : "#cfd9da"); rect(c, 110, y + 78, 210, 8, 4, us ? "#5f7569" : "#cfd9da");
      if (us) { rect(c, 476, y + 34, 60, 44, 22, LIME); text(c, String(Math.round(ours) + 1), 506, y + 57, 24, INK, 700, "center"); }
    }));
    enter(c, go(t, 1.2), () => {
      card(c, 330, 398, 390, 212, 22);
      text(c, "Visitors", 356, 430, 18, INK, 700);
      [0, 1, 2].forEach((i) => rect(c, 356, 470 + i * 44, 338, 1.5, 0, LINE));
      const line = [[356, 566], [410, 556], [466, 560], [524, 532], [580, 520], [636, 484], [690, 462]], k = glide(t, 2.1, 1.5);
      c.save(); c.beginPath(); c.rect(356, 400, 338 * k, 210); c.clip();
      c.beginPath(); c.moveTo(356, 584); line.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(690, 584); c.closePath(); c.fillStyle = "#e9f8cb"; c.fill(); c.restore();
      trace(c, line, k, GREEN, 4);
      if (k > 0.98) { c.beginPath(); c.arc(690, 462, 8, 0, 7); c.fillStyle = GREEN; c.fill(); c.strokeStyle = WHITE; c.lineWidth = 3; c.stroke(); }
    });
  }),
};

const ai: Scene = {
  back: "#17211c", dark: true, length: 4.8,
  draw: (c, box, t) => fit(c, box, 720, 620, () => {
    const steps = [["New enquiry", "“Do you deliver on Saturday?”"], ["AI writes a draft", "Checks your delivery days"], ["Your team approves", "One click, or change it first"], ["Reply sent", "“Yes, we deliver until 6 pm.”"]];
    steps.forEach(([title, note], i) => {
      const x = i * 92, y = 8 + i * 156, at = 0.2 + i * 0.95;
      if (i) trace(c, [[x - 46, y - 32], [x - 46, y + 62], [x - 4, y + 62]], glide(t, at - 0.35, 0.6), LIME, 3);
      enter(c, go(t, at), () => {
        rect(c, x, y, 440, 124, 24, [WHITE, LIME, WHITE, PEACH][i]);
        const [ix, iy] = [x + 56, y + 62];
        rect(c, ix - 32, iy - 32, 64, 64, 18, INK);
        c.strokeStyle = LIME; c.fillStyle = LIME; c.lineWidth = 3.5; c.lineCap = c.lineJoin = "round"; c.beginPath();
        if (i === 0) { c.roundRect(ix - 16, iy - 11, 32, 23, 4); c.moveTo(ix - 14, iy - 8); c.lineTo(ix, iy + 3); c.lineTo(ix + 14, iy - 8); c.stroke(); }
        if (i === 1) { c.moveTo(ix, iy - 17); c.quadraticCurveTo(ix + 2, iy - 2, ix + 17, iy); c.quadraticCurveTo(ix + 2, iy + 2, ix, iy + 17); c.quadraticCurveTo(ix - 2, iy + 2, ix - 17, iy); c.quadraticCurveTo(ix - 2, iy - 2, ix, iy - 17); c.fill(); }
        if (i === 2) { c.arc(ix, iy - 7, 8, 0, 7); c.moveTo(ix - 15, iy + 16); c.quadraticCurveTo(ix, iy - 4, ix + 15, iy + 16); c.stroke(); }
        if (i === 3) { c.moveTo(ix - 16, iy + 1); c.lineTo(ix + 16, iy - 14); c.lineTo(ix + 5, iy + 16); c.lineTo(ix - 2, iy + 4); c.closePath(); c.stroke(); }
        text(c, title, x + 108, y + 47, 24, INK, 700); text(c, note, x + 108, y + 80, 17, INK, 500);
      }, -40, 0);
    });
  }),
};

/* ---------- Process ---------- */
const assessment: Scene = {
  back: NIGHT, dark: true, length: 3.4,
  draw: (c, box, t) => fit(c, box, 720, 600, () => {
    enter(c, go(t, 0), () => {
      card(c, 0, 20, 520, 480, 26);
      text(c, "What we check", 40, 72, 28, INK, 700);
      [["Your goals", "What should change"], ["Your users", "What they need to do"], ["Your systems", "What you already have"]].forEach(([a, b], i) => {
        const y = 118 + i * 122; rect(c, 28, y, 464, 106, 18, PAPER);
        const k = go(t, 0.7 + i * 0.5, 0.5); c.beginPath(); c.arc(76, y + 53, 22, 0, 7); c.fillStyle = WHITE; c.fill(); c.strokeStyle = LINE; c.lineWidth = 2; c.stroke();
        if (k > 0) tick(c, 76, y + 53, 22 * lerp(0.7, 1, k), k);
        text(c, a, 118, y + 38, 22, INK, 700); text(c, b, 118, y + 70, 17, GREY, 500);
      });
    });
    enter(c, go(t, 2), () => {
      rect(c, 420, 372, 300, 208, 26, LIME); text(c, "You receive", 450, 414, 19, INK, 600);
      ["Risks", "Opportunities", "Next steps"].forEach((n, i) => text(c, n, 450, 458 + i * 38, 25, INK, 700));
    });
  }),
};

const blueprint: Scene = {
  back: STONE, length: 3.6,
  draw: (c, box, t) => fit(c, box, 720, 600, () => {
    const node = (n: string, x: number, y: number, at: number, main = false) => enter(c, go(t, at), () => { rect(c, x, y, 156, 58, 16, main ? INK : WHITE, main ? "" : INK); text(c, n, x + 78, y + 30, 18, main ? WHITE : INK, 700, "center"); }, 0, 16);
    [70, 278, 486].forEach((x, i) => trace(c, [[356, 68], [356, 106], [x + 78, 106], [x + 78, 146]], glide(t, 0.35 + i * 0.1, 0.7), INK, 2.5));
    node("Website", 278, 12, 0.1, true); node("Shop", 70, 146, 0.8); node("Payments", 278, 146, 0.9); node("Accounts", 486, 146, 1);
    enter(c, go(t, 1), () => {
      card(c, 0, 250, 720, 330, 26); text(c, "Delivery plan", 34, 294, 24, INK, 700); text(c, "Example", 686, 294, 16, GREY, 500, "right");
      for (let i = 0; i < 6; i++) rect(c, 170 + i * 88, 326, 1.5, 226, 0, LINE);
      [["Design", 0, 2, PEACH], ["Develop", 1, 4, LIME], ["Test", 3, 5, MIST], ["Launch", 5, 5.8, INK]].forEach(([n, a, b, color], i) => {
        const y = 334 + i * 54; text(c, String(n), 34, y + 19, 18, INK, 600);
        rect(c, 170 + +a * 88, y, (+b - +a) * 88 * go(t, 1.6 + i * 0.25, 0.8), 38, 12, String(color));
      });
    });
  }),
};

const build: Scene = {
  back: "#17211c", dark: true, length: 4.6,
  draw: (c, box, t) => fit(c, box, 720, 600, () => {
    const cols = ["Building", "Testing", "Ready"], x = (i: number) => i * 246;
    cols.forEach((n, i) => enter(c, go(t, i * 0.1), () => { rect(c, x(i), 20, 228, 560, 24, "#22302a"); text(c, n, x(i) + 22, 58, 21, WHITE, 700); }));
    // [name, colour, column and row at the start, column and row at the end, when it moves]
    const cards: [string, string, number, number, number, number, number][] = [["Sign in", PEACH, 2, 0, 2, 0, 9], ["Product pages", MIST, 1, 0, 2, 1, 1.2], ["Payments", WHITE, 0, 0, 1, 0, 1.9], ["Search", STONE, 0, 1, 0, 0, 2.5], ["Basket", LIME, 1, 1, 2, 2, 2.9]];
    cards.forEach(([n, color, c0, r0, c1, r1, at], i) => {
      const k = glide(t, at, 0.9), left = lerp(x(c0), x(c1), k) + 14, top = lerp(r0, r1, k) * 154 + 92, ready = c1 === 2 && k === 1;
      enter(c, go(t, 0.35 + i * 0.08), () => {
        c.save(); c.translate(left + 100, top + 70); c.rotate(Math.sin(k * Math.PI) * 0.06); c.translate(-100, -70);
        rect(c, 0, 0, 200, 140, 18, color); text(c, n, 18, 34, 19, INK, 700);
        rect(c, 18, 60, 130, 8, 4, "rgba(16,36,26,.22)"); rect(c, 18, 78, 96, 8, 4, "rgba(16,36,26,.22)");
        if (ready || c0 === 2) tick(c, 170, 110, 14, 1, INK, LIME); else rect(c, 18, 106, 70, 14, 7, INK);
        c.restore();
      });
    });
  }),
};

const grow: Scene = {
  back: PEACH, length: 3.8,
  draw: (c, box, t) => fit(c, box, 720, 600, () => {
    enter(c, go(t, 0), () => {
      card(c, 0, 20, 720, 560, 28); text(c, "After launch", 38, 72, 28, INK, 700); text(c, "Example", 682, 72, 16, GREY, 500, "right");
      [0, 1, 2, 3].forEach((i) => rect(c, 38, 200 + i * 92, 644, 1.5, 0, LINE));
    });
    const line = [[38, 476], [130, 452], [200, 456], [300, 380], [380, 368], [480, 284], [560, 262], [682, 170]], k = glide(t, 0.6, 2.2);
    c.save(); c.beginPath(); c.rect(38, 100, 644 * k, 440); c.clip(); c.beginPath(); c.moveTo(38, 540); line.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(682, 540); c.closePath(); c.fillStyle = "#edf9d6"; c.fill(); c.restore();
    trace(c, line, k, INK, 5);
    [["Faster pages", 200, 456], ["New feature", 380, 368], ["Better search", 560, 262]].forEach(([n, x, y], i) => enter(c, go(t, 1.4 + i * 0.5), () => {
      const px = +x, py = +y; c.beginPath(); c.arc(px, py, 10, 0, 7); c.fillStyle = LIME; c.fill(); c.strokeStyle = INK; c.lineWidth = 3.5; c.stroke();
      rect(c, px - 158, py - 76, 158, 46, 14, INK); text(c, String(n), px - 79, py - 52, 18, WHITE, 600, "center");
    }, 0, 20));
  }),
};

export const SCENES = { hero, software, websites, search, ai, assessment, blueprint, build, grow };
export type SceneName = keyof typeof SCENES;
