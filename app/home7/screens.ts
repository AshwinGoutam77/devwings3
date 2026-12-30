/* The pictures shown on the laptop, phone and layers of the 3D scene. Each one is drawn once on a canvas.
   They are examples only ("Your Brand"), never client work. */
const INK = "#10241a", SOFT = "#5f6c65", LINE = "#dfe5e0", PAPER = "#ffffff", LIME = "#c2f440", GREEN = "#367f23", TINT = "#f1f4f1";
type Ctx = CanvasRenderingContext2D;

export type Rect = [x: number, y: number, w: number, h: number];
export const PAGE = { w: 1600, h: 1000 };

/** Where every part of the example website sits. The plan and the finished page use the same places. */
export const SITE: Record<"menu" | "title" | "photo" | "orders" | "bookings" | "messages", Rect> = {
  menu: [36, 36, 1528, 104],
  title: [36, 172, 744, 428],
  photo: [812, 172, 752, 428],
  orders: [36, 632, 488, 332],
  bookings: [556, 632, 488, 332],
  messages: [1076, 632, 488, 332],
};
export const SEARCH: Record<"bar" | "ours" | "second" | "third" | "chart", Rect> = {
  bar: [60, 60, 1480, 130],
  ours: [60, 250, 900, 200],
  second: [60, 490, 900, 200],
  third: [60, 730, 900, 200],
  chart: [1010, 250, 530, 680],
};
export const FLOW: Record<"ask" | "ai" | "team" | "done", Rect> = {
  ask: [70, 130, 620, 270],
  ai: [910, 130, 620, 270],
  team: [910, 600, 620, 270],
  done: [70, 600, 620, 270],
};
export const CHECK: Record<"goals" | "users" | "systems", Rect> = {
  goals: [180, 120, 1240, 220],
  users: [180, 390, 1240, 220],
  systems: [180, 660, 1240, 220],
};
export const GROW: Rect = [0, 0, 640, 440];

function sheet(w: number, h: number, scale: number, draw: (c: Ctx) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const c = canvas.getContext("2d")!;
  c.scale(scale, scale);
  c.textBaseline = "middle";
  c.lineCap = c.lineJoin = "round";
  draw(c);
  return canvas;
}
const box = (c: Ctx, [x, y, w, h]: Rect, fill: string, r = 0) => {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = fill;
  c.fill();
};
const text = (c: Ctx, words: string, x: number, y: number, size: number, color = INK, weight = 700, align: CanvasTextAlign = "left") => {
  c.font = `${weight} ${size}px "Plus Jakarta Sans", Inter, sans-serif`;
  c.textAlign = align;
  c.fillStyle = color;
  c.fillText(words, x, y);
};
const path = (c: Ctx, points: number[][], color: string, width: number) => {
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
};
const dot = (c: Ctx, x: number, y: number, r: number, color: string) => {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = color;
  c.fill();
};
const tick = (c: Ctx, x: number, y: number, r: number, back = LIME) => {
  dot(c, x, y, r, back);
  path(c, [[x - r * 0.42, y + r * 0.02], [x - r * 0.1, y + r * 0.34], [x + r * 0.46, y - r * 0.32]], INK, r * 0.2);
};
const cover = (c: Ctx, photo: HTMLImageElement | null, [x, y, w, h]: Rect) => {
  box(c, [x, y, w, h], "#cfd8d1");
  if (!photo) return;
  const k = Math.max(w / photo.naturalWidth, h / photo.naturalHeight);
  const sw = w / k, sh = h / k;
  c.drawImage(photo, (photo.naturalWidth - sw) / 2, (photo.naturalHeight - sh) * 0.3, sw, sh, x, y, w, h);
};
const chart = (c: Ctx, [x, y, w, h]: Rect, heights: number[]) => {
  const gap = 18;
  const bar = (w - gap * (heights.length - 1)) / heights.length;
  heights.forEach((k, i) => box(c, [x + i * (bar + gap), y + h * (1 - k), bar, h * k], i === heights.length - 1 ? LIME : i > heights.length - 3 ? GREEN : "#d5ddd6", 10));
};

