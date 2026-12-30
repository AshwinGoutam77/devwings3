import type { Metadata } from "next";
import { metadata as homeMetadata } from "../page";
import Home8 from "./Home8";

export const metadata: Metadata = {
  ...homeMetadata,
  robots: { index: false, follow: false },
};

export default function Home8Page() {
  return <Home8 />;
}
