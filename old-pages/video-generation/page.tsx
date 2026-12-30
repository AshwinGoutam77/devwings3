import type { Metadata } from "next";
import { Bot, Clapperboard, Languages, Megaphone, Package, Scissors, Share2, Smartphone, TrendingUp } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "../components/ServiceDetailPage";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "Video Generation",
  kind: "ai",
  title: "Turn Ideas Into Video,",
  highlight: "Without a Film Crew.",
  description:
    "We combine AI video tools with human scripting, editing and review to create product, explainer and social videos that match your brand.",
  cta: "Discuss Your Video Project",
  servicesTitle: "Video Services for <span class='highlight'>Every Channel.</span>",
  servicesText: "AI makes production faster. People still decide the message, check the facts and finish the edit.",
  services: [
    { icon: Clapperboard, title: "Explainer Videos", text: "Short videos that make a product or service easy to understand.", points: ["Script and storyboard", "Voice-over", "Captions"] },
    { icon: Package, title: "Product Videos", text: "Show how your product looks and works, from product shots to screen recordings.", points: ["Feature videos", "App demos", "Launch clips"] },
    { icon: Smartphone, title: "Reels & Short Videos", text: "Vertical videos planned for social media.", points: ["Reels and Shorts", "Hooks and captions", "Series planning"] },
    { icon: Megaphone, title: "Ad Creatives", text: "Several versions of one idea, so you can test what works.", points: ["Ad variations", "Different sizes", "Clear calls to action"] },
    { icon: Languages, title: "Language Versions", text: "The same video prepared for different markets.", points: ["Subtitles", "Translated voice-over", "Local text"] },
    { icon: Scissors, title: "Editing & Repurposing", text: "Turn webinars, interviews and long videos into useful short clips.", points: ["Clean edits", "Short clips", "Brand graphics"] },
  ],
  fitTitle: "When AI Video <span class='highlight'>Works Best</span>",
  fitText: "AI video is useful for many jobs, but not for all of them. We are open about what it can and cannot do.",
  goodFit: [
    "You need videos often and in several sizes",
    "You want to test ideas before a bigger production",
    "Your product can be shown on screen",
    "You already have footage to reuse",
  ],
  otherFit: [
    "Real people, places or events must be shown as they are",
    "Customers must speak in their own voice",
    "The video needs exact technical detail that AI may get wrong",
    "You need a premium brand film with actors",
  ],
  stepsTitle: "From Message to <span class='highlight'>Finished Video.</span>",
  stepsText: "You approve the script and storyboard first, so there are no surprises in the final video.",
  steps: [
    { title: "Brief", description: "We agree the audience, the message, the length and where the video will be used." },
    { title: "Script & Storyboard", description: "You approve the words and the scene plan before production starts." },
    { title: "Create & Edit", description: "We generate or edit scenes, then add voice, music, captions and brand elements." },
    { title: "Review & Deliver", description: "We check facts and quality, apply your feedback and export every size you need." },
  ],
  relatedTitle: "Works Well <span class='highlight'>Together With</span>",
  related: [
    { icon: Share2, title: "SMO Services", text: "Profiles, content and engagement for your social channels.", href: "/smo-services", cta: "Explore SMO Services" },
    { icon: TrendingUp, title: "SEO & Performance Growth", text: "Search, content and paid campaigns that work together.", href: "/seo-performance-growth", cta: "Explore the Service" },
    { icon: Bot, title: "AI & Workflow Automation", text: "AI assistants and workflows that remove repeated work.", href: "/ai-automation", cta: "Explore the Service" },
  ],
  faqs: [
    { question: "Are the videos made only by AI?", answer: "No. We use AI tools for some scenes, voices or edits. People write the script, choose the scenes, edit the video and check the result." },
    { question: "Can you use our brand colours, logo and fonts?", answer: "Yes. Share your brand files and we will use them in titles, graphics and captions." },
    { question: "Can you use footage we already have?", answer: "Yes. Existing footage, screenshots and recordings often make the video stronger and more real." },
    { question: "Who owns the finished video?", answer: "Ownership and usage rights are written in the project agreement. We also tell you about licence rules of the tools, music and stock material used." },
    { question: "Will you use real people's faces or voices?", answer: "Only with their clear permission. We do not create fake customer reviews or copy a real person without consent." },
    { question: "How long does a video take and what does it cost?", answer: "It depends on the length, style, number of versions and feedback rounds. Tell us what you need and we will prepare an estimate." },
  ],
  closingTitle: "Have a Message <span class='highlight'>Worth Showing?</span>",
  closingText: "Tell us what you want people to understand or do. We will suggest the right kind of video for it.",
};

export const metadata: Metadata = pageMeta("/video-generation", "Video Generation | Devwings", PAGE.description);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
