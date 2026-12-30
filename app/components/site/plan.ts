import type { Doc, DocSection } from "@/utils/doc";

/* Decides how the sections of a page look, so that neighbours never have the same ground or the same form. */

export type Ground = "white" | "mist" | "ink" | "deep";
export type Look = { form: string; ground: Ground; /** The section has round upper corners and lies over the one before */ over: boolean; /** Leaves room for the next section, which lies over it */ under: boolean; flip: boolean; nth: number };

const DARK = (g?: Ground) => g === "ink" || g === "deep";

/** Forms a group of cards can take, by how many cards there are. */
const CARDS: Record<number, [string, Ground | "light"][]> = {
  2: [["panels", "light"]],
  3: [["panels", "light"], ["deal", "deep"], ["doors", "ink"]],
  4: [["doors", "ink"], ["list", "light"], ["deal", "deep"], ["list", "ink"]],
  5: [["doors", "ink"], ["list", "light"], ["deal", "deep"], ["list", "ink"]],
  6: [["stage", "light"], ["list", "ink"], ["doors", "ink"], ["list", "light"]],
};

/** What a section can look like, best choice first. "light" becomes white or mist, whichever the section before is not. */
function options(s: DocSection, turn: number, set?: [string, Ground]): [string, Ground | "light"][] {
  if (set) return [set];
  if (s.tap) return [["tap", "light"]];
  const by = <T,>(list: T[]) => [...list.slice(turn % list.length), ...list.slice(0, turn % list.length)];
  switch (s.type) {
    case "cards": return by(CARDS[Math.min(6, Math.max(2, s.items!.length))]);
    case "text": return by([["dark", "deep"], ["light", "light"]]);
    case "checklist": return by([["dark", "ink"], ["light", "light"]]);
    case "steps": return s.items!.length === 4 ? by([["bars", "light"], ["climb", "light"]]) : [["bars", "light"]];
    case "sample": case "work": case "carousel": case "questions": case "openList": return [["", "ink"]];
    case "approach": return s.items!.length === 4 ? [["deal", "deep"]] : [["panels", "light"]];
    case "founder": case "quote area": return [["", "deep"]];
    default: return [["", "light"]];
  }
}

/** The two pages the owner approved keep their exact order of forms: section number, form, ground. */
export const SET: Record<string, Record<number, [string, Ground]>> = {
  "/product-engineering": { 0: ["list", "ink"], 1: ["", "white"], 2: ["deal", "deep"], 3: ["light", "white"], 5: ["doors", "ink"] },
  "/solutions/business-portals": { 0: ["", "mist"], 1: ["doors", "ink"], 2: ["bars", "white"], 3: ["dark", "deep"], 4: ["", "white"], 5: ["dark", "ink"] },
};

export function plan(page: Doc): Look[] {
  const seed = [...page.path].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 997, 7);
  const set = SET[page.path] ?? {};
  const looks: Look[] = [], seen = new Set<string>();
  page.sections.forEach((s, i) => {
    const nth = page.sections.slice(0, i).filter((x) => x.type === s.type && !x.tap === !s.tap).length;
    const prev: Ground = looks[i - 1]?.ground ?? (page.answer ? "white" : "ink"), next = page.sections[i + 1];
    const nextDark = next && options(next, 0, set[i + 1]).every(([, g]) => DARK(g as Ground));
    const all = options(s, seed + nth, set[i]);
    // Two dark sections must not touch, and a form is not repeated while another one is free
    const cost = ([form, g]: [string, Ground | "light"]) =>
      (DARK(g as Ground) && DARK(prev) && i ? 9 : 0) + (DARK(g as Ground) && nextDark ? 6 : 0) + (seen.has(s.type + form) ? 3 : 0);
    const [form, g] = all.reduce((a, b) => (cost(b) < cost(a) ? b : a));
    seen.add(s.type + form);
    const ground: Ground = g !== "light" ? g : s.tap && i && !DARK(prev) ? prev : prev === "mist" ? "white" : prev === "white" ? (s.type === "steps" || s.type === "table" ? "white" : "mist") : s.type === "overview" || s.type === "related" ? "mist" : "white";
    const over = i > 0 || Boolean(page.answer) ? ground !== prev && !(ground === "deep" && prev === "white") && !(ground === "white" && prev === "deep") : false;
    if (looks[i - 1]) looks[i - 1].under = over;
    looks.push({ form, ground, over, under: false, flip: (seed + nth) % 2 === 1, nth });
  });
  return looks;
}
