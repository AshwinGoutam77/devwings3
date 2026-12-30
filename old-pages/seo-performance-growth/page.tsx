import type { Metadata } from "next";
import { Braces, FileText, Filter, ListChecks, Megaphone, MessagesSquare, Radar, Search, SearchCheck, Star, Target, TrendingUp } from "lucide-react";
import CaseStudyCarousel from "../components/CaseStudyCarousel";
import FAQSection from "../components/FAQSection";
import Footer from "../components/Footer";
import HeroMockup from "../components/HeroMockups";
import JsonLd from "../components/JsonLd";
import ServicesHero from "../components/ServicesHero";
import StrategicReviewCTA from "../components/StrategicReviewCTA";
import { workSlides } from "../portfolio/slides";
import { generateFAQSchema, generateGraphSchema } from "@/utils/schema.utils";
import InlineCTA from "../components/InlineCTA";
import ProcessSection from "../components/ProcessSection";
import { AdsArt, ContentArt, FunnelArt, ReputationArt, SearchResultArt, SocialArt } from "../components/ServiceArt";
import ServiceCards from "../components/ServiceCards";
import { CardGrid, Section } from "../components/sections";
import WhoThisIsForSection from "../components/solutions/WhoThisIsForSection";

export const metadata: Metadata = {
    title: "SEO & Performance Growth Systems | Devwings",

    description:
        "SEO, AI search optimization, content, social media and paid campaigns that help businesses reach the right audiences and generate qualified demand.",

    metadataBase: new URL("https://devwings.com"),

    alternates: {
        canonical: "/seo-performance-growth",
    },

    robots: {
        index: true,
        follow: true,
    },

    openGraph: {
        title: "SEO & Performance Growth Systems | Devwings",

        description:
            "Architecture-First SEO, content, and paid acquisition systems built around qualified demand, not rankings alone.",

        url: "https://devwings.com/seo-performance-growth",
        siteName: "Devwings",
        type: "website",

        images: [
            {
                url: "https://devwings-new.vercel.app/images/og-image.webp",
                alt: "Devwings SEO and Performance Growth, Architecture-First search and demand systems",
            },
        ],
    },
};

const FAQS = [
  { question: "What does SEO and performance marketing include?", answer: "Depending on your business objectives, our services can include technical SEO, content strategy, AI search optimization, social media, paid advertising, conversion optimization and performance reporting." },
  { question: "What are AEO and GEO, and how do they differ from SEO?", answer: "Answer Engine Optimization (AEO) focuses on helping content provide useful answers to user questions. Generative Engine Optimization (GEO) focuses on discoverability within AI-generated search experiences. Both build on strong SEO foundations, reliable content and brand authority." },
  { question: "How long does SEO take to show results?", answer: "SEO is an ongoing process. Timelines depend on your website's existing visibility, competition, technical condition and marketing objectives. We assess these factors before recommending a practical strategy and expectations." },
  { question: "What is the difference between SEO and paid advertising?", answer: "SEO focuses on improving organic discoverability, while paid advertising uses targeted campaigns to purchase exposure. Both can work together to reach relevant audiences and support business growth." },
  { question: "Does Devwings provide social media marketing and optimization?", answer: "Yes. Depending on your engagement, we can help with social media strategy, profile optimization, content planning, creative development, audience engagement and performance measurement." },
  { question: "How do you measure marketing performance and ROI?", answer: "We establish relevant performance indicators based on your business goals. These can include qualified traffic, enquiries, conversions, acquisition costs and attributable revenue where reliable measurement is available." },
];

