import type { Metadata } from "next";
import { metadata as homeMetadata } from "../page";
import Home7 from "./Home7";

export const metadata: Metadata = {
  ...homeMetadata,
  robots: { index: false, follow: false },
};

export default function Home7Page() {
  return <Home7 />;
}
