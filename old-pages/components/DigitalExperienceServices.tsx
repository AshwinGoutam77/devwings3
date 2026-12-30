import { ArrowUpRight, LifeBuoy, MonitorSmartphone, MousePointerClick, PenTool, ShoppingCart, SquarePen } from "lucide-react";
import InlineCTA from "./InlineCTA";
import { CareArt, CmsArt, DesignArt, LandingPageArt, StoreArt, WebsiteArt } from "./ServiceArt";
import ServiceCards, { type ServiceCard } from "./ServiceCards";

const SERVICES: ServiceCard[] = [
  { icon: MonitorSmartphone, title: "Website Design & Development", text: "Business websites designed around your brand, audience and goals, with clear navigation and responsive functionality.", points: ["Custom websites", "Website redesign", "Responsive development"], art: WebsiteArt, href: "/services/websites", cta: "See This Service" },
  { icon: ShoppingCart, title: "Ecommerce Website Development", text: "Online stores with intuitive shopping journeys, product discovery and essential business integrations.", points: ["Payment gateways", "Shipping integrations", "Inventory management"], art: StoreArt, href: "/services/ecommerce", cta: "See This Service" },
  { icon: MousePointerClick, title: "Landing Page Design & Development", text: "Focused landing pages that communicate your offer and guide visitors toward meaningful action.", points: ["Campaign pages", "Lead generation", "Conversion-focused design"], art: LandingPageArt },
  { icon: PenTool, title: "UI/UX Design", text: "User-focused interfaces that bring together information architecture, accessibility and visual consistency.", points: ["User research", "Prototyping", "Design systems"], art: DesignArt },
  { icon: SquarePen, title: "CMS Development & Migration", text: "Flexible content platforms that help teams publish, update and organize content as needs evolve.", points: ["CMS platforms", "Content migration", "Editorial workflows"], art: CmsArt, href: "/services/website-redesign", cta: "See This Service" },
  { icon: LifeBuoy, title: "Website Maintenance & Support", text: "Ongoing technical support to help keep your website reliable, secure and manageable.", points: ["Updates and backups", "Security checks", "Technical improvements"], art: CareArt, href: "/services/maintenance-support", cta: "See This Service" },
];

export default function DigitalExperienceServices() {
  return (
    <ServiceCards
      title="Digital Experiences Built Around Your Business and Your <span class='highlight'>Users.</span>"
      text="From business websites to ecommerce platforms, we combine design, development and customer experience to build digital platforms around your business objectives."
      items={SERVICES}
    >
      <InlineCTA className="mt-8" icon={ArrowUpRight} title="Have a digital experience project in mind?" text="Tell us what you want to build or improve." label="Discuss Your Project" />
    </ServiceCards>
  );
}