const SLIDES = workSlides([
  { name: "Big Bang", category: "Business Technology", heading: "A Website Built Around Clearer Discovery", text: "A WordPress website redesign combining clearer service content, improved navigation and technical SEO to strengthen the foundation for digital visibility.", tags: ["Website Redesign", "WordPress", "Technical SEO"] },
  { name: "Metrotest", category: "Testing & Compliance", heading: "Improving Service Discoverability", text: "A WordPress website redesign focused on helping customers find testing and compliance services, supported by web development and SEO.", tags: ["Website Development", "WordPress", "SEO"] },
  { name: "RightFirms", category: "AI Tools & Software Directory", heading: "A Directory Built to Be Found", text: "A directory platform with a search-friendly structure that helps people discover AI tools and software providers.", tags: ["Digital Platform", "Search Visibility"] },
]);

const STEPS = [
  { title: "Understand Demand", description: "Research audience behaviour, search intent, competitors and existing visibility to identify meaningful growth opportunities." },
  { title: "Build Around Customer Intent", description: "Align SEO, AI discovery, content and campaigns with the questions customers ask and the decisions they make." },
  { title: "Connect Discovery to Conversion", description: "Connect search, social media, paid campaigns and digital experiences to create clearer paths to meaningful action." },
  { title: "Measure, Learn & Improve", description: "Monitor relevant visibility, qualified traffic, enquiries and conversions to guide ongoing improvements." },
];

