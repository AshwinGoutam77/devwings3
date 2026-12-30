import Herosection from '../components/Herosection';
import Container from '../components/Container';
import Heading from '../components/Heading';
import FAQSection from '../components/FAQSection';
import Footer from '../components/Footer';
import PrinciplesGrid from '../components/PrinciplesGrid';
import { Ecosystem, Practice, Selection, Standards } from './TechSections';
import type { Metadata } from "next";
import StrategicReviewCTA from '../components/StrategicReviewCTA';
import { generateFAQSchema, generateGraphSchema } from '@/utils/schema.utils';
import JsonLd from '../components/JsonLd';
import ArchitectureStack from '../components/ArchitectureStack';

export const metadata: Metadata = {
    title: "How Devwings Chooses Technology | Devwings",

    description:
        "Architecture-first technology decisions for growing businesses. Devwings selects stacks based on scalability and long-term maintainability, not preference.",

    metadataBase: new URL("https://devwings.com"),

    alternates: {
        canonical: "/technology",
    },

    robots: {
        index: true,
        follow: true,
    },

    openGraph: {
        title: "How Devwings Chooses Technology",

        description:
            "Architecture-first technology decisions for growing businesses. Devwings selects stacks based on scalability and long-term maintainability, not preference.",

        url: "https://devwings.com/technology",
        siteName: "Devwings",
        type: "website",

        images: [
            {
                url: "https://devwings-new.vercel.app/images/og-image.webp", // Replace with your page-specific OG image
                alt: "Devwings technology decision framework, architecture before technology selection",
            },
        ],
    },
};
const page = () => {
    const faqData = [
        {
            question: "What technologies does Devwings work with?",
            answer: "Our technology ecosystem covers product engineering, CMS, ecommerce, cloud infrastructure, AI, workflow automation, design, video production, SEO, social media and digital marketing. The right tools depend on your requirements.",
        },
        {
            question: "How do you choose the right technology stack?",
            answer: "We start with business objectives, users, architecture and integrations. We compare established platforms and custom approaches against performance, security, budget, maintainability and long-term ownership.",
        },
        {
            question: "Can you improve an existing platform without rebuilding it?",
            answer: "We assess the existing architecture, codebase and integrations first. Where appropriate, we build on what already works through targeted improvements or phased migration.",
        },
        {
            question: "How do creative and marketing technologies fit alongside development?",
            answer: "Design, video, social media optimisation (SMO), SEO and marketing tools can work alongside development to support a consistent brand experience and digital visibility. The right mix depends on your goals and agreed project scope.",
        },
        {
            question: "Can AI be integrated into our existing systems?",
            answer: "Suitable AI capabilities can be added through APIs, intelligent workflows and application integrations. AI-assisted creative production can also support content workflows, with human review. The approach depends on data, privacy, security and the intended outcome.",
        },
        {
            question: "Can our platform evolve and be maintained after launch?",
            answer: "We consider maintainability, documentation, future features and integrations during planning. Handover and ongoing support arrangements are defined according to the engagement.",
        },
    ];
    const faqSchema = generateFAQSchema(faqData);
    const unifiedGraph = generateGraphSchema([faqSchema]);

    return (
        <div>
            <JsonLd data={unifiedGraph} />
            <Herosection
                label='Technology & Engineering'
                title=<>Made For <span className="highlight">Longevity</span></>
                description='From engineering and emerging AI to creative production and digital growth, we choose technologies around business goals, scalability and long-term value, not predefined tool preferences.'
                image="/images/technology-hero.webp"
                mobileImage="/images/technology-mobile-hero.webp"
                secondaryButton={{
                    text: "See Case Studies",
                    slug: "/case-studies",
                }}
                primaryButton={{
                    text: "Explore Our Technology",
                    slug: "#ecosystem",
                }}
                isTrustBar={false}
                info="Every technology decision begins with architecture."
            />
            <Ecosystem />
            <section className='section-gap relative overflow-hidden bg-surface'>

                <Container>
                    <div className="grid lg:grid-cols-2 grid-cols-1 items-center gap-x-5 lg:gap-y-10 gap-y-5 relative">
                        <div>
                            <Heading heading="Technology Follows <span class='highlight'> Architecture</span>" subheading='Technology choices should follow the problem, not the other way around.' centerHeading={false} preventGap />
                            <p className='mt-5'>
                                We first understand business requirements, users, integrations, operational workflows, and future growth. The right technologies are then selected to support the architecture, scalability, performance, and long-term maintainability of the platform.
                            </p>
                        </div>
                        <div>
                            <ArchitectureStack />
                        </div>
                    </div>
                </Container>
            </section>
            <Selection />
            <PrinciplesGrid />
            <Practice />
            <Standards />
            <FAQSection
                subheading='Clear answers about our approach to technology decisions.'
                title="Frequently Asked <span class='highlight'> Questions</span>"
                faqs={faqData}
            />
            <div className="bg-surface">

                <StrategicReviewCTA
                    uptext="Let’s build what comes next"
                    headingHtml='The Right Technology Starts with <span class="highlight">the Right Decisions.</span>'
                    subheading="Building a product, modernising a platform, creating content or growing your digital presence? Let’s identify the right technology approach for your business."
                    sublineHtml='Architecture comes first. Technology follows.'
                    primaryButton={{
                        href: "/contact",
                        label: "Book a Strategy Call",
                    }}
                    secondaryButton={{ href: "/estimate", label: "Get Your Estimate" }}
                />
            </div>

            <Footer />
        </div>
    );
}

export default page;
