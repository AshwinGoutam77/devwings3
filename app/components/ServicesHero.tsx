"use client"
import React from "react";
import { motion } from "framer-motion";
import {
    Layers,
    Cpu,
    Code2,
    RefreshCw,
} from "lucide-react";
import Container from "./Container";
import Header from "./Header";
import { ActionButton } from "./ui/Button";
import Eyebrow from "./Eyebrow";
import HeroBackground from "./HeroBackground";
import Breadcrumbs from "./Breadcrumbs";

// Types for props
export interface StatItem {
    value: string;
    label: string;
}

export interface FeatureItem {
    icon: React.ElementType | string;
    label: string;
}

export interface ServicesHeroProps {
    eyebrow?: string;
    titleMain?: string;
    titleHighlight?: string;
    description?: string;
    primaryCtaText?: string;
    primaryCtaHref?: string;
    secondaryCtaText?: string;
    secondaryCtaHref?: string;
    laptopImage?: string;
    visual?: React.ReactNode;
    phoneImage?: string;
    features?: FeatureItem[];
    stats?: StatItem[];
    bgColorClass?: string;
    trail?: [name: string, href: string][];
}

// Map string names to actual Lucide components
const iconMap: Record<string, React.ElementType> = {
    Layers,
    Cpu,
    Code2,
    RefreshCw,
    // Add more mappings as needed
};

export default function ServicesHero({
    eyebrow = "Product Engineering",
    titleMain = "Build Software That Moves Your",
    titleHighlight = "Business Forward.",
    description = "We design, build and improve digital products, from new applications to complex platforms that need to evolve.",
    primaryCtaText = "Book a Strategy Call",
    primaryCtaHref = "/contact",
    secondaryCtaText = "Explore Our Work",
    secondaryCtaHref = "/work",
    laptopImage = "/images/desktop-5.webp",
    visual,
    phoneImage = "/images/desktop-1.webp",
    features = [
        // { icon: "Layers", label: "Product Strategy" },
        // { icon: "Cpu", label: "Architecture" },
        // { icon: "Code2", label: "Engineering" },
        // { icon: "RefreshCw", label: "Modernization" },
    ],
    stats = [
        // { value: "200+", label: "Digital Solutions" },
        // { value: "80+", label: "Client Partnerships" },
        // { value: "10+", label: "Countries" },
        // { value: "18+", label: "Years Engineering Experience" },
    ],
    bgColorClass = 'bg-surface',
    trail,
}: ServicesHeroProps) {
    return (
        <section className={`relative isolate ${bgColorClass} `}>
            <HeroBackground variant="center" />
            <Header whiteBgHeader />
            <Breadcrumbs trail={trail} />
            <div className="section-gap">
                <Container>
                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                        {/* Left Column: Text & CTAs */}
                        <motion.div
                            className="lg:col-span-7 flex flex-col items-start"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        >
                            {/* Eyebrow */}
                            {eyebrow && (
                                <Eyebrow text={eyebrow} />
                            )}

                            {/* Heading */}
                            <h1 className="hero-title text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.15] cursor-heading">
                                {titleMain}{" "}
                                <span className="highlight block sm:inline">{titleHighlight}</span>
                            </h1>

                            {/* Description */}
                            {description && (
                                <p className="intro">
                                    {description}
                                </p>
                            )}

                            {/* CTA Buttons */}
                            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:w-auto">
                                {primaryCtaText && (
                                    <ActionButton slug={primaryCtaHref || "/contact"}>
                                        {primaryCtaText}
                                    </ActionButton>
                                )}

                                {secondaryCtaText && (
                                    <ActionButton
                                        slug={secondaryCtaHref || "/work"}
                                        variant="secondary"
                                    >
                                        {secondaryCtaText}
                                    </ActionButton>
                                )}
                            </div>

                            {/* Feature Icons Strip */}
                            {features && features.length > 0 && (
                                <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full pt-8 border-t border-gray-100">
                                    {features.map((feat, idx) => {
                                        // Resolve icon if it's a string name
                                        const IconComponent = typeof feat.icon === "string"
                                            ? iconMap[feat.icon]
                                            : feat.icon;

                                        return (
                                            <div key={idx} className="flex flex-col items-start gap-2">
                                                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                                    {typeof feat.icon === "string" && !IconComponent ? (
                                                        <img src={feat.icon} alt={feat.label} className="h-5 w-5 object-contain" />
                                                    ) : IconComponent ? (
                                                        <IconComponent className="h-5 w-5" />
                                                    ) : null}
                                                </div>
                                                <span className="text-xs font-semibold text-gray-800">
                                                    {feat.label}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </motion.div>

                        {/* Right Column: Mockups (Laptop + Phone) */}
                        <motion.div
                            className="lg:col-span-5 relative flex justify-center items-center h-full"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="relative w-full h-full">
                                {visual ? (
                                    <div className="mx-auto w-full max-w-[620px]">{visual}</div>
                                ) : (
                                    <img
                                        src={laptopImage}
                                        alt={eyebrow}
                                        className="w-full h-auto aspect-[16/10] lg:aspect-[680/560] object-cover shadow-2xl shadow-primary/10 rounded-3xl max-h-[550px]"
                                    />
                                )}
                                {/* Phone Mockup Overlay */}
                                {/* <img
                                    src={phoneImage}
                                    alt="Mobile App Mockup"
                                    className="absolute -bottom-6 -right-4 sm:-right-8 w-36 sm:w-48 h-auto drop-shadow-2xl rounded-3xl border-4 border-white"
                                /> */}
                            </div>
                        </motion.div>

                    </div>

                    {/* Bottom Stats Strip */}
                    {stats && stats.length > 0 && (
                        <motion.div
                            className="mt-20 pt-10 border-t border-gray-100 grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x-0 lg:divide-x divide-gray-100"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            {stats.map((stat, idx) => (
                                <div key={idx} className="flex flex-col items-center text-center px-2">
                                    <span className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
                                        {stat.value}
                                    </span>
                                    <span className="mt-1 text-xs sm:text-sm font-medium text-gray-600">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </motion.div>
                    )}

                </Container>
            </div>
        </section>
    );
}