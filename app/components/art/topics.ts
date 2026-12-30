import { G, O, P, R, arrow, at, bar, chip, cyl, dash, done, dots, each, ic, panel, person, screen, sheet, svg, tile, type Art } from "./kit";
import type { IconName } from "./icons";

/*
 * One small scene per subject, 240 × 150, standing on the line y = 142.
 * pickArt() chooses the scene from the words of the item it stands beside, so the picture always says the same as the text.
 */

const S = (body: string): Art => svg(240, 150, body);
const G0 = 'stroke="#b0cba8" stroke-width="1.5"';
const EDGE = 'stroke="#367f23" stroke-width="2.5"';

export const TOPICS = {
  /* ---------- Finding and marketing ---------- */
  search: () => S(R(28, 10, 170, 26, 13, "white", "", 0, 'stroke="#8fb585" stroke-width="1.8"') + ic("Search", 40, 16, 14) + bar(62, 20.5, 74, "mid", 0) +
    each([0, 1, 2], (k) => G(R(28, 46 + k * 32, 170, 26, 7, k ? "white" : "lime", "", 0, k ? 'stroke="#d2e2cd" stroke-width="1.5"' : "") + R(39, 53 + k * 32, k ? 52 : 66, 5, 2.5, k ? "mid" : "ink") + R(39, 62 + k * 32, k ? 96 : 110, 4, 2, k ? "soft" : "#8db830"), "rank", 2 + k * 2)) + tile(180, 84, "TrendingUp", 8)),
  local: () => S(screen(30, 12, 160, 128) + `<path d="M31 74c40-14 58 16 96 2s40-24 62-18v72a8 8 0 0 1-8 8H39a8 8 0 0 1-8-8z" fill="#e6efe3"/>` + P("M62 138l24-54 60-12 18-42", "mid", 4, "dr", 1) + dots("M40 60l58 30 70 34", 2) +
    each([[70, 92, "full"], [132, 66, "full"]] as [number, number, string][], ([x, y, c], k) => G(`<path d="M${x} ${y}c-14-16-14-30 0-31 14 1 14 15 0 31z" fill="${c === "full" ? "#367f23" : c}"/><circle cx="${x}" cy="${y - 18}" r="4.500" fill="#fff"/>`, "pp", 4 + k)) + tile(174, 82, "Globe", 7)),
  ads: () => S(screen(26, 14, 118, 126) + R(38, 42, 94, 46, 6, "mid", "up", 1) + bar(48, 54, 42, "full", 2, 7) + bar(48, 69, 28, "white", 3) + R(38, 98, 44, 16, 8, "lime", "pp", 4) + bar(38, 124, 70, "soft", 4) + dots("M150 78h30", 5, "#7db65f", 2.5) + G(O(200, 78, 22, "white", "", 0, EDGE) + ic("Banknote", 188, 66, 24), "pp", 7) + tile(118, 92, "Megaphone", 6)),
  social: () => S(R(74, 8, 92, 134, 10, "white", "", 0, G0) + O(90, 24, 7, "full", "pp", 0) + bar(102, 21, 36, "mid", 1) + R(82, 40, 76, 60, 7, "mid", "up", 2) + `<path d="M82 92l22-22 16 14 14-10 24 20v6H82z" fill="#7db65f"/>` + G(ic("Heart", 84, 108, 14, "full", 2.2), "pp", 5) + bar(104, 112, 34, "soft", 5) + bar(84, 128, 56, "soft", 6) + dots("M66 54H44M66 96H44M174 54h22", 5) + chip(16, 40, "Users", 6) + chip(16, 82, "MessageCircle", 7) + chip(196, 40, "ThumbsUp", 8) + tile(150, 82, "Share2", 9)),
  funnel: () => S(each([[24, 172, "soft"], [46, 128, "mid"], [68, 84, "#7db65f"]] as [number, number, string][], ([x, w, c], k) => R(x, 14 + k * 32, w, 24, 6, c, "gx", k * 2) + O(x + 16, 26 + k * 32, 4, "white", "pp", 1 + k * 2) + O(x + 30, 26 + k * 32, 4, "white", "pp", 1 + k * 2)) + R(88, 110, 44, 28, 8, "lime", "pp", 7) + ic("Check", 101, 115, 18, "ink", 2.6) + tile(162, 88, "MousePointerClick", 8)),
  chart: () => S(P("M28 142h176", "mid", 2, "dr", 0) + each([28, 44, 38, 62, 56, 86], (h, k) => R(38 + k * 27, 142 - h, 17, h, 4, k === 5 ? "lime" : k === 3 ? "full" : "mid", "up", k)) + P("M38 104C66 98 78 84 100 78S140 58 184 26", "full", 3, "dr", 4) + O(184, 26, 6, "white", "pp", 9, EDGE) + tile(28, 18, "ChartColumn", 8)),
  target: () => S(O(108, 78, 62, "soft", "pp", 0) + O(108, 78, 44, "white", "pp", 1, G0) + O(108, 78, 28, "mid", "pp", 2) + O(108, 78, 12, "full", "pp", 3) + P("M108 78l62-46", "ink", 3.500, "dr", 5) + G(`<path d="M170 32l4-16 14 8 14-2-12 16-16 2z" fill="#C2F440" stroke="#10241a" stroke-width="1.500"/>`, "pp", 7) + bar(186, 92, 36, "full", 7, 7) + bar(186, 108, 24, "mid", 8, 6)),
  grow: () => S(each([22, 42, 66, 94], (h, k) => R(26 + k * 46, 142 - h, 38, h, 6, ["soft", "mid", "#7db65f", "lime"][k], "up", k * 2)) + P("M34 104C74 96 92 74 118 62S164 36 188 24", "full", 3, "dr", 5) + P("M176 22l13 1-4 13", "full", 3, "dr", 8) + tile(28, 24, "TrendingUp", 9)),

  /* ---------- Shops ---------- */
  store: () => S(screen(28, 12, 160, 128) + bar(42, 38, 44, "full", 0, 6) + each([0, 1, 2], (k) => R(42 + k * 46, 52, 40, 48, 6, "soft", "up", 1 + k) + R(50 + k * 46, 60, 24, 20, 4, k === 1 ? "full" : "mid", "pp", 2 + k) + bar(48 + k * 46, 88, 26, "mid", 3 + k, 4)) + R(42, 110, 86, 16, 8, "lime", "gx", 6) + bar(56, 115.500, 46, "ink", 7) + tile(170, 88, "ShoppingCart", 8)),
  market: () => S(R(78, 60, 84, 80, 6, "white", "", 0, G0) + `<path d="M70 40h100l8 22H62z" fill="#367f23"/><path d="M90 40l-4 22h22V40zM132 40v22h22l-4-22z" fill="#C2F440"/>` + R(90, 78, 26, 22, 4, "mid", "pp", 2) + R(124, 78, 26, 22, 4, "soft", "pp", 3) + bar(90, 112, 60, "mid", 4) + bar(90, 124, 38, "soft", 5) + person(30, 88, 1.050, "full", "pp", 4) + person(210, 88, 1.050, "#7db65f", "pp", 5) + arrow(28, 124, 38, 6) + P("M212 124h-38M181 118l-7 6 7 6", "full", 2.500, "dr", 7)),
  payment: () => S(G(R(24, 44, 134, 86, 12, "ink") + R(24, 62, 134, 16, 0, "#1f4a2d") + R(38, 94, 26, 18, 4, "lime") + R(74, 104, 46, 6, 3, "#4f9a35"), "in", 0) + sheet(142, 14, 72, 104) + bar(154, 38, 30, "full", 3, 6) + each([0, 1, 2], (k) => bar(154, 56 + k * 13, 24, "mid", 4 + k) + bar(188, 56 + k * 13, 14, "soft", 4 + k)) + bar(154, 100, 46, "lime", 7, 9) + done(150, 128, 8, 13)),
  money: () => S(R(34, 16, 158, 122, 10, "white", "", 0, G0) + bar(50, 32, 52, "full", 0, 7) + each([[60, 118], [86, 82], [112, 146]] as [number, number][], ([y, x], k) => R(50, y - 3, 126, 6, 3, "#dbe8d6") + P(`M53 ${y}H${x}`, "full", 6, "dr", 1 + k) + O(x, y, 9, k === 1 ? "lime" : "white", "pp", 4 + k, 'stroke="#367f23" stroke-width="3"')) + tile(174, 26, "Wallet", 8)),
  box: () => S(P("M22 142h196M22 78h196", "mid", 3, "dr", 0) + each([[36, 106], [78, 106], [36, 42], [120, 106], [78, 42]] as [number, number][], ([x, y], k) => G(R(x, y, 36, 34, 5, k === 3 ? "lime" : k % 2 ? "mid" : "#dcebd2") + R(x + 14, y, 8, 13, 0, k === 3 ? "ink" : "full"), "pp", 1 + k)) + dash(120, 42, 36, 34, 5, 6) + tile(172, 94, "Package", 8)),
  factory: () => S(screen(28, 12, 150, 128) + R(40, 38, 54, 54, 6, "soft") + G(ic("Cog", 47, 45, 40, "full", 1.500), "pp", 2) + each([0, 1, 2, 3], (k) => bar(106, 42 + k * 13, 28, "full", 1 + k) + bar(142, 42 + k * 13, 24, "mid", 2 + k)) + R(40, 104, 126, 22, 6, "lime", "gx", 5) + bar(52, 112.500, 54, "ink", 6) + tile(168, 54, "FileText", 8)),

  /* ---------- Screens ---------- */
  site: () => S(screen(26, 12, 168, 128) + R(38, 38, 144, 46, 7, "mid", "up", 0) + bar(52, 50, 58, "full", 1, 7) + bar(52, 64, 38, "white", 2) + each([0, 1, 2], (k) => R(38 + k * 50, 94, 44, 34, 6, k === 0 ? "lime" : "soft", "up", 2 + k) + bar(45 + k * 50, 103, 24, k ? "full" : "ink", 3 + k) + bar(45 + k * 50, 113, 30, k ? "white" : "#8db830", 4 + k, 4)) + tile(176, 68, "MousePointer2", 8)),
  editor: () => S(screen(22, 12, 190, 128) + R(22.800, 28.800, 46, 110, 0, "soft") + each([0, 1, 2, 3], (k) => bar(31, 42 + k * 15, [26, 20, 28, 18][k], k === 1 ? "full" : "mid", k)) + R(82, 42, 116, 30, 6, "white", "pp", 2, 'stroke="#367f23" stroke-width="2"') + bar(92, 50, 60, "full", 3, 6) + bar(92, 61, 40, "mid", 4, 4) + R(82, 82, 54, 44, 6, "soft", "up", 4) + R(144, 82, 54, 44, 6, "soft", "up", 5) + P("M160 44v24", "ink", 2.500, "fd", 6) + tile(190, 58, "PenLine", 8)),
  phone: () => S(R(82, 6, 76, 136, 15, "white", "", 0, 'stroke="#367f23" stroke-width="2.500"') + R(108, 13, 24, 5, 2.500, "full") + bar(93, 30, 30, "full", 0, 6) + R(93, 43, 54, 34, 7, "mid", "up", 1) + bar(100, 63, 28, "white", 2) + each([0, 1, 2], (k) => R(93, 86 + k * 17, 12, 12, 4, k ? "mid" : "lime", "pp", 3 + k) + bar(111, 89 + k * 17, [32, 24, 29][k], "soft", 3 + k)) + G(R(22, 36, 48, 40, 9, "white", "", 0, G0) + R(31, 58, 6, 10, 2, "mid") + R(41, 50, 6, 18, 2, "mid") + R(51, 44, 6, 24, 2, "full"), "pp", 6) + tile(146, 50, "Bell", 8)),
  code: () => S(screen(28, 12, 166, 128, 16, "deep") + each([[0, 34, "lime"], [12, 66, "#7db65f"], [12, 48, "#fff"], [24, 78, "#7db65f"], [24, 40, "lime"], [12, 58, "#fff"]] as [number, number, string][], ([x, w, c], k) => bar(44 + x, 42 + k * 15, w, c, k, 6)) + each([0, 1, 3], (k) => done(176, 45 + k * 15, 5 + k, 5)) + tile(168, 94, "CodeXml", 9)),
  chat: () => S(person(38, 78, 1.150, "full", "pp", 0) + G(`<path d="M74 18h104a12 12 0 0 1 12 12v26a12 12 0 0 1-12 12H88L72 80V30a12 12 0 0 1 2-12z" fill="#fff" ${G0}/>` + R(88, 32, 80, 6, 3, "full") + R(88, 46, 54, 6, 3, "mid"), "pp", 2) + person(204, 124, 1.150, "#7db65f", "pp", 4) + G(`<path d="M62 86h100a12 12 0 0 1 10 5v43l-14-10H62a12 12 0 0 1-12-12V98a12 12 0 0 1 12-12z" fill="#C2F440"/>` + R(66, 98, 78, 6, 3, "ink") + R(66, 110, 50, 6, 3, "#8db830"), "pp", 5)),
  mail: () => S(G(R(26, 34, 118, 82, 10, "white", "", 0, 'stroke="#8fb585" stroke-width="2"') + `<path d="M28 42l57 42 57-42" fill="none" stroke="#367f23" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`, "in", 0) + P("M150 76c26 0 20 34 44 34", "#a6cf8f", 2.500, "dr", 3) + R(150, 22, 70, 46, 8, "lime", "pp", 4) + bar(160, 34, 44, "ink", 5) + bar(160, 46, 30, "#8db830", 6) + tile(176, 92, "Mail", 8)),
  document: () => S(R(66, 16, 112, 126, 8, "soft") + sheet(58, 8, 112, 130) + bar(72, 28, 48, "full", 0, 7) + each([0, 1, 2, 3, 4], (k) => (k === 2 ? R(68, 48 + k * 15, 92, 12, 3, "#e3f6a8", "gx", 4) : "") + bar(72, 51 + k * 15, [80, 70, 84, 62, 40][k], k === 2 ? "full" : "mid", 1 + k, 5)) + tile(152, 82, "FileText", 8)),
  article: () => S(sheet(38, 8, 96, 130) + R(50, 34, 72, 36, 5, "mid", "up", 1) + each([0, 1, 2, 3], (k) => bar(50, 80 + k * 12, [72, 60, 66, 38][k], k ? "soft" : "full", 2 + k)) + G(R(146, 40, 60, 44, 8, "lime") + R(156, 52, 38, 5, 2.500, "ink") + R(156, 64, 26, 5, 2.500, "#8db830"), "pp", 5) + G(R(146, 94, 60, 44, 8, "white", "", 0, G0) + R(156, 106, 38, 5, 2.500, "mid") + R(156, 118, 26, 5, 2.500, "soft"), "pp", 6) + tile(110, 100, "PenLine", 8)),
  video: () => S(R(30, 14, 172, 98, 12, "ink", "pp", 0) + `<path d="M31 96l46-40 34 28 24-18 66 44a12 12 0 0 1-10 2H42a12 12 0 0 1-11-10z" fill="#1f4a2d"/>` + G(O(116, 62, 21, "lime") + `<path d="M110 52l17 10-17 10z" fill="#10241a"/>`, "pp", 3) + R(30, 124, 172, 7, 3.500, "soft") + R(30, 124, 78, 7, 3.500, "full", "gx", 4) + O(108, 127.500, 8, "white", "pp", 6, 'stroke="#367f23" stroke-width="3"')),
  image: () => S(R(56, 34, 118, 92, 9, "soft", "", 0, 'transform="rotate(-5 115 80)"') + R(66, 22, 118, 96, 9, "white", "", 0, G0) + R(75, 31, 100, 78, 6, "#dcebd2") + O(152, 50, 9, "lime", "pp", 2) + G(`<path d="M75 103l32-36 22 22 14-12 32 26v0a6 6 0 0 1-6 6H81a6 6 0 0 1-6-6z" fill="#367f23"/>`, "up", 3) + tile(38, 92, "Camera", 7)),
  design: () => S(screen(28, 12, 172, 128) + dash(44, 42, 78, 82, 6, 1) + P("M52 112C60 60 104 118 112 54", "full", 3, "dr", 2) + each([[52, 112], [112, 54]] as [number, number][], ([x, y], k) => R(x - 5, y - 5, 10, 10, 2, "white", "pp", 5 + k, EDGE)) + R(134, 42, 52, 34, 6, "lime", "up", 4) + R(134, 84, 52, 40, 6, "soft", "up", 5) + bar(142, 94, 32, "full", 6) + bar(142, 105, 22, "white", 7) + tile(100, 88, "PenTool", 9)),
  brand: () => S(R(28, 14, 84, 84, 12, "ink", "pp", 0) + `<path d="M50 74c0-26 14-38 40-38 0 26-14 38-40 38z" fill="#C2F440"/><path d="M50 78l22-24" stroke="#10241a" stroke-width="3" stroke-linecap="round"/>` + each(["full", "#7db65f", "lime", "mid"], (c, k) => R(28 + k * 22, 110, 18, 28, 5, c, "up", 2 + k)) + R(124, 14, 90, 56, 10, "white", "", 0, G0) + `<path d="M140 58l14-34 14 34M145 46h18" fill="none" stroke="#10241a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` + `<path d="M194 40a10 10 0 1 0 0 14M194 36v22" fill="none" stroke="#367f23" stroke-width="4" stroke-linecap="round"/>` + R(124, 80, 90, 58, 10, "soft", "pp", 5) + bar(136, 94, 54, "full", 6, 7) + bar(136, 110, 40, "white", 7, 6)),
  map: () => S(R(90, 10, 60, 28, 7, "full", "pp", 0) + bar(102, 21.500, 36, "lime", 1) + P("M120 38v18M44 74V64q0-8 8-8h136q8 0 8 8v10M120 56v18", "#a6cf8f", 2.200, "dr", 1) + each([20, 96, 172], (x, k) => R(x, 74, 48, 26, 6, "white", "pp", 3 + k, G0) + bar(x + 10, 84.500, 28, "mid", 4 + k)) + P("M44 100v14M120 100v14", "#a6cf8f", 2.200, "dr", 5) + R(20, 114, 48, 26, 6, "lime", "pp", 7) + bar(30, 124.500, 28, "ink", 8) + dash(96, 114, 48, 26, 6, 8) + tile(172, 104, "Route", 9)),

  /* ---------- Systems ---------- */
  link: () => S(screen(16, 26, 80, 104, 14) + bar(27, 52, 34, "full", 0, 7) + each([0, 1, 2], (k) => bar(27, 72 + k * 16, [56, 44, 50][k], k === 1 ? "mid" : "soft", 1 + k, 6)) + screen(144, 26, 80, 104, 14) + bar(155, 52, 34, "full", 4, 7) + each([0, 1, 2], (k) => bar(155, 72 + k * 16, [56, 44, 50][k], k === 1 ? "mid" : "soft", 5 + k, 6)) + P("M96 62h48M96 100h48", "#7db65f", 2.500, "dr", 3) + tile(99, 58, "Plug", 8, 44)),
  flow: () => S(P("M58 40h38M144 40h30q10 0 10 10v18M184 108v6q0 10-10 10h-30M96 124H58", "#7db65f", 2.500, "dr", 1) + each([[20, 24, "Inbox"], [100, 24, "ListChecks"], [100, 108, "Mail"]] as [number, number, IconName][], ([x, y, n], k) => chip(x, y, n, k * 3, 36)) + tile(164, 68, "Workflow", 5, 40) + done(38, 124, 8, 15)),
  agent: () => S(P("M58 40h26q10 0 10 10v4M58 112h26q10 0 10-10v-4M142 76h26", "full", 2.200, "dr", 1) + chip(24, 22, "MessageCircle", 0, 36) + chip(24, 94, "FileText", 1, 36) + G(R(88, 46, 60, 60, 17, "ink") + ic("Bot", 103, 61, 30, "lime"), "pp", 3) + panel(168, 28, 54, 96, 9, 5) + each([0, 1, 2], (k) => done(182, 50 + k * 26, 6 + k, 6) + bar(194, 47.500 + k * 26, [20, 14, 18][k], "mid", 6 + k))),
  brain: () => S(each([0, 1, 2, 3, 4, 5, 6, 7, 8], (k) => O(28 + (k % 3) * 17, 52 + Math.floor(k / 3) * 22, 5.500, k % 4 === 0 ? "full" : k % 3 === 1 ? "#7db65f" : "mid", "pp", k * 0.500)) + P("M74 52c16 0 12 22 28 22M74 74h28M74 96c16 0 12-22 28-22", "#a6cf8f", 2.200, "dr", 3) + tile(102, 50, "Brain", 5, 48) + arrow(154, 74, 22, 6) + R(180, 32, 42, 84, 8, "white", "", 0, G0) + R(188, 42, 26, 20, 5, "lime", "up", 7) + R(188, 68, 26, 14, 5, "soft", "up", 8) + R(188, 88, 26, 14, 5, "soft", "up", 9)),
  data: () => S(cyl(28, 34, 62, 92, "soft", 0) + cyl(150, 34, 62, 92, "#e4f7ae", 4) + arrow(100, 62, 38, 3) + arrow(100, 92, 38, 4) + each([0, 1], (k) => bar(42, 58 + k * 44, 34, "full", 1 + k) + bar(164, 58 + k * 44, 34, "full", 6 + k)) + done(212, 40, 8, 11)),
  layers: () => S(each([["#c9e2b9", 104], ["#7db65f", 78], ["lime", 52], ["white", 26]] as [string, number][], ([c, y], k) => G(`<path d="M112 ${y - 18}l78 26-78 26-78-26z" fill="${c === "lime" ? "#C2F440" : c === "white" ? "#fff" : c}" stroke="#367f23" stroke-width="1.800" stroke-linejoin="round"/>`, "pp", k * 2)) + P("M88 32l24-8 24 8-24 8z", "full", 2, "dr", 8) + tile(178, 90, "Layers", 9)),
  cloud: () => S(G(`<path d="M66 74a26 26 0 0 1 4-52 36 36 0 0 1 68-4 28 28 0 0 1 18 54z" fill="#e6efe3" stroke="#8fb585" stroke-width="2"/>`, "pp", 0) + P("M82 74v24M110 74v24M138 74v24", "#7db65f", 2.500, "dr", 2) + each([0, 1, 2], (k) => R(62 + k * 34, 98, 28, 42, 6, "white", "up", 3 + k, G0) + bar(68 + k * 34, 108, 16, "full", 4 + k, 4) + O(70 + k * 34, 128, 3, "lime", "pp", 6 + k)) + tile(176, 64, "ServerCog", 8)),
  speed: () => S(`<path d="M36 126a78 78 0 0 1 156 0" stroke="#dbe8d6" stroke-width="18" stroke-linecap="round"/>` + P("M36 126a78 78 0 0 1 126-62", "full", 18, "dr", 1) + P("M177 82a78 78 0 0 1 15 44", "lime", 18, "dr", 5) + P("M114 126l42-46", "ink", 6, "dr", 4) + O(114, 126, 12, "ink", "pp", 3) + O(114, 126, 4.500, "lime", "pp", 5) + bar(60, 136, 24, "mid", 6) + bar(146, 136, 24, "mid", 6)),
  shield: () => S(R(30, 42, 92, 84, 10, "white", "", 0, G0) + each([0, 1, 2], (k) => bar(44, 58 + k * 20, [50, 38, 44][k], k ? "mid" : "full", 1 + k, 7)) + G(`<path d="M154 16l48 17v38c0 32-20 52-48 63-28-11-48-31-48-63V33z" fill="#367f23"/><path d="M154 28l37 13v31c0 25-15 40-37 49z" fill="#4f9a35"/>`, "pp", 3) + P("M134 74l14 14 27-30", "lime", 8, "dr", 6)),
  lock: () => S(R(28, 18, 136, 120, 10, "white", "", 0, G0) + each([0, 1, 2], (k) => person(50, 48 + k * 34, 0.620, k === 1 ? "#7db65f" : "full", "pp", k) + bar(70, 40 + k * 34, [42, 34, 38][k], "mid", 1 + k, 6) + R(130, 36 + k * 34, 24, 14, 7, k === 2 ? "mid" : "full", "pp", 3 + k) + O(k === 2 ? 137 : 147, 43 + k * 34, 5, "white", "pp", 4 + k)) + tile(168, 82, "Lock", 8, 44)),
  portal: () => S(screen(42, 12, 156, 128) + G(O(120, 56, 19, "soft") + at(120, 60, `<circle cy="-9" r="7" fill="#367f23"/><path d="M-13 13v-3a13 11 0 0 1 26 0v3z" fill="#367f23"/>`), "pp", 1) + R(78, 82, 84, 14, 5, "white", "gx", 2, G0) + R(78, 101, 84, 14, 5, "white", "gx", 3, G0) + bar(86, 86.500, 36, "mid", 4) + each([0, 1, 2, 3, 4], (k) => O(90 + k * 9, 108, 2.500, "full", "pp", 4 + k)) + R(78, 121, 84, 13, 6, "lime", "pp", 7) + tile(22, 78, "KeyRound", 8)),
  dashboard: () => S(screen(26, 12, 178, 128) + each([0, 1, 2], (k) => R(38 + k * 54, 38, 46, 26, 6, k === 2 ? "lime" : "soft", "up", k) + bar(45 + k * 54, 45, 20, k === 2 ? "ink" : "full", 1 + k) + bar(45 + k * 54, 54, 28, k === 2 ? "#8db830" : "mid", 2 + k, 4)) + R(38, 74, 88, 54, 6, "#f6faf4") + each([18, 28, 23, 38, 44], (h, k) => R(46 + k * 16, 124 - h, 10, h, 3, k === 4 ? "full" : "mid", "up", 3 + k)) + O(166, 101, 19, "none", "", 0, 'stroke="#dbe8d6" stroke-width="10"') + `<circle class="dr" style="--i:5" cx="166" cy="101" r="19" pathLength="1.500" stroke="#367f23" stroke-width="10" transform="rotate(-90 166 101)"/>`),
  bell: () => S(R(26, 30, 150, 84, 10, "ink", "pp", 0) + P("M40 74h26l8-24 14 46 12-32 8 10h54", "lime", 3, "dr", 2) + R(86, 114, 30, 14, 0, "mid") + R(66, 128, 70, 8, 4, "full") + G(R(152, 14, 64, 40, 9, "white", "", 0, G0) + O(166, 34, 6, "lime") + R(178, 25, 28, 5, 2.500, "full") + R(178, 37, 20, 5, 2.500, "mid"), "pp", 7) + tile(172, 74, "Bell", 9)),
  refresh: () => S(dash(20, 40, 76, 90, 9, 0, "#f7faf5") + dash(30, 54, 56, 22, 5, 1) + dash(30, 86, 36, 9, 4, 2) + dash(30, 104, 48, 9, 4, 2) + arrow(102, 84, 28, 3) + screen(138, 16, 86, 118, 14) + R(148, 40, 66, 34, 6, "mid", "up", 5) + bar(156, 50, 32, "full", 6, 6) + R(148, 82, 30, 38, 5, "soft", "up", 6) + R(184, 82, 30, 38, 5, "lime", "up", 7) + tile(98, 30, "RefreshCw", 8, 36)),
  repair: () => S(screen(28, 12, 164, 128) + bar(44, 42, 66, "full", 0, 7) + bar(44, 58, 98, "mid", 1, 7) + dash(42, 74, 116, 22, 6, 2, "#f6fde2", "#8db830") + bar(50, 82, 34, "#8db830", 3, 6) + bar(94, 82, 26, "#8db830", 4, 6) + bar(44, 108, 82, "mid", 4, 7) + bar(44, 123, 46, "soft", 5, 7) + tile(160, 60, "Wrench", 7, 46)),
  care: () => S(R(30, 18, 138, 120, 10, "white", "", 0, G0) + R(30, 18, 138, 24, 10, "mid") + each([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], (k) => (k < 7 ? done(50 + (k % 4) * 32, 60 + Math.floor(k / 4) * 26, 1 + k * 0.700, 8) : O(50 + (k % 4) * 32, 60 + Math.floor(k / 4) * 26, 7.500, k === 7 ? "lime" : "soft", "pp", 1 + k * 0.700))) + tile(158, 78, "LifeBuoy", 9, 48)),
  launch: () => S(P("M22 142C70 140 108 118 150 60", "#a6cf8f", 3, "dr", 1) + each([[56, 134], [94, 116], [126, 90]] as [number, number][], ([x, y], k) => O(x, y, 6, "white", "pp", 2 + k * 2, EDGE)) + screen(26, 20, 96, 70, 13) + bar(37, 42, 38, "full", 0, 6) + bar(37, 55, 62, "mid", 1) + R(37, 67, 30, 12, 6, "lime", "pp", 3) + tile(150, 18, "Rocket", 8, 58) + `<path d="M130 142h84" stroke="#c3d9bd" stroke-width="2.500" stroke-linecap="round"/>`),
  test: () => S(sheet(30, 10, 100, 128) + bar(44, 28, 40, "full", 0, 7) + each([0, 1, 2, 3], (k) => (k === 2 ? O(52, 53 + k * 20, 6.500, "white", "pp", 2 + k, 'stroke="#8db830" stroke-width="2.500"') : done(52, 53 + k * 20, 2 + k, 7)) + bar(66, 50.500 + k * 20, [44, 36, 48, 30][k], k === 2 ? "#e3f6a8" : "mid", 2 + k, 6)) + R(146, 34, 62, 104, 12, "white", "", 0, 'stroke="#8fb585" stroke-width="2"') + R(155, 48, 44, 26, 5, "mid", "up", 5) + bar(155, 82, 36, "soft", 6) + bar(155, 94, 26, "soft", 7) + tile(156, 98, "FlaskConical", 9, 42)),

  /* ---------- People and agreements ---------- */
  team: () => S(person(56, 84, 1.450, "#a6cf8f", "pp", 1) + person(184, 84, 1.450, "#a6cf8f", "pp", 2) + person(120, 76, 1.750, "full", "pp", 0) + R(18, 112, 204, 14, 7, "ink", "gx", 3) + R(98, 88, 44, 26, 5, "white", "pp", 5, 'stroke="#10241a" stroke-width="2"') + bar(106, 96, 26, "lime", 6) + bar(106, 104, 18, "mid", 7, 4) + P("M40 126v16M200 126v16", "ink", 5, "dr", 4)),
  person: () => S(R(30, 20, 128, 116, 12, "white", "", 0, G0) + R(30, 20, 128, 34, 12, "#dcebd2") + O(68, 60, 25, "white", "", 0, G0) + person(68, 66, 1.050, "full", "pp", 1) + bar(102, 66, 42, "full", 2, 7) + bar(102, 80, 30, "mid", 3, 6) + each([0, 1, 2], (k) => R(44 + k * 36, 104, 30, 16, 8, k === 1 ? "lime" : "soft", "pp", 4 + k)) + tile(150, 76, "BadgeCheck", 8, 48)),
  hand: () => S(person(46, 86, 1.700, "full", "pp", 0) + person(194, 86, 1.700, "#7db65f", "pp", 1) + P("M80 92h80", "#a6cf8f", 3, "dr", 2) + G(O(120, 88, 26, "lime") + ic("Handshake", 102, 70, 36, "ink", 1.800), "pp", 4) + sheet(98, 14, 44, 42) + bar(106, 28, 18, "full", 6, 4) + bar(106, 37, 26, "mid", 7, 4) + P("M24 128h192", "mid", 3, "dr", 3)),
  ask: () => S(person(56, 108, 1.750, "full", "pp", 0) + G(`<path d="M96 20h104a13 13 0 0 1 13 13v46a13 13 0 0 1-13 13h-84L96 108z" fill="#C2F440"/>` + P("M146 46a10 10 0 1 1 15 9c-5 3-6 5-6 9", "ink", 5, "") + O(155, 77, 3.500, "ink"), "pp", 3) + bar(132, 112, 60, "mid", 5, 7) + bar(132, 127, 40, "soft", 6, 7)),
  check: () => S(R(56, 18, 120, 122, 10, "soft") + R(48, 12, 120, 126, 10, "white", "", 0, G0) + R(86, 5, 44, 16, 6, "full", "pp", 0) + each([0, 1, 2, 3], (k) => done(68, 44 + k * 24, 1 + k * 1.500, 8) + bar(84, 41 + k * 24, [62, 48, 56, 36][k], k ? "mid" : "full", 2 + k, 7)) + tile(152, 88, "ClipboardCheck", 9, 44)),
  quote: () => S(at(6, 0, sheet(36, 14, 78, 112)) + bar(56, 36, 34, "full", 0, 7) + each([0, 1, 2], (k) => bar(56, 56 + k * 16, 26, "mid", 1 + k, 6) + bar(92, 56 + k * 16, 14, "soft", 1 + k, 6)) + bar(56, 108, 46, "full", 4, 8) + at(0, 0, sheet(126, 26, 78, 112)) + bar(140, 48, 34, "full", 2, 7) + each([0, 1, 2], (k) => bar(140, 68 + k * 16, 26, "mid", 3 + k, 6) + bar(176, 68 + k * 16, 14, k === 1 ? "lime" : "soft", 3 + k, 6)) + bar(140, 120, 34, "lime", 6, 8) + tile(100, 54, "Search", 8, 40)),
  scale: () => S(P("M120 24v108M84 138h72", "ink", 5, "dr", 0) + P("M50 48L190 36", "full", 5, "dr", 2) + O(120, 42, 8, "lime", "pp", 3, 'stroke="#10241a" stroke-width="2"') + P("M50 48l-22 46h44zM190 36l-22 46h44z", "#8fb585", 2, "dr", 4) + `<path d="M24 94h52a26 20 0 0 1-52 0zM164 82h52a26 20 0 0 1-52 0z" fill="#367f23"/>` + R(34, 74, 14, 20, 3, "mid", "pp", 6) + R(50, 66, 14, 28, 3, "#7db65f", "pp", 7) + R(182, 60, 18, 22, 4, "lime", "pp", 8)),
  idea: () => S(G(R(24, 30, 82, 82, 8, "#e3f6a8") + `<path d="M106 92v12a8 8 0 0 1-8 8H86z" fill="#c9e2b9"/>` + R(38, 48, 46, 7, 3.500, "full") + R(38, 64, 54, 6, 3, "#8db830") + R(38, 79, 36, 6, 3, "#8db830"), "in", 0) + arrow(114, 74, 26, 3) + screen(148, 26, 74, 100, 13) + R(157, 48, 56, 26, 5, "mid", "up", 5) + bar(157, 82, 40, "full", 6, 6) + bar(157, 96, 52, "soft", 7, 6) + bar(157, 110, 26, "lime", 8, 8) + tile(72, 12, "Lightbulb", 4)),
  talk: () => S(person(44, 100, 1.600, "full", "pp", 0) + person(196, 100, 1.600, "#7db65f", "pp", 1) + R(16, 124, 208, 13, 6.500, "ink", "gx", 2) + G(`<path d="M66 22h72a11 11 0 0 1 11 11v24a11 11 0 0 1-11 11H86L70 80V68h-4a11 11 0 0 1-11-11V33a11 11 0 0 1 11-11z" fill="#C2F440"/>` + R(68, 36, 62, 6, 3, "ink") + R(68, 50, 42, 6, 3, "#8db830"), "pp", 4) + G(R(124, 74, 40, 28, 8, "white", "", 0, G0) + [0, 1, 2].map((k) => O(134 + k * 10, 88, 3, "full")).join(""), "pp", 6)),
  steer: () => S(O(108, 78, 62, "white", "pp", 0, 'stroke="#8fb585" stroke-width="2.500"') + each([0, 1, 2, 3], (k) => `<path d="M108 24v9" stroke="#367f23" stroke-width="3.500" stroke-linecap="round" transform="rotate(${k * 90} 108 78)"/>`) + G(`<path d="M138 48L116 88l-12-14z" fill="#C2F440" stroke="#10241a" stroke-width="1.500"/><path d="M78 108l22-40 16 20z" fill="#367f23"/>`, "pp", 3) + O(108, 78, 5, "white", "pp", 5, 'stroke="#10241a" stroke-width="2"') + bar(184, 56, 40, "full", 5, 7) + bar(184, 74, 28, "mid", 6, 7) + bar(184, 92, 34, "mid", 7, 7)),

  /* ---------- Time and plans ---------- */
  road: () => S(`<path d="M14 134C70 134 66 88 112 86S158 40 214 38" fill="none" stroke="#dbe8d6" stroke-width="16" stroke-linecap="round"/>` + P("M14 134C70 134 66 88 112 86S158 40 214 38", "full", 3, "dr", 0, "") + each([[44, 122], [112, 86], [170, 48]] as [number, number][], ([x, y], k) => O(x, y, 9, k === 1 ? "lime" : "white", "pp", 2 + k * 2, 'stroke="#367f23" stroke-width="3"')) + G(P("M210 38V8", "ink", 3.500, "") + `<path d="M210 8h24l-6 8 6 8h-24z" fill="#367f23"/>`, "pp", 8) + bar(30, 92, 36, "full", 3, 6) + bar(30, 104, 24, "mid", 4) + bar(126, 106, 40, "full", 5, 6) + bar(126, 118, 26, "mid", 6) + bar(104, 22, 38, "full", 7, 6) + bar(104, 34, 26, "mid", 8)),
  clock: () => S(O(84, 76, 60, "white", "pp", 0, 'stroke="#8fb585" stroke-width="3"') + `<path d="M84 76V30a46 46 0 0 1 40 69z" fill="#e3f6a8" class="fd" style="--i:3"/>` + P("M84 76V40", "ink", 5, "dr", 2) + P("M84 76l26 15", "full", 5, "dr", 4) + O(84, 76, 6, "ink", "pp", 3) + each([0, 1, 2], (k) => R(162, 34 + k * 32, 60, 22, 6, k === 1 ? "lime" : "soft", "gx", 4 + k) + bar(171, 42.500 + k * 32, [36, 42, 28][k], k === 1 ? "ink" : "mid", 5 + k))),
  calendar: () => S(R(40, 18, 160, 120, 10, "white", "", 0, G0) + `<path d="M40 44V28a10 10 0 0 1 10-10h140a10 10 0 0 1 10 10v16z" fill="#367f23"/>` + each([72, 168], (x) => R(x - 3, 10, 6, 18, 3, "ink")) + each([...Array(15).keys()], (k) => R(54 + (k % 5) * 28, 56 + Math.floor(k / 5) * 26, 20, 18, 5, k === 7 ? "lime" : k > 11 ? "soft" : k % 4 === 1 ? "mid" : "soft", "pp", k * 0.500)) + G(ic("Check", 113, 84, 14, "ink", 3), "pp", 8)),
  plan: () => S(R(26, 16, 188, 122, 10, "white", "", 0, G0) + bar(42, 30, 50, "full", 0, 7) + each([[42, 62, "full"], [70, 74, "mid"], [108, 56, "lime"], [146, 52, "mid"]] as [number, number, string][], ([x, w, c], k) => `<path d="M42 ${61 + k * 21}h156" stroke="#eaf2e7" stroke-width="1.500"/>` + R(x, 52 + k * 21, w, 13, 6.500, c, "gx", 1 + k * 2)) + P("M126 44v86", "ink", 2, "fd", 6, 'stroke-dasharray="4 4"')),
  slice: () => S(each([...Array(12).keys()], (k) => (k === 6 ? "" : dash(26 + (k % 4) * 42, 22 + Math.floor(k / 4) * 40, 36, 34, 7, k * 0.300, "#f7faf5"))) + G(R(104, 56, 48, 46, 9, "lime", "", 0, 'stroke="#10241a" stroke-width="2"') + ic("Check", 116, 67, 24, "ink", 3), "pp", 5) + tile(188, 88, "Target", 7, 40)),
  split: () => S(R(24, 22, 92, 112, 12, "#dcebd2", "in", 0) + R(124, 22, 92, 112, 12, "ink", "in", 1) + bar(38, 40, 44, "full", 2, 8) + bar(138, 40, 44, "lime", 3, 8) + each([0, 1, 2], (k) => done(46, 68 + k * 21, 3 + k, 6.500) + bar(59, 65.500 + k * 21, [40, 32, 36][k], "white", 3 + k, 6) + O(146, 68 + k * 21, 6, "#1f4a2d", "pp", 4 + k, 'stroke="#7db65f" stroke-width="2"') + bar(159, 65.500 + k * 21, [40, 32, 36][k], "#4f9a35", 4 + k, 6)) + G(O(120, 78, 16, "white", "", 0, G0) + ic("ArrowLeftRight", 111, 69, 18, "full", 2.200), "pp", 7)),

  /* ---------- Sectors ---------- */
  health: () => S(person(56, 92, 1.900, "full", "pp", 0) + G(O(56, 112, 13, "white") + `<path d="M56 105v14M49 112h14" stroke="#367f23" stroke-width="4" stroke-linecap="round"/>`, "pp", 2) + R(108, 18, 106, 114, 10, "white", "", 0, G0) + bar(122, 34, 44, "full", 2, 7) + P("M122 70h18l8-18 12 34 10-16h30", "full", 3, "dr", 4) + bar(122, 98, 72, "mid", 5, 6) + bar(122, 112, 48, "soft", 6, 6) + tile(186, 8, "HeartPulse", 8, 40)),
  learn: () => S(screen(26, 28, 150, 112) + each([0, 1, 2], (k) => R(40, 54 + k * 27, 22, 20, 5, k === 0 ? "lime" : "mid", "pp", 1 + k) + bar(70, 57 + k * 27, [60, 48, 54][k], "full", 2 + k, 6) + bar(70, 68 + k * 27, [84, 70, 76][k], "soft", 3 + k)) + G(`<path d="M176 14l46 18-46 18-46-18z" fill="#10241a"/><path d="M150 42v18c14 10 38 10 52 0V42l-26 10z" fill="#1f4a2d"/><path d="M218 34v24" stroke="#C2F440" stroke-width="3" stroke-linecap="round"/><circle cx="218" cy="62" r="4.500" fill="#C2F440"/>`, "pp", 6)),
  truck: () => S(P("M20 122h200", "mid", 3, "dr", 0) + dots("M34 40C74 10 108 66 150 34", 2, "#7db65f", 2.500) + O(34, 40, 6, "full", "pp", 1) + G(`<path d="M150 34c-13-14-12-28 0-29 12 1 13 15 0 29z" fill="#367f23"/><circle cx="150" cy="17" r="4" fill="#fff"/>`, "pp", 5) + G(R(48, 66, 86, 50, 8, "full") + `<path d="M134 80h28l18 18v18h-46z" fill="#10241a"/><path d="M144 87h15l10 11h-25z" fill="#C2F440"/>` + R(60, 80, 40, 7, 3.500, "lime") + [76, 156].map((x) => O(x, 118, 12, "ink") + O(x, 118, 5, "white")).join(""), "slide", 3)),
  globe: () => S(O(108, 76, 62, "#eef6e8", "pp", 0, 'stroke="#8fb585" stroke-width="2.500"') + P("M46 76h124M108 14c-38 30-38 94 0 124M108 14c38 30 38 94 0 124M56 42c30 14 74 14 104 0M56 110c30-14 74-14 104 0", "#a6cf8f", 2, "dr", 1) + each([[80, 50, "full"], [142, 60, "lime"], [96, 104, "full"], [132, 98, "full"]] as [number, number, string][], ([x, y, c], k) => O(x, y, 7.500, c, "pp", 4 + k, 'stroke="#fff" stroke-width="2.500"')) + dots("M170 62c24-6 20-30 42-30", 6, "#7db65f", 2.500) + O(214, 32, 7, "lime", "pp", 8, 'stroke="#10241a" stroke-width="2"')),
} satisfies Record<string, () => Art>;