export function drawScreens(scale: number, photo: HTMLImageElement | null) {
  const page = (draw: (c: Ctx) => void) => sheet(PAGE.w, PAGE.h, scale, draw);

  const site = page((c) => {
    box(c, SITE.menu, PAPER);
    box(c, [66, 66, 44, 44], INK, 12);
    dot(c, 88, 88, 9, LIME);
    text(c, "Your Brand", 128, 89, 34);
    ["Products", "Services", "About"].forEach((w, i) => text(c, w, 860 + i * 165, 89, 27, SOFT, 600));
    box(c, [1370, 58, 164, 60], INK, 30);
    text(c, "Contact", 1452, 89, 26, PAPER, 600, "center");

    box(c, SITE.title, INK);
    text(c, "A website that", 84, 262, 68, PAPER);
    text(c, "works for you", 84, 342, 68, PAPER);
    box(c, [84, 408, 470, 14], "#54665b", 7);
    box(c, [84, 438, 380, 14], "#54665b", 7);
    box(c, [84, 494, 216, 68], LIME, 34);
    text(c, "Get started", 192, 529, 29, INK, 700, "center");

    cover(c, photo, SITE.photo);

    box(c, SITE.orders, PAPER);
    text(c, "Orders", 72, 684, 34);
    chart(c, [72, 730, 416, 198], [0.35, 0.5, 0.42, 0.66, 0.78, 1]);

    box(c, SITE.bookings, PAPER);
    text(c, "Bookings", 592, 684, 34);
    for (let r = 0; r < 3; r++) for (let d = 0; d < 6; d++) {
      const n = r * 6 + d;
      box(c, [592 + d * 70, 730 + r * 68, 58, 56], n === 8 ? LIME : n === 3 || n === 13 ? INK : TINT, 14);
    }

    box(c, SITE.messages, PAPER);
    text(c, "Messages", 1112, 684, 34);
    [0, 1, 2].forEach((i) => {
      dot(c, 1138, 756 + i * 70, 24, ["#e9c9a8", "#b9cfc0", "#d9d3e6"][i]);
      box(c, [1180, 736 + i * 70, 200 - i * 24, 14], "#8d9a92", 7);
      box(c, [1180, 762 + i * 70, 300 - i * 34, 12], LINE, 6);
    });
  });

  const plan = page((c) => {
    box(c, [0, 0, 1600, 1000], "#12201a");
    c.globalAlpha = 0.5;
    for (let x = 0; x <= 1600; x += 50) path(c, [[x, 0], [x, 1000]], "#1f3328", 2);
    for (let y = 0; y <= 1000; y += 50) path(c, [[0, y], [1600, y]], "#1f3328", 2);
    c.globalAlpha = 1;
    const names = { menu: "Menu", title: "Headline", photo: "Photo", orders: "Orders", bookings: "Bookings", messages: "Messages" };
    (Object.keys(SITE) as (keyof typeof SITE)[]).forEach((k) => {
      const [x, y, w, h] = SITE[k];
      c.setLineDash([18, 14]);
      c.beginPath();
      c.roundRect(x, y, w, h, 24);
      c.strokeStyle = LIME;
      c.lineWidth = 4;
      c.stroke();
      c.setLineDash([]);
      [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].forEach(([a, b]) => box(c, [a - 9, b - 9, 18, 18], LIME, 4));
      text(c, names[k], x + w / 2, y + h / 2, 44, "#f3f8ec", 600, "center");
    });
  });

  const result = (c: Ctx, [x, y, w, h]: Rect, ours: boolean) => {
    box(c, [x, y, w, h], PAPER);
    if (ours) box(c, [x, y, 14, h], LIME);
    dot(c, x + 78, y + 66, 28, ours ? INK : "#e3e8e4");
    if (ours) dot(c, x + 78, y + 66, 9, LIME);
    if (ours) {
      text(c, "Your Brand", x + 126, y + 66, 46, GREEN);
      text(c, "yourbrand.com", x + 420, y + 69, 28, SOFT, 500);
    } else box(c, [x + 126, y + 54, 330, 24], "#c6cfc8", 12);
    box(c, [x + 50, y + 122, 720, 14], ours ? "#9aa69e" : LINE, 7);
    box(c, [x + 50, y + 152, 560, 14], ours ? "#9aa69e" : LINE, 7);
  };
  const search = page((c) => {
    box(c, SEARCH.bar, PAPER);
    c.beginPath();
    c.arc(130, 120, 22, 0, Math.PI * 2);
    c.strokeStyle = INK;
    c.lineWidth = 8;
    c.stroke();
    path(c, [[147, 137], [164, 154]], INK, 8);
    text(c, "a service like yours", 200, 126, 46, INK, 600);
    result(c, SEARCH.ours, true);
    result(c, SEARCH.second, false);
    result(c, SEARCH.third, false);
    box(c, SEARCH.chart, PAPER);
    text(c, "Visitors", 1056, 316, 42);
    chart(c, [1056, 380, 438, 500], [0.22, 0.34, 0.45, 0.68, 1]);
  });

  const flow = page((c) => {
    const card = ([x, y, w, h]: Rect, title: string, line: string, back: string, ink: string, icon: () => void) => {
      box(c, [x, y, w, h], back);
      icon();
      text(c, title, x + 160, y + h / 2 - 26, 47, ink);
      text(c, line, x + 160, y + h / 2 + 32, 32, ink === PAPER ? "#c3cfc7" : "#46534b", 500);
    };
    const [a, b, t, d] = [FLOW.ask, FLOW.ai, FLOW.team, FLOW.done];
    card(a, "New enquiry", "arrives by email", PAPER, INK, () => {
      box(c, [a[0] + 44, a[1] + 100, 84, 64], "#e3e8e4", 12);
      path(c, [[a[0] + 52, a[1] + 110], [a[0] + 86, a[1] + 138], [a[0] + 120, a[1] + 110]], INK, 7);
    });
    card(b, "AI assistant", "reads and drafts", LIME, INK, () => {
      dot(c, b[0] + 86, b[1] + 135, 44, INK);
      const [x, y] = [b[0] + 86, b[1] + 135];
      c.beginPath();
      c.moveTo(x, y - 26);
      c.quadraticCurveTo(x + 4, y - 4, x + 26, y);
      c.quadraticCurveTo(x + 4, y + 4, x, y + 26);
      c.quadraticCurveTo(x - 4, y + 4, x - 26, y);
      c.quadraticCurveTo(x - 4, y - 4, x, y - 26);
      c.fillStyle = LIME;
      c.fill();
    });
    card(t, "Your team", "checks and approves", INK, PAPER, () => {
      dot(c, t[0] + 86, t[1] + 116, 22, PAPER);
      c.beginPath();
      c.arc(t[0] + 86, t[1] + 180, 40, Math.PI, 0);
      c.fillStyle = PAPER;
      c.fill();
    });
    card(d, "Reply sent", "work is done", PAPER, INK, () => tick(c, d[0] + 86, d[1] + 135, 42));
  });

  const check = page((c) =>
    ([["goals", "Your goals"], ["users", "Your users"], ["systems", "Your current systems"]] as const).forEach(([k, words]) => {
      const [x, y, w, h] = CHECK[k];
      box(c, [x, y, w, h], PAPER);
      tick(c, x + 120, y + h / 2, 50);
      text(c, words, x + 216, y + h / 2, 66);
    }),
  );

  const grow = sheet(GROW[2], GROW[3], scale, (c) => {
    box(c, GROW, PAPER);
    text(c, "Growth", 44, 64, 46);
    chart(c, [44, 124, 552, 272], [0.24, 0.3, 0.46, 0.6, 0.8, 1]);
  });

  const phone = sheet(560, 1160, scale, (c) => {
    box(c, [0, 0, 560, 1160], TINT);
    box(c, [40, 74, 46, 46], INK, 12);
    dot(c, 63, 97, 9, LIME);
    text(c, "Your Brand", 104, 98, 38);
    [0, 1].forEach((i) => box(c, [462, 86 + i * 20, 56, 8], INK, 4));
    c.save();
    c.beginPath();
    c.roundRect(32, 160, 496, 360, 32);
    c.clip();
    cover(c, photo, [32, 160, 496, 360]);
    c.restore();
    text(c, "A website that", 36, 588, 58);
    text(c, "works for you", 36, 656, 58);
    box(c, [36, 712, 488, 92], LIME, 46);
    text(c, "Get started", 280, 759, 38, INK, 700, "center");
    [0, 1].forEach((i) => {
      box(c, [32, 846 + i * 142, 496, 122], PAPER, 26);
      dot(c, 92, 907 + i * 142, 30, i ? "#b9cfc0" : "#e9c9a8");
      box(c, [146, 884 + i * 142, 220, 16], "#8d9a92", 8);
      box(c, [146, 916 + i * 142, 320, 14], LINE, 7);
    });
  });

  const api = page((c) => {
    box(c, [0, 0, 1600, 1000], INK);
    const parts: [string, number, number][] = [["Login", 420, 230], ["Payments", 1310, 180], ["Orders", 420, 790], ["Email", 1310, 830]];
    parts.forEach(([, x, y]) => path(c, [[1310, 510], [x, y]], "#4c7a5b", 8));
    parts.forEach(([w, x, y]) => {
      box(c, [x - 190, y - 74, 380, 148], "#24402f", 36);
      text(c, w, x, y + 2, 60, PAPER, 600, "center");
    });
    box(c, [1120, 390, 380, 240], LIME, 60);
    text(c, "API", 1310, 514, 118, INK, 800, "center");
  });

  const store = sheet(1440, 270, scale, (c) => {
    box(c, [0, 0, 1440, 270], "#f4f7f5");
    [0, 1, 2, 3, 4, 5].forEach((i) => box(c, [70 + i * 74, 70, 44, 130], "#bcc6bf", 12));
    text(c, "Database", 1330, 138, 104, INK, 700, "right");
  });

  const keys = page((c) => {
    box(c, [0, 0, 1600, 1000], "#d4dad6");
    box(c, [110, 60, 1380, 500], "#aeb8b1", 26);
    for (let r = 0; r < 5; r++) for (let k = 0; k < 14; k++) {
      if (r === 4 && k > 3 && k < 10) continue;
      box(c, [124 + k * 97, 74 + r * 95, 87, 85], "#1c2822", 12);
    }
    box(c, [512, 454, 572, 85], "#1c2822", 12);
    box(c, [500, 610, 600, 340], "#c5cdc8", 26);
  });

  return { site, plan, search, flow, check, grow, phone, api, store, keys };
}
