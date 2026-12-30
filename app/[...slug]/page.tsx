import type { Metadata } from "next";
import pages from "@/content/pages.json";
import SitePage from "@/app/components/site/Page";
import { docMeta, loadPage } from "@/utils/doc";

/* Every page that has a content file and no folder of its own is built here. */

export const dynamicParams = false;

const OWN_FOLDER = ["/", "/careers", "/contact", "/faq", "/privacy-policy", "/sitemap", "/terms-and-conditions"];

export const generateStaticParams = () =>
  pages.filter((p) => !OWN_FOLDER.includes(p.path)).map((p) => ({ slug: p.path.slice(1).split("/") }));

type Props = { params: Promise<{ slug: string[] }> };
const load = async ({ params }: Props) => loadPage(`/${(await params).slug.join("/")}`);

export async function generateMetadata(props: Props): Promise<Metadata> {
  return docMeta(await load(props));
}

export default async function Page(props: Props) {
  return <SitePage page={await load(props)} />;
}
