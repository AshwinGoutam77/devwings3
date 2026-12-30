import type { Metadata } from "next";
import Home from "./components/site/Home";
import home from "@/content/final/home.json";
import { docMeta, loadPage } from "@/utils/doc";

export const metadata: Metadata = docMeta(home);

export default async function HomePage() {
  return <Home page={await loadPage("/")} />;
}
