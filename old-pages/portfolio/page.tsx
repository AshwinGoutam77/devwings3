import React from 'react';
import Code from './Code';
import { Metadata } from 'next';
export const metadata: Metadata = {
    title: "Client Portfolio, Engineering-Led Platforms | Devwings",
    description:
        "Browse Devwings' portfolio of engineering-led platforms across healthcare, automotive, finance, and more, built for clients in 10+ countries.",
    metadataBase: new URL("https://devwings.com"),
    alternates: {
        canonical: "/portfolio",
    },
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        title: "Client Portfolio, Engineering-Led Platforms | Devwings",
        description:
            "Browse Devwings' portfolio of engineering-led platforms across healthcare, automotive, finance, and more, built for clients in 10+ countries.",
        url: "https://devwings.com/portfolio",
        siteName: "Devwings",
        type: "website",
        images: [
            {
                url: "https://devwings-new.vercel.app/images/og-image.webp",
                alt: "Devwings portfolio, engineering-led platforms across industries and markets",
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