export type Topic = keyof typeof TOPICS;

/* Titles that need one exact scene, checked before the word rules. Only for titles, never for the text below them. */
const TITLES: [RegExp, Topic][] = [
  [/^blueprint$|must be built properly|services fit together/i, "layers"],
  [/^define\b|^the situation$/i, "target"],
  [/^operations$|^returned$/i, "flow"],
  [/risky parts/i, "test"],
  [/interactive parts|^they arrive/i, "site"],
  [/back to the click|cro service|pages that (sell|win)/i, "funnel"],
  [/organic traffic|steady improvement|improving the (site|application)|qualified/i, "grow"],
  [/^design\b/i, "design"],
  [/most expensive/i, "shield"],
  [/^voice$|colour and type|logo and symbol/i, "brand"],
  [/^import$/i, "data"],
  [/firm proposal/i, "quote"],
  [/^strategy$|handle changes/i, "steer"],
  [/^predictability$/i, "plan"],
  [/^clarity$|^research$|due diligence includes/i, "search"],
  [/watch the work|first users|we ask clients/i, "talk"],
  [/^apply$|describe our projects|sign with a supplier|undocumented|keeping (the )?knowledge/i, "document"],
  [/you can expect from us|suppliers that work well/i, "hand"],
  [/the work is like/i, "team"],
  [/at a distance|domain changes/i, "globe"],
  [/stay manual/i, "slice"],
  [/devwings fits|we decline/i, "scale"],
  [/incorrect answers/i, "check"],
  [/clear content/i, "article"],
  [/ppc/i, "ads"],
  [/(accuracy|supervision) after/i, "bell"],
  [/after you write/i, "mail"],
  [/sector experience/i, "person"],
];

