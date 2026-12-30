
import React from 'react';
import Code from './Code';
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: "Client Testimonials and Results | Devwings",
  description:
    "See what teams across product, growth, and delivery say about working with Devwings, with measurable results from real engagements.",
  metadataBase: new URL("https://devwings.com"),
  alternates: {
    canonical: "/testimonials",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Client Testimonials and Results | Devwings",
    description:
      "See what teams across product, growth, and delivery say about working with Devwings, with measurable results from real engagements.",
    url: "https://devwings.com/testimonials",
    siteName: "Devwings",
    type: "website",
    images: [
      {
        url: "https://devwings-new.vercel.app/images/og-image.webp",
        alt: "Client testimonials and results, Devwings",
      },
    ],
  },
};
const page = () => {
  return (
    <Code />
  );
}

export default page;
