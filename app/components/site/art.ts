import { pick } from "./iso/scenes.js";

/* Chooses drawings by the words of a section. One Arts object serves one page, so a drawing does not come back on the same page. */

type Words = { title: string; text?: string };
type Plate = "" | "a" | "b" | "c";

export class Arts {
  private used = new Set<string>();
  private times = new Map<string, number>();

  private take(items: Words[], variants: number) {
    return (pick(items, this.used) as string[]).map((k) => {
      const n = this.times.get(k) ?? 0;
      this.times.set(k, n + 1);
      return [k, n % variants] as const;
    });
  }
  /** Drawings for cards and panels */
  scenes = (items: Words[], plate: Plate | Plate[] = "") =>
    this.take(items, 3).map(([k, n], i) => `scene-${k}-${n}${suffix(Array.isArray(plate) ? plate[i % plate.length] : plate)}.svg`);
  /** Small drawings for rows; they may use the same subject as a large one */
  minis = (items: Words[]) => {
    const own = new Set<string>();
    return (pick(items, own) as string[]).map((k, i) => `mini-${k}-${i % 10}.svg`);
  };
  /** One wide drawing with two subjects, beside a text */
  pair = (item: Words, plate: Plate = "") => { const [k, n] = this.take([item], 3)[0]; return `pair-${k}-${n}${suffix(plate)}.svg`; };
}
const suffix = (p: Plate) => (p ? `-${p}` : "");