export default function Page() {
  return (
    <main>
      <JsonLd data={generateGraphSchema([generateFAQSchema(FAQS)])} />
      <ServicesHero
        eyebrow="SEO & Performance Growth"
        visual={<HeroMockup kind="seo" />}
        titleMain="Turn Digital Visibility Into"
        titleHighlight="Meaningful Business Growth."
        description="We connect SEO, AI search optimization, social media, content and performance marketing to help businesses reach the right audiences, generate qualified demand and turn visibility into measurable growth."
        primaryCtaText="Discuss Your Growth Strategy"
        bgColorClass="bg-hero"
      />
      <ServiceCards
        title="Search, Visibility & Performance Built Around <span class='highlight'>Real Demand.</span>"
        text="From organic search and AI discovery to social media and paid acquisition, we connect the strategies that help businesses reach relevant audiences and turn attention into action."
        items={[
          { icon: SearchCheck, title: "SEO & AI Search Optimization", text: "Improve your website's discoverability across traditional search engines and AI-powered search experiences with a stronger technical and content foundation.", points: ["Technical and on-page SEO", "Local, ecommerce and international SEO", "AEO and GEO"], href: "/services/seo-ai-search", cta: "See SEO & AI Search", art: SearchResultArt },
          { icon: FileText, title: "Content & Search Authority", text: "Build useful, credible content that answers customer questions, strengthens brand authority and supports organic discovery.", points: ["Content strategy and SEO content", "Topic clusters and internal linking", "Ethical link building and digital PR"], art: ContentArt },
          { icon: Megaphone, title: "Paid Media & Performance Marketing", text: "Reach relevant audiences through targeted advertising and continuously refined campaigns aligned with your business objectives.", points: ["Google Ads and PPC", "Meta and social media advertising", "Campaign testing and optimization"], art: AdsArt },
          { icon: MessagesSquare, title: "Social Media Marketing & Optimization", text: "Strengthen your social presence through relevant content, consistent brand communication and meaningful audience engagement.", points: ["Social media strategy and optimization", "Creative content, videos and reels", "Content planning and engagement"], href: "/smo-services", cta: "Explore SMO Services", art: SocialArt },
          { icon: Star, title: "Online Reputation & Brand Visibility", text: "Build a consistent, credible brand presence across the platforms where customers discover, evaluate and engage with your business.", points: ["Brand monitoring", "Online reputation management", "Business listings and brand consistency"], art: ReputationArt },
          { icon: Filter, title: "Conversion Optimization & Analytics", text: "Understand what drives meaningful engagement, enquiries and sales, and use those insights to improve marketing and digital experiences.", points: ["Conversion rate optimization", "GA4 and conversion tracking", "Performance reporting and insights"], art: FunnelArt },
        ]}
      >
        <InlineCTA className="mt-8" icon={Target} title="Looking to generate more qualified demand?" text="Let's identify the right search, content and acquisition strategy for your business." label="Discuss Your Growth Strategy" />
      </ServiceCards>
      <WhoThisIsForSection
        bgColor="bg-surface"
        title="More Traffic Doesn't Always Mean <span class='highlight'>More Business.</span>"
        description="Visibility alone does not create growth. Businesses need to reach relevant audiences, communicate clearly and convert attention into meaningful business outcomes."
        points={[
          { iconName: "search-x", title: "Limited Search & Brand Visibility", description: "Your business isn't reaching the audiences actively looking for your products or services." },
          { iconName: "file-question", title: "Content Without Clear Intent", description: "Your content attracts attention but doesn't consistently address customer needs and decisions." },
          { iconName: "wallet-cards", title: "Marketing Spend Without Direction", description: "Campaigns generate activity without a clear connection to qualified enquiries or sales." },
          { iconName: "bar-chart-3", title: "Lost Conversions & Unclear Measurement", description: "Disconnected experiences and incomplete tracking make it difficult to understand what's contributing to growth." },
        ]}
        ctaHeading="What Better Marketing Should Deliver"
        ctaChecklist={[
          "Greater visibility across relevant channels",
          "More qualified traffic and business enquiries",
          "Stronger brand recognition and trust",
          "Clearer measurement of marketing performance",
          "Better use of your marketing budget",
        ]}
        ctaDescription="Growth should be measured by business outcomes, not just impressions or rankings."
      />
      <ProcessSection
        steps={STEPS}
        headingText="Understand the Demand. Build the <span class='highlight'>Growth System.</span>"
        subheadingText="Effective growth requires more than individual SEO tasks or marketing campaigns. We understand your business, identify meaningful opportunities and connect the right strategies around measurable objectives."
        cta={{ label: "Explore Our Process", href: "/process" }}
      />
      <Section tone="soft" title="Be Found on Google. <span class='highlight'>Be Understood by AI.</span>" text="More buyers now ask ChatGPT, Gemini, Perplexity and Google's AI Overviews, and get an answer that names only a few sources. Being one of those sources depends on clear structure and useful content.">
        <CardGrid
          cols={4}
          items={[
            { icon: Braces, title: "Machine-Readable Structure", text: "Schema, entity markup and a clean technical structure, so AI systems can read what you do." },
            { icon: ListChecks, title: "Answer-Shaped Content", text: "Pages written so a specific question has a specific, clear answer in one place." },
            { icon: Radar, title: "Entity & Citation Signals", text: "Consistent facts about your business across the web, so trusted sources agree with each other." },
            { icon: TrendingUp, title: "Measuring AI Visibility", text: "Checking where your brand is mentioned in AI answers, not only where you rank." },
          ]}
        />
      </Section>

      <CaseStudyCarousel caseStudiesData={SLIDES} bgcolor="bg-white" heading="Growth Strategies Backed by <span class='highlight'>Real Work.</span>" subheading="Explore selected projects where we've helped businesses improve digital visibility, strengthen their online presence and create a better foundation for measurable growth." />

      <div className="bg-surface">
        <FAQSection title="Questions Before <span class='highlight'>Getting Started</span>" subheading="Clear answers to common questions about improving visibility, attracting qualified audiences and measuring marketing performance." faqs={FAQS} />
      </div>
      <StrategicReviewCTA tone="white"
        headingHtml="Make Every Marketing <span class='highlight'>Effort Count.</span>"
        subheading="Whether you need stronger visibility, more qualified enquiries or a clearer understanding of your marketing performance, let's identify the opportunities that matter most to your business."
        primaryButton={{ label: "Discuss Your Growth Strategy", href: "/contact" }}
        secondaryButton={{ label: "View Case Studies", href: "/case-studies" }}
        sublineHtml=""
      />
      <Footer />
    </main>
  );
}