/* First match wins, so narrow words come before wide ones. */
const RULES: [RegExp, Topic][] = [
  [/co-?founder|still unsure|unclear|without a clear|no one to|gaps? in|not sure/i, "ask"],
  [/one contained|thin slice|pick a slice|go narrow|smallest|one job|narrow the|one department|one side|which part|first version|\bmvps?\b|core task/i, "slice"],
  [/healthcare|clinic|patient|care provider|caregiver|\bcarers?\b|families/i, "health"],
  [/education|school|college|student|course|admission|alumni|learning (platform|and)|train (two|your|the)|training|onboarding/i, "learn"],
  [/travel|transport|driver|shipping|deliver(ed|y (partner|route))|fleet|dispatch|\btrip\b|supplier|traveller/i, "truck"],
  [/manufactur|industrial|specification|technical catalog|data sheet|catalogue|spare parts/i, "factory"],
  [/inventory|stock|packed|procurement|warehouse|vendor|product data|returned/i, "box"],
  [/marketplace|seller|two sides|harder side|match by hand|dealers|partners and franch/i, "market"],
  [/checkout|payment|billing|invoic|payout|refund|\bpaid$|charge early|subscription|purchase order/i, "payment"],
  [/ecommerce|store|shop|cart\b|woocommerce|shopify|product pages|quick order|theme/i, "store"],
  [/quote|compare (notes|with|the)|line by line|estimate|\bcompare$|scope and price|totals differ/i, "quote"],
  [/price|pricing|cost|budget|margin|average sale|return on|profit|money|spend|fees?\b|cost sensibly/i, "money"],
  [/local proof|local search|local questions|maps?\b.*(business|local)|jaipur|location/i, "local"],
  [/\bads?\b|advert|campaign|paid (demand|search)|remarketing|promot|marketing$|clicks?\b/i, "ads"],
  [/social|linkedin|publish and reply|profile (set|rev)|channels?/i, "social"],
  [/keyword|seo\b|search|be(ing)? found|found again|^found$|rank|visibility|discover|google/i, "search"],
  [/conversion|enquir|sign.?up|lead\b|leads|landing|call to action|button|more customers|acquisition/i, "funnel"],
  [/agent|assistant|chatbot|act within|let an|act and report|ai judg/i, "agent"],
  [/\bai\b|llm|rag\b|language (model|feature)|predicti|python|machine|computer vision|recommendation engine|evaluation|passages|model serv|answer is written|batteries/i, "brain"],
  [/video|film|footage|shoot|motion|demo|silence|script\b/i, "video"],
  [/photo|image|media handling|camera/i, "image"],
  [/mobile|phone|\bapps?\b|ios|android|react native|flutter|expo\b|store listing|field staff/i, "phone"],
  [/dashboard|report|analytic|kpi|figures shown/i, "dashboard"],
  [/measure|baseline|number|metric|record the|results?\b|track(ed|ing)?\b|traction/i, "chart"],
  [/automat|workflow|approval|fewer manual|connect and|process|routine|follow-?up|order and job|event messages/i, "flow"],
  [/integrat|connect|\bapis?\b|plug-?in|extension|webhook|disconnected|sync|contract\b.*(run|limit)|agree the contract/i, "link"],
  [/portal|customer accounts?|log ?in|accounts? and|member|self-service|passages/i, "portal"],
  [/roles?\b|permission|access|admin\b|named accounts|only who|who can|tenancy|editor access/i, "lock"],
  [/secur|protect|safe|privacy|confiden|complian|secret|backup|trust|contain$|sessions|audit history|limits\b/i, "shield"],
  [/data|database|content model|records?\b|migrat|move (content|everyone|across)|import|redirect|definition|source\b/i, "data"],
  [/logo|brand|colou?r|identity|\bvoice\b|name and tag|style page|named styles|position/i, "brand"],
  [/speed|performance|fast|slow|load|cach|core web/i, "speed"],
  [/legacy|moderni|old\b|replace|rebuild|redesign|refresh|update|upgrade|switch|retire|before.*after|refine/i, "refresh"],
  [/recover|rescue|fix|repair|stabilis|stuck|broken|goes wrong|mistake|fails?\b|nearly finished|remove|clean up|debt|reproduce/i, "repair"],
  [/care\b|aftercare|support|maintenance|look after|warranty|stay\b|since launch|keep(ing)? .*healthy|first month|help desk|afterwards/i, "care"],
  [/launch|release|go live|start(ing)? (your|with|up)|startup|publish|roll ?out|first ninety|pilot|decolla|market$/i, "launch"],
  [/test|experiment|trial|try\b|prototype|prove|proof|rehearse|shadow|usability|working files/i, "test"],
  [/monitor|watch|alert|warn|observ|live update|live feature|healthy|logs?\b/i, "bell"],
  [/wireframe|design|figma|interface|\bux\b|user experience|component|flows?$|screens?\b|styling/i, "design"],
  [/editor|cms\b|wordpress|webflow|framer|sanity|strapi|headless|live preview|studio|reusable section|builder|template/i, "editor"],
  [/website|web app|front.?end|react|next\.js|web and|pages?\b|sites?\b|marketing site|digital (presence|experience)|browser|\bforms?\b|menus?/i, "site"],
  [/code|engineer(ing)?\b|developer|software|laravel|node|library|libraries|version control|automated tests|build/i, "code"],
  [/architect|structure|foundation|platform|layers|system|multi|tech stack|stack/i, "layers"],
  [/server|hosting|cloud|infrastructure|environment|deploy|back ?end|scal(e|ing|ability)|capacity|traffic/i, "cloud"],
  [/article|blog|content|copy\b|writ(e|ing)|script|guide|headline|insight|calendar|words/i, "article"],
  [/document|notes?\b|record|brief\b|paper|case stud|sales material|policy|report$|in writing|written|decisions on/i, "document"],
  [/email|inbox|newsletter|mail|we reply|reply/i, "mail"],
  [/schedul|booking|appointment|day one|every week|month|weeks?\b|rhythm|calendar|deadline|quiet day/i, "calendar"],
  [/time|hour|minutes?|wait\b|delay|days?\b|late\b|overlap|pressure/i, "clock"],
  [/plan|roadmap|phase|programme|priorit|sequence|order of|timeline|next steps/i, "plan"],
  [/path|route|journey|stage|step\b|direction|navigate/i, "road"],
  [/choose|decide|decision|weigh|option|versus| or |fair|fit\b|trade-off|opportunit/i, "scale"],
  [/partner|handover|hand over|relationship|together|agree|commit|promise|ownership|white-label|contract/i, "hand"],
  [/team|people|staff|department|pod\b|colleague|hr\b|vendors|programme|clients?\b|customers?\b|users?\b|sales$/i, "team"],
  [/senior|specialist|expert|interview|candidate|manager|strategist|lead$|meet the|who (you|does)|reader|account/i, "person"],
  [/talk|conversation|call\b|feedback|language|discuss|listen|interview|alignment/i, "talk"],
  [/message|chat|comment|say it|tell/i, "chat"],
  [/question|ask|why\b|know|cannot|can’t|clarity|understand/i, "ask"],
  [/checklist|check|review|assess|audit|requirement|approve|list\b|quality|standard|cover/i, "check"],
  [/map\b|sitemap|url|inventory of|archive|organis/i, "map"],
  [/grow|improve|increase|optimi|expand|widen|extend|evolve|open up|compounding|learn/i, "grow"],
  [/goal|target|outcome|focus|purpose|success|problem|need/i, "target"],
  [/global|international|country|countries|abroad|world|language|distance/i, "globe"],
  [/idea|think|explore|create|creation|concept|suggest|bet\b/i, "idea"],
  [/compass|guid|lead|truth|govern|rule/i, "steer"],
  [/custom|flexib|split|separate|difference|compared/i, "split"],
];
const STARTS = RULES.map(([re, topic]) => [new RegExp(`(?:^|[^a-z])(?:${re.source})`, "i"), topic] as const);

