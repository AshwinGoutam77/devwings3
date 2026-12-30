import { Metadata } from 'next'; 
import Code from './Code';

export const metadata: Metadata = {
    title: "Digital Experience Services, UX to Conversion | Devwings",

    description:
        "Website, UX, and ecommerce experience systems built around real user behavior. Architecture-First delivery for startups through enterprise teams.",

    metadataBase: new URL("https://devwings.com"),

    alternates: {
        canonical: "/digital-experience",
    },

    robots: {
        index: true,
        follow: true,
    },

    openGraph: {
        title: "Digital Experience Services, UX to Conversion | Devwings",

        description:
            "Website, UX, and ecommerce experience systems built around real user behavior. Architecture-First delivery for startups through enterprise teams.",

        url: "https://devwings.com/digital-experience",
        siteName: "Devwings",
        type: "website",

        images: [
            {
                url: "https://devwings-new.vercel.app/images/og-image.webp", // Replace with your page-specific OG image
                alt: "Devwings digital experience and UX design services overview",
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