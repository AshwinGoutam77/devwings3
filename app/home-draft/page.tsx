import type { Metadata } from "next";
import home from "@/content/pages/home.json";
import { docMeta, getPage } from "@/utils/doc";
import { homeFont } from "./homeFont";
import HomeDraft from "./HomeDraft";

/* Design draft. Hidden from Google until it is approved. */
export const metadata: Metadata = { ...docMeta(home), robots: { index: false, follow: false } };

export default async function Page() {
  return <div className={homeFont}><HomeDraft page={await getPage("/")} /></div>;
}
