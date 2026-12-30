import {
  Building2, ChartNoAxesCombined, Clapperboard, GraduationCap, HeartPulse, Landmark, Network, ShoppingCart, Truck, type LucideIcon,
} from "lucide-react";
import { CARD, CARD_HOVER, IconBox, TextLink } from "./sections";

interface Industry { icon: LucideIcon; title: string; text: string; points: string[]; cta: string; href: string }

const PRODUCT = { cta: "Explore Product Engineering", href: "/product-engineering" };
const DIGITAL = { cta: "Explore Digital Experience", href: "/digital-experience" };
const AI = { cta: "Explore AI & Automation", href: "/ai-automation" };

const INDUSTRIES: Industry[] = [
  { icon: HeartPulse, title: "Healthcare", text: "Digital healthcare experiences that simplify patient interactions, connect information and improve operational workflows.", points: ["Patient portals", "Appointment systems", "Healthcare workflow automation"], ...PRODUCT },
  { icon: GraduationCap, title: "Education", text: "Accessible digital learning experiences that support students, educators and institutional operations.", points: ["Learning management systems", "Student portals", "Digital learning platforms"], ...DIGITAL },
  { icon: Truck, title: "Logistics & Supply Chain", text: "Connected systems for clearer operational visibility, coordinated workflows and efficient deliveries.", points: ["Shipment tracking", "Operational dashboards", "Workflow integrations"], ...AI },
  { icon: Building2, title: "Real Estate", text: "Property platforms designed to make listings, enquiries and customer interactions easier to manage.", points: ["Property listing platforms", "Enquiry management", "CRM integrations"], ...DIGITAL },
  { icon: Clapperboard, title: "Media & Entertainment", text: "Digital experiences that enable content discovery, publishing and audience engagement.", points: ["Content platforms", "Digital publishing", "Audience experiences"], ...DIGITAL },
  { icon: ShoppingCart, title: "Ecommerce & D2C", text: "Commerce experiences designed to connect customers, products and business operations.", points: ["Online stores", "Commerce integrations", "Conversion optimisation"], cta: "Explore SEO & Growth", href: "/seo-performance-growth" },
  { icon: Landmark, title: "Fintech", text: "Financial applications designed around reliable integrations, clear user experiences and secure data handling.", points: ["Payment integrations", "Financial dashboards", "Transaction workflows"], ...PRODUCT },
  { icon: ChartNoAxesCombined, title: "SaaS Platforms", text: "Digital products designed to support growing user bases, evolving features and connected services.", points: ["Subscription systems", "Multi-tenant platforms", "API integrations"], ...PRODUCT },
  { icon: Network, title: "Enterprise Software", text: "Connected applications that simplify complex processes and support evolving business needs.", points: ["Business applications", "Legacy modernisation", "Process automation"], ...AI },
];

export default function IndustryGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:gap-5 xl:grid-cols-3">
      {INDUSTRIES.map((item) => (
        <li key={item.title} className={`flex h-full flex-col p-6 lg:p-7 ${CARD} ${CARD_HOVER}`}>
          <div className="mb-4 flex items-center gap-4">
            <IconBox icon={item.icon} />
            <h3 className="card-title mb-0!">{item.title}</h3>
          </div>
          <p className="card-description">{item.text}</p>
          <div className="mb-5 mt-auto pt-5">
            <div className="border-y border-gray-200 py-5">
              <h4 className="mb-3 text-sm! font-bold text-ink">Solution capabilities</h4>
              <ul className="space-y-2 text-[15px] text-body">
                {item.points.map((p) => (
                  <li key={p} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <TextLink href={item.href}>{item.cta}</TextLink>
        </li>
      ))}
    </ul>
  );
}
