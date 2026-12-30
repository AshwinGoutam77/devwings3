import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";
import { docMeta, loadPage } from "@/utils/doc";

export const generateMetadata = async (): Promise<Metadata> => docMeta(await loadPage("/privacy-policy"));

export default async function PrivacyPolicyPage() {
  return <LegalPage page={await loadPage("/privacy-policy")} updated="29 December 2026" />;
}
