import { more, portals, product1, product2 } from "./iso/approved.js";

/* The drawings the owner approved with the two example pages, and the ones every page shares.
   Ids inside a drawing must not appear twice on one page, so a second copy gets its own. */
/** Drops a colour that a drawing declares twice, because a piece in it is used more than once */
export const once = (svg: string) => { const seen = new Set<string>(); return svg.replace(/<linearGradient id="(\w+)".*?<\/linearGradient>/g, (all, id: string) => (seen.has(id) ? "" : (seen.add(id), all))); };
const again = (svg: string) => svg.replace(/(["(#])([gu])(\d{2,})/g, "$1m$2$3");

/** Question drawer beside the frequent questions */
export const ask: string = portals.ask;
/** The last call of a page */
export const closing: Record<"plan" | "portal" | "groups", string> = { plan: more.sort, portal: more.five, groups: portals.five };

const services = [more.custom, product1.services[1], product1.services[2], more.web, more.mobile, product1.services[5]] as string[];

type Own = { drawings?: string[]; one?: string; fit?: string[] };
/** By page and position of the section */
export const OWN: Record<string, Record<number, Own>> = {
  "/product-engineering": {
    0: { drawings: services }, 1: { drawings: product1.stages }, 2: { drawings: [...product2.approach.slice(0, 3), more.kept] }, 3: { one: product2.four },
    4: { fit: product2.fit }, 5: { drawings: product2.quality }, 6: { one: more.after }, 8: { drawings: [product2.lock] }, 9: { one: product2.ask },
  },
  "/solutions/business-portals": {
    1: { drawings: portals.groups }, 2: { drawings: portals.steps }, 3: { one: portals.visit }, 4: { drawings: portals.kinds }, 5: { one: portals.secure },
    6: { fit: portals.fit }, 8: { one: portals.adopt }, 9: { drawings: portals.rel }, 10: { one: portals.ask },
  },
};
export { again };
for (const page of Object.values(OWN)) for (const own of Object.values(page)) {
  own.drawings = own.drawings?.map(once);
  own.fit = own.fit?.map(once);
  own.one = own.one && once(own.one);
}
