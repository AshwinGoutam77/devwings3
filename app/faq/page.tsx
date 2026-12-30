import type { Metadata } from "next";
import { Shell } from "../components/site/blocks";
import FaqGroups from "../components/site/FaqGroups";
import SitePage from "../components/site/Page";
import { docMeta, loadPage } from "@/utils/doc";

export const generateMetadata = async (): Promise<Metadata> => docMeta(await loadPage("/faq"));

export default async function FaqPage() {
  const page = await loadPage("/faq");
  const groups = page.sections.filter((s) => s.type === "faq").map(({ title, faqs }) => ({ title, faqs: faqs! }));
  // The six groups are shown in one section with search
  const sections = [...page.sections.filter((s) => s.type !== "faq"), { type: "faq groups", title: "All questions" }];
  return <SitePage page={{ ...page, sections }} slots={{ "faq groups": ({ look }) => <Shell look={look} name="fqx"><FaqGroups groups={groups} /></Shell> }} />;
}
