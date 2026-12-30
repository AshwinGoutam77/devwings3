import React from 'react';
import Code from './Code';
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Devwings | Architecture-First Product Engineering", 
    description:
        "Devwings is an architecture-first engineering and growth partner founded by Prafull Gupta, delivering 200+ solutions across 10+ countries.",
    metadataBase: new URL("https://devwings.com"),
    alternates: {
        canonical: "/about",
    },
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        title: "About Devwings, Architecture-First Product Engineering",
        description:
            "Founded by Prafull Gupta. 200+ digital solutions delivered across 10+ countries through an Architecture-First approach.",

        url: "https://devwings.com/about",
        siteName: "Devwings",
        type: "website",
        images: [
            {
                url: "https://devwings-new.vercel.app/images/og-image.webp",  
                alt: "Prafull Gupta, Founder and CTO of Devwings",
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
