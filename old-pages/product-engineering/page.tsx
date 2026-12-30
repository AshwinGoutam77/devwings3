import { Metadata } from 'next'; 
import Code from './Code';

export const metadata: Metadata = {
  title: "Product Engineering, Architecture-First | Devwings",

  description:
    "Product engineering for startups, scale-ups, and enterprises. Architecture-first systems built to scale without rebuilds. 200+ solutions delivered.",

  metadataBase: new URL("https://devwings.com"),

  alternates: {
    canonical: "/product-engineering",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Product Engineering, Architecture-First | Devwings",

    description:
      "Product engineering for startups, scale-ups, and enterprises. Architecture-first systems built to scale without rebuilds.",

    url: "https://devwings.com/product-engineering",
    siteName: "Devwings",
    type: "website",

    images: [
      {
        url: "https://devwings-new.vercel.app/images/og-image.webp", // Replace with your page-specific OG image
        alt: "Devwings product engineering, architecture-first systems built for scale",
      },
    ],
  },
};
const page = () => {
  return (
  <Code/>
  )
}

export default page