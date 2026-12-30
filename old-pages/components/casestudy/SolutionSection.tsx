import React from "react";
import {
    Compass,
    Smile,
    Search,
    Zap,
    BarChart3,
} from "lucide-react";
import Container from "../Container";

// --- Types ---
export interface SolutionCard {
    icon: React.ReactNode;
    title: string;
    description: string;
    stepNumber?: string;
    graphic?: string;
}

export interface SolutionSectionProps {
    title?: string;
    introText?: string;
    solutions?: SolutionCard[];
}

// --- Default Props (Exact Content Provided) ---
const defaultSolutions: SolutionCard[] = [
    {
        stepNumber: "01",
        icon: <Compass className="w-18 h-8 text-[#367f23]" />,
        title: "Clearer Navigation",
        description:
            "The information architecture was reorganised around user intent, making important content easier to find.",
        graphic: "/images/clearer-navigation.webp",
    },
    {
        stepNumber: "02",
        icon: <Smile className="w-18 h-8 text-[#367f23]" />,
        title: "Better User Experience",
        description:
            "Customer journeys were simplified with clearer messaging and more consistent calls to action.",
        // graphic: "/images/better-user-experience.webp",
    },
    {
        stepNumber: "03",
        icon: <Search className="w-18 h-8 text-[#367f23]" />,
        title: "Stronger Technical SEO",
        description:
            "The website was rebuilt with a cleaner technical structure, improved metadata, schema, and crawlability.",
        graphic: "/images/stronger-technical-seo.webp",
    },
    {
        stepNumber: "04",
        icon: <Zap className="w-18 h-8 text-[#367f23]" />,
        title: "Faster Performance",
        description:
            "Core Web Vitals optimisation and Cloudflare CDN helped deliver a faster, smoother browsing experience.",
        // graphic: "/images/faster-performance.webp", // image file is missing from /public
    },
    {
        stepNumber: "05",
        icon: <BarChart3 className="w-18 h-8 text-[#367f23]" />,
        title: "Smarter Analytics",
        description:
            "Google Analytics 4 was implemented to provide meaningful insights and support future optimisation.",
        graphic: "/images/smarter-analytics.webp",
    },
];

// --- Main Component ---
export const SolutionSection: React.FC<SolutionSectionProps> = ({
    title = "The Solution",
    introText = "Rather than making cosmetic improvements, we focused on the parts of the platform that would create the biggest impact for both users and the business.",
    solutions = defaultSolutions,
}) => {
    return (
        <section className="section-gap bg-background-light">
            <Container>
                {/* Header Block */}
                <div className="flex xl:flex-row flex-col gap-x-10 items-center">
                    <div className="max-w-xl mb-12 space-y-4">
                        <h2 className="highlight">
                            {title}
                        </h2> 
                        <p className="text-base leading-relaxed pt-2">
                            {introText}
                        </p>
                    </div>
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {solutions.slice(0, 2).map((item, index) => (
                            <div
                                key={index}
                                className="group relative bg-white/80 backdrop-blur-md rounded-2xl p-card border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
                            >
                                {
                                    item.graphic &&
                                    <div className="absolute right-0 top-0">
                                        <img src={item.graphic} alt={item.title} className="mix-blend-darken" />
                                    </div>
                                }
                                <div className="flex flex-col min-h-70 justify-between">
                                    {/* Card Header: Icon + Step Badge */}
                                    <div className="flex items-center justify-between mb-5">
                                        <div className="w-16 h-16 rounded-xl bg-[#eef6e9] flex items-center justify-center group-hover:bg-purple-50 transition-colors duration-300">
                                            {item.icon}
                                        </div>

                                    </div>

                                    <div>
                                        {/* Title */}
                                        <h3 className="text-xl  font-semibold   mb-2 flex items-center gap-2">
                                            {item.title}
                                        </h3>

                                        {/* Description */}
                                        <p className=" leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-5">
                    {solutions.slice(2, 5).map((item, index) => (
                        <div
                            key={index}
                            className="group relative bg-white/80 backdrop-blur-md rounded-2xl p-card border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
                        >
                            {/* Gradient Top Accent Bar on Hover */}
                            {/* <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-[#367f23] to-[#6c63ff] opacity-0 group-hover:opacity-100 transition-opacity duration-300" /> */}

                            <div className="flex gap-2">
                                <div className="relative z-10">
                                    <div className="flex items-center justify-between mb-5">
                                        <div className="w-16 h-16 rounded-xl bg-[#eef6e9]  flex items-center justify-center group-hover:bg-purple-50 transition-colors duration-300">
                                            {item.icon}
                                        </div>

                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl  font-semibold   mb-2 flex items-center gap-2">
                                        {item.title}
                                    </h3>

                                    {/* Description */}
                                    <p className=" leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                                <div className="justify-self-end flex justify-end min-w-[200px] sm:relative absolute right-0 opacity-50 blur-[2px] sm:blur-none sm:opacity-100 xl:relative md:absolute md:bottom-0 md:right-0 md:opacity-60 xl:opacity-100 z-0 ">
                                    {item.graphic && (
                                    <div className="h-fit mt-auto">
                                        <img src={item.graphic} alt={item.title} className="mix-blend-darken" />
                                    </div>
                                    )}
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default SolutionSection;