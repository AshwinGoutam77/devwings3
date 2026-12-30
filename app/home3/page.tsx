import type { Metadata } from "next";
import HomeThree from "./HomeThree";

export const metadata: Metadata = {
  title: "Ideas deserve wings. | Devwings",
  description: "Thoughtful design. Serious engineering. Devwings builds digital products, websites and AI systems for your next chapter.",
  robots: { index: false, follow: false },
};

export default function Home3Page() {
  return <HomeThree />;
}
