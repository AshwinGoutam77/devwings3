import type { Metadata } from "next";
import service from "@/content/pages/services--web-applications.json";
import { docMeta, getPage } from "@/utils/doc";
import { fonts } from "../../home-draft/fonts";
import WebAppDraft from "./WebAppDraft";

/* Design draft. Hidden from Google until it is approved. */
export const metadata: Metadata = { ...docMeta(service), robots: { index: false, follow: false } };

export default async function Page() {
  return <div className={fonts}><WebAppDraft page={await getPage("/services/web-applications")} /></div>;
}