/** General scenes for items whose words match nothing that is still free */
const SPARE: Topic[] = ["check", "document", "road", "team", "steer", "site", "plan", "talk", "grow", "layers", "target", "person", "chart", "idea", "split", "scale", "map", "globe"];

/** One fitting drawing per item. No drawing repeats inside a section. */
export const pickArt = (items: { title: string; text?: string }[], taken?: Topic[]): Art[] => pickTopics(items, taken).map((t) => TOPICS[t]());

export function pickTopics(items: { title: string; text?: string }[], taken: Topic[] = []): Topic[] {
  const used = new Set<Topic>(taken);
  const chosen: (Topic | undefined)[] = [];
  const find = (s: string) => STARTS.find(([re, t]) => !used.has(t) && re.test(s))?.[1];
  const keep = (i: number, t?: Topic) => { if (t) { used.add(t); chosen[i] = t; } };
  // Titles first, for every item, so a word in one text never takes the drawing another title needs
  items.forEach((x, i) => keep(i, TITLES.find(([re, t]) => !used.has(t) && re.test(x.title))?.[1]));
  items.forEach((x, i) => { if (!chosen[i]) keep(i, find(x.title)); });
  items.forEach((x, i) => { if (!chosen[i]) keep(i, find(x.text ?? "") ?? SPARE.find((t) => !used.has(t))); });
  return chosen.map((t) => t ?? "check");
}

const plain = (html = "") => html.replace(/<[^>]*>/g, "").replace(/\]\([^)]*\)/g, "]");

/** One large drawing for each section of a page, given in page order. A page never shows the same one twice. */
export function pageArts(sections: ({ title: string; text?: string } | undefined)[]): (Art | undefined)[] {
  const used: Topic[] = [];
  return sections.map((x) => {
    if (!x) return undefined;
    const [topic] = pickTopics([{ title: plain(x.title), text: plain(x.text) }], used);
    used.push(topic);
    return TOPICS[topic]();
  });
}

/** The drawing for one section on its own */
export const sectionArt = (title: string, text?: string) => pageArts([{ title, text }])[0]!;

/* ---------- Small drawings for lists of links, 84 × 60 ---------- */

const M = (body: string): Art => svg(84, 60, body, "mini");
const FRAMES: ((i: IconName) => string)[] = [
  (i) => at(8, 4, sheet(0, 0, 46, 52)) + bar(17, 20, 20, "full", 1, 4) + bar(17, 29, 28, "mid", 2, 4) + bar(17, 38, 18, "mid", 3, 4) + tile(44, 22, i, 4, 32),
  (i) => screen(6, 6, 66, 48, 10) + bar(14, 24, 26, "full", 1, 4) + bar(14, 33, 38, "mid", 2, 4) + bar(14, 42, 22, "soft", 3, 4) + tile(48, 22, i, 4, 32),
  (i) => R(8, 6, 34, 34, 8, "mid", "pp", 0) + R(8, 45, 34, 8, 4, "soft", "gx", 1) + R(48, 6, 28, 12, 5, "lime", "pp", 2) + tile(40, 22, i, 4, 34),
  (i) => R(6, 10, 62, 44, 9, "white", "", 0, G0) + O(18, 23, 5, "full", "pp", 1) + bar(28, 20.500, 28, "mid", 2) + O(18, 41, 5, "mid", "pp", 2) + bar(28, 38.500, 18, "soft", 3) + tile(48, 20, i, 4, 32),
];
export const miniArt = (icon: IconName, k: number) => M(FRAMES[k % FRAMES.length](icon));

