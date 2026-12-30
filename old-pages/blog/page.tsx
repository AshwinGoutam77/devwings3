import React from 'react';
import Code from './Code';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Blog: Product Engineering and Growth Insights | Devwings",
    description:
        "Practical articles on product engineering, digital experience, AI and automation, and SEO and performance growth from the Devwings team.",

    metadataBase: new URL("https://devwings.com"),

    alternates: {
        canonical: "/blog",
    },
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        title: "Blog: Product Engineering and Growth Insights | Devwings",
        description:
            "Practical articles on product engineering, digital experience, AI and automation, and SEO and performance growth from the Devwings team.",
        url: "https://devwings.com/blog",
        siteName: "Devwings",
        type: "website",
        locale: "en_US",
        images: [
            {
                url: "https://devwings-new.vercel.app/images/og-image.webp", // Replace with your page-specific OG image
                alt: "Devwings blog, articles on product engineering, digital experience, AI and automation, and SEO and performance growth",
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
