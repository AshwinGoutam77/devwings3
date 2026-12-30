import React from 'react';
import Code from './Code';
import { Metadata } from 'next';
export const metadata: Metadata = {
    title: "Request a Project Assessment | Devwings",
    description:
        "Request a project assessment from Devwings. Share your software, web, mobile, ecommerce or AI requirements and receive practical next steps.",
    metadataBase: new URL("https://devwings.com"),
    alternates: {
        canonical: "/estimate",
    },
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        title: "Request a Project Assessment | Devwings",
        description:
            "Request a structured project assessment from Devwings. Scope, timeline, and budget guidance, reviewed by a senior engineer.",
        url: "https://devwings.com/estimate",
        siteName: "Devwings",
        type: "website",
        images: [
            {
                url: "https://devwings-new.vercel.app/images/og-image.webp",
                alt: "Devwings project assessment request form",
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
