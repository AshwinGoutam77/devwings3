"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
    Code2,
    Network,
    ShoppingBag,
    Bot,
    Server,
    LucideProps,
    Layers,
} from "lucide-react";
import { ForwardRefExoticComponent, RefAttributes } from "react";
import Container from "./Container";
import Heading from "./Heading";
import { useIsMobile } from "@/hooks/useIsMobile";

type IconType = ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
>;

interface ServiceItem {
    id: string;
    icon: IconType;
    title: string;
    description: string;
    items: string[];
    grafic?: string;
    gradient: string;
    iconBg: string;
    iconColor: string;
}

const servicesData: ServiceItem[] = [
    {
        id: "web-product-engineering",
        icon: Code2,
        title: "Web & Product Engineering",
        description:
            "Modern web applications, websites and digital products built for scale.",
        items: [
            "React",
            "Next.js",
            "Astro",
            "Vue",
            "Laravel",
            "Node.js",
            "Python",
        ],
        gradient: "from-rose-500 to-pink-500",
        iconBg: "bg-rose-50/80 border-rose-100",
        iconColor: "text-rose-500",
        grafic: "/images/grafic1.webp"
    },
    {
        id: "cms-digital-platforms",
        icon: Layers,
        title: "CMS & Digital Platforms",
        description:
            "Flexible content platforms and modern website experiences.",
        items: [
            "WordPress",
            "Webflow",
            "Framer",
            "Strapi",
            "Sanity",
            "Headless CMS",
        ],
        gradient: "from-pink-500 to-purple-500",
        iconBg: "bg-pink-50/80 border-pink-100",
        iconColor: "text-pink-500",
        grafic: "/images/grafic2.webp"
    },
    {
        id: "ecommerce-platforms",
        icon: ShoppingBag,
        title: "Ecommerce & Commerce Platforms",
        description:
            "Online stores and connected commerce experiences.",
        items: [
            "Shopify",
            "Shopify Plus",
            "WooCommerce",
            "Headless Commerce",
            "Custom Commerce",
        ],
        gradient: "from-purple-500 to-indigo-500",
        iconBg: "bg-purple-50/80 border-purple-100",
        iconColor: "text-purple-500",
        grafic: "/images/grafic3.webp"
    },
    {
        id: "ai-intelligent-automation",
        icon: Bot,
        title: "AI & Intelligent Automation",
        description:
            "AI-powered applications, agents and intelligent workflows.",
        items: [
            "OpenAI",
            "Claude",
            "LLMs",
            "AI Agents",
            "Workflow Automation",
        ],
        gradient: "from-indigo-500 to-blue-500",
        iconBg: "bg-indigo-50/80 border-indigo-100",
        iconColor: "text-indigo-500",
        grafic: "/images/grafic4.webp"
    },
    {
        id: "business-systems-integrations",
        icon: Network,
        title: "Business Systems & Integrations",
        description:
            "Connected business operations and third-party platforms.",
        items: [
            "CRM",
            "ERP",
            "Payment Gateways",
            "APIs",
            "Middleware",
            "Integrations",
        ],
        gradient: "from-blue-500 to-cyan-500",
        iconBg: "bg-blue-50/80 border-blue-100",
        iconColor: "text-blue-500",
        grafic: "/images/grafic5.webp"
    },
    {
        id: "cloud-infrastructure-media",
        icon: Server,
        title: "Cloud, Infrastructure & Media",
        description:
            "Reliable, secure and scalable infrastructure with modern media delivery.",
        items: [
            "AWS",
            "Cloudflare",
            "Docker",
            "CI/CD",
            "Monitoring",
            "Mux",
            "Bunny Stream",
        ],
        gradient: "from-cyan-500 to-teal-500",
        iconBg: "bg-cyan-50/80 border-cyan-100",
        iconColor: "text-cyan-500",
        grafic: "/images/grafic1.webp"
    },
];

export default function ServicesGrid() {
    // Track expanded state for each service item by ID
    const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

    const toggleExpand = (id: string) => {
        setExpandedIds((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };
    const isMobile = useIsMobile()
    return (
        <section className="section-gap bg-white">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-4">
                        <div className="lg:sticky lg:top-20">
                            <Heading heading="Modern Technologies, Chosen <span class='highlight'> for Impact</span>"
                                subheading="A flexible and modern technology ecosystem that helps us build, scale and grow
reliable digital products, platforms and experiences."
                                centerHeading={false}
                            />
                            <div className="lg:mt-10 flex justify-center">
                                <img src="/images/technology-ecosystems.webp" alt="Technology Ecosystems" title="Technology Ecosystems" />
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Stacked Rows */}
                    <div className="lg:col-span-8 space-y-4">
                        {servicesData.map((service, index) => {
                            const Icon = service.icon;
                            const isExpanded = !!expandedIds[service.id];

                            // Decide how many items to show initially on mobile/default vs expanded
                            // Or use CSS truncation, but slicing array works cleanly for +X indicators
                            const visibleLimit = isMobile ? 2 : 20; // Adjust how many items fit in one row
                            const displayedItems = isExpanded
                                ? service.items
                                : service.items.slice(0, visibleLimit);
                            const hiddenCount = service.items.length - visibleLimit;

                            return (
                                <motion.div
                                    key={service.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.08 }}
                                    className="relative group bg-white rounded-lg shadow-sm border border-slate-100 overflow-hidden flex flex-col items-stretch min-h-[120px]"
                                >
                                    {/* Left Accent Gradient Bar */}
                                    <div className="absolute bottom-0 right-0 h-full flex items-end align-bottom pointer-events-none">
                                        <img src={service.grafic} alt="Grafic" className="max-w-50 mix-blend-darken opacity-85 blur-[1px]" />
                                    </div>
                                    <div
                                        className={`w-full md:w-0.5 bg-linear-to-b ${service.gradient} shrink-0`}
                                    />

                                    {/* Main Content Card Container */}
                                    <div className="flex-1 p-5 md:p-6 flex flex-col items-start gap-2">
                                        {/* Title & Description Column */}
                                        <div className="flex items-start flex-row gap-4 w-full">
                                            <div className="flex items-center gap-4">
                                                <div
                                                    className={`w-12 h-12 border-0 rounded-xl bg-primary/5 border flex items-center justify-center shrink-0 mt-0.5`}
                                                >
                                                    <Icon
                                                        className={`w-6 h-6  text-primary`}
                                                        strokeWidth={1.75}
                                                    />
                                                </div>

                                            </div>
                                            <div className="flex-1 w-full">
                                                <div className="flex items-center justify-between">
                                                    <h3 className="card-title">
                                                        {service.title}
                                                    </h3>

                                                </div>
                                                <p className="text-sm">
                                                    {service.description}
                                                </p>

                                                {/* Tags List */}
                                            </div>
                                        </div>
                                        <div className="w-full flex flex-wrap gap-2 justify-start items-center shrink-0">
                                            {displayedItems.map((item, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-primary/5 border border-slate-100 text-sm font-normal transition-colors shadow backdrop-blur-xs"
                                                >
                                                    {item}
                                                </span>
                                            ))}

                                            {/* +X More Button Pill */}
                                            {!isExpanded && hiddenCount > 0 && (
                                                <button
                                                    onClick={() => toggleExpand(service.id)}
                                                    className="px-3 py-1.5 rounded-lg bg-primary/20 hover:bg-primary/50 text-xs font-bold text-primary transition-colors shadow-sm md:hidden cursor-pointer"
                                                >
                                                    +{hiddenCount}
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </Container>
        </section>
    );
}