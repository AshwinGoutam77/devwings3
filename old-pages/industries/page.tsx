import { Section, WorkCards, type WorkItem } from "../components/sections";
import { ActionButton } from "../components/ui/Button";
import Herosection from "../components/Herosection";
import Footer from "../components/Footer";
import type { Metadata } from "next";
import StrategicReviewCTA from "../components/StrategicReviewCTA";
import IndustryGrid from "../components/IndustryGrid";
import IndustryChallenges from "../components/IndustryChallenges";
export const metadata: Metadata = {
    title: "Industries We Serve | Digital Product Engineering | Devwings",

    description:
        "Explore how Devwings builds digital products, software platforms and workflow solutions for healthcare, education, logistics, real estate, ecommerce and more.",

    metadataBase: new URL("https://devwings.com"),

    alternates: {
        canonical: "/industries",
    },

    robots: {
        index: true,
        follow: true,
    },

    openGraph: {
        title: "Industries We Serve, Engineered for Context",

        description:
            "Devwings builds industry-specific platforms for healthcare, fintech, SaaS, ecommerce, and more, using an Architecture-First Delivery Model.",

        url: "https://devwings.com/industries",
        siteName: "Devwings",
        type: "website",
        locale: "en_US",

        images: [
            {
                url: "https://devwings-new.vercel.app/images/og-image.webp", // Replace with your page-specific OG image
                alt: "Industries served by Devwings",
            },
        ],
    },
};

const WORK: WorkItem[] = [
    { image: "/portfolio/showcase/big-bang.webp", alt: "Pages of the redesigned Big Bang website", label: "Professional Services", title: "Big Bang", text: "A redesigned WordPress website that clarifies service discovery and strengthens the technical foundation for digital growth.", href: "/case-studies/bigbang", cta: "Read Case Study" },
    { image: "/portfolio/showcase/pip-pip-yalah.webp", alt: "Pip Pip Yalah ride sharing screens on phones", label: "Travel & Mobility", title: "Pip Pip Yalah", text: "A customer-focused travel platform designed to simplify ride discovery and the booking experience.", href: "/portfolio", cta: "Explore Portfolio" },
    { image: "/portfolio/showcase/world-caregivers.webp", alt: "World Caregivers website on phones", label: "Caregiving & Community", title: "World Caregivers", text: "A supportive digital experience connecting caregivers with relevant resources, services and community information.", href: "/portfolio", cta: "Explore Portfolio" },
];

const page = () => {
    return (
        <div>
            <Herosection
                label="Industries We Serve"
                title="Technology Built Around <span class='highlight'>Your Industry.</span>"
                description="We combine industry understanding, product thinking and digital engineering to solve business challenges and build systems that evolve with your needs."
                primaryButton={{ text: "Explore Industries", slug: "#industries" }}
                secondaryButton={{ text: "View Case Studies", slug: "/case-studies" }}
            />
            <Section
                id="industries"
                title="Industries & Platforms <span class='highlight'>We Work With.</span>"
                text="Industry-focused digital solutions designed around business requirements, operational challenges and customer needs."
            >
                <IndustryGrid />
            </Section>
            <IndustryChallenges />
            <Section
                title="Industry Challenges. <span class='highlight'>Real-World Solutions.</span>"
                text="Explore how we help businesses across industries solve challenges through digital products, technology and engineering."
            >
                <WorkCards items={WORK} />
                <div className="mt-10 text-center">
                    <ActionButton slug="/case-studies">View All Case Studies</ActionButton>
                </div>
            </Section>
            <StrategicReviewCTA
                headingHtml="Your Industry. <br class='hidden sm:block'/> <span class='highlight'>Our Engineering Expertise.</span>"
                subheading="Whether you're building a new product, improving an existing platform or solving a complex operational challenge, let's find the right way forward."
                primaryButton={{ label: "Discuss Your Project", href: "/contact" }}
                secondaryButton={{ label: "View Portfolio", href: "/portfolio" }}
            />
            <Footer />
        </div>
    );
}

export default page;
