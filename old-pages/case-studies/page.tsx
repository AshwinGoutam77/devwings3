import React from 'react';
import type { Metadata } from "next";
import Code from './Code';

export const metadata: Metadata = {
    title: "Case Studies: Product, Growth and AI Projects | Devwings",

    description:
        "Devwings case studies across product engineering, digital experience, SEO growth, and AI automation, with real client outcomes across 10+ countries.",

    metadataBase: new URL("https://devwings.com"),

    alternates: {
        canonical: "/case-studies",
    },

    robots: {
        index: true,
        follow: true,
    },

    openGraph: {
        title: "Case Studies: Product, Growth and AI Projects | Devwings",

        description:
            "Devwings case studies across product engineering, digital experience, SEO growth, and AI automation, with real client outcomes across 10+ countries.",

        url: "https://devwings.com/case-studies",
        siteName: "Devwings",
        type: "website",
        locale: "en_US",

        images: [
            {
                url: "https://devwings-new.vercel.app/images/og-image.webp", // Replace with your page-specific OG image
                alt: "Devwings case studies overview, engineering and growth projects across multiple industries and countries",
            },
        ],
    },
};
const page = () => {
  return (
    <Code/>
  );
}

export default page;
