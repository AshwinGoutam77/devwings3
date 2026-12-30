import type { MetadataRoute } from "next";
import pages from "@/content/pages.json";

/* /work/pip-pip-yalah and /work/world-caregivers join this list when their figures are confirmed (see robots in their page files). */
const EXTRA = ["/work/bigbang", "/insights/why-your-company-requirements-a-digital-marketing-firm"];

/** Only pages that Google may show. A page leaves this list when its content file says "index": false. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...pages.filter((p) => p.index).map((p) => p.path), ...EXTRA];
  return paths.map((path) => ({ url: `https://devwings.com${path === "/" ? "/" : path}` }));
}
