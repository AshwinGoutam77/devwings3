import type { Metadata } from "next";
import localFont from "next/font/local";
import { metadata as homeMetadata } from "../page";
import Home9 from "./Home9";

/* Archivo (SIL Open Font License). Its letters can go from narrow (62%) to wide (125%). */
const archivo = localFont({
  src: "./ArchivoVariable.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-archivo",
  display: "swap",
});

/* Design draft of the homepage. Hidden from Google until it is approved. */
export const metadata: Metadata = {
  ...homeMetadata,
  robots: { index: false, follow: false },
};

export default function Home9Page() {
  return (
    <div className={archivo.variable}>
      <Home9 />
    </div>
  );
}
