import Herosection from "../components/Herosection";
import Footer from "../components/Footer";
import ArchitectureDeliveryModel from "../components/ArchitectureDeliveryModel";
import WhyApproachExists from "../components/WhyApproachExists";
import type { Metadata } from "next";
import StrategicReviewCTA from "../components/StrategicReviewCTA";
import ProcessCards from "../components/ProcessCards";

export const metadata: Metadata = {
  title: "Our Software Development Process | Devwings",

  description:
    "Discover how Devwings aligns business goals, technical architecture, and delivery through an architecture-first approach to building and scaling digital products.",

  metadataBase: new URL("https://devwings.com"),

  alternates: {
    canonical: "/process",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Architecture-First Delivery Process | Devwings",

    description:
      "The Architecture-First Delivery Model: Assessment, Blueprint, Build, Optimize and Grow. See how each stage reduces risk before development begins.",

    url: "https://devwings.com/process",
    siteName: "Devwings",
    type: "website",

    images: [
      {
        url: "https://devwings-new.vercel.app/images/og-image.webp", // Replace with your page-specific OG image
        alt: "Architecture-First Delivery Model, four-stage process diagram: Assessment, Blueprint, Build, Optimize and Grow",
      },
    ],
  },
};
const page = () => {
  return (
    <div>
      <Herosection
        label="Our Process"
        title="Execution Without Alignment Is <span class='highlight'>Expensive.</span>"
        description="Our Architecture-First Delivery Model aligns business goals, technology and execution before development begins, helping reduce uncertainty, risk and unnecessary rework."
        primaryButton={{ text: "Book a Strategy Call", slug: "/contact" }}
        secondaryButton={{ text: "Explore Our Process", slug: "#delivery-model" }}
      />
      <ArchitectureDeliveryModel />
      <WhyApproachExists />
      <ProcessCards />
      <StrategicReviewCTA
        headingHtml="Ready to Build <span class='highlight'>with Clarity?</span>"
        subheading="Let's understand your goals, assess your requirements and define the right direction before development begins."
        primaryButton={{ label: "Book a Strategy Call", href: "/contact" }}
        secondaryButton={{ label: "View Case Studies", href: "/case-studies" }}
      />
      <Footer />
    </div>
  );
};

export default page;