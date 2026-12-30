import type { Metadata } from "next";

const OG_IMAGE = "https://devwings.com/assets/og.png";

/** Title, description, canonical link and share preview for one page. */
export const pageMeta = (path: string, title: string, description: string): Metadata => ({
  title,
  description,
  metadataBase: new URL("https://devwings.com"),
  alternates: { canonical: path },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: `https://devwings.com${path}`,
    siteName: "Devwings",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
});
