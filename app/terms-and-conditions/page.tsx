import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";
import { docMeta, loadPage } from "@/utils/doc";

export const generateMetadata = async (): Promise<Metadata> => docMeta(await loadPage("/terms-and-conditions"));

export default async function TermsPage() {
  return <LegalPage page={await loadPage("/terms-and-conditions")} updated="29 December 2026" />;
}
