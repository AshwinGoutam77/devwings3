import {
  AppWindow,
  BarChart3,
  Box,
  Cloud,
  CodeXml,
  Layers,
  Plug,
  Puzzle,
  Server,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import Container from "./Container";
import Heading from "./Heading";
import {
  type ScreenArtProps,
  ApiArt,
  CustomSoftwareArt,
  DashboardArt,
  IntegrationArt,
  MobileAppArt,
  SaasPlatformArt,
  WebApplicationArt,
} from "./ScreenArt";
import Link from "next/link";
import { CheckList } from "./sections";
import { ActionButton } from "./ui/Button";

const SERVICE_ICONS: [RegExp, LucideIcon][] = [
  [/custom software/i, CodeXml],
  [/web application/i, AppWindow],
  [/mobile/i, Smartphone],
  [/saas/i, Cloud],
  [/api/i, Plug],
  [/dashboard/i, BarChart3],
  [/integration/i, Workflow],
];

function ServiceIcon({ title }: { title: string }) {
  const Icon = SERVICE_ICONS.find(([re]) => re.test(title))?.[1] ?? Layers;
  return <Icon size={22} strokeWidth={1.8} aria-hidden="true" />;
}

/** Detail pages. Cards without one open the contact page. */
const DETAIL_PAGE: Record<string, string> = {
  "Custom Software Development": "/services/custom-software",
  "Mobile App Development": "/services/mobile-apps",
  "SaaS Platform Development": "/services/mvp-development",
};

type ServiceItem = {
  title: string;
  description: string;
  points: string[];
  image: (props: ScreenArtProps) => React.JSX.Element;
};

type ServiceCategory = {
  category: string;
  icon: LucideIcon;
  layout: "grid" | "horizontal";
  items: ServiceItem[];
};

const serviceCategories: ServiceCategory[] = [
  {
    category: "Product Development",
    icon: Box,
    layout: "grid",
    items: [
      {
        title: "Custom Software Development",
        description:
          "Software built around your business requirements, workflows and long-term growth.",
        points: ["Business applications", "Internal systems", "Legacy modernization"],
        image: CustomSoftwareArt,
      },
      {
        title: "Web Application Development",
        description:
          "Responsive, reliable web platforms built around users and business processes.",
        points: ["Customer portals", "Web applications", "MVPs"],
        image: WebApplicationArt,
      },
      {
        title: "Mobile App Development",
        description:
          "Mobile experiences designed for everyday use, with performance and usability in mind.",
        points: ["iOS and Android", "Mobile workflows", "App integrations"],
        image: MobileAppArt,
      },
      {
        title: "SaaS Platform Development",
        description:
          "Flexible multi-user platforms designed to evolve as your product and customers grow.",
        points: ["SaaS products", "User management", "Subscription workflows"],
        image: SaasPlatformArt,
      },
    ],
  },
  {
    category: "Platform & Systems Engineering",
    icon: Server,
    layout: "horizontal",
    items: [
      {
        title: "API Development",
        description:
          "Connect applications, services and data through reliable, well-defined interfaces.",
        points: ["REST APIs", "Third-party connectivity", "Data exchange"],
        image: ApiArt,
      },
      {
        title: "Dashboard Development",
        description:
          "Turn business data into clear interfaces for reporting and decision-making.",
        points: ["Analytics dashboards", "Reporting interfaces", "Operational visibility"],
        image: DashboardArt,
      },
      {
        title: "Integration Services",
        description: "Connect existing tools and platforms to simplify operations and reduce manual work.",
        points: ["System integrations", "CRM and ERP connectivity", "Automated data flows"],
        image: IntegrationArt,
      },
    ],
  },
];

export default function ServicesSection() {
  return (
    <section className="section-gap relative overflow-x-clip bg-white">
      {/* Subtle top-right accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl -z-10"
      />

      <Container>
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Heading
              upText="Our Services"
              heading="Engineering for the Products Your Business Depends On."
              centerHeading={false}
              preventGap
            />
          </div>
          <p className="max-w-md border-slate-200 text-[15px] leading-relaxed subheading lg:border-l lg:pl-6">
            From new digital products to connected business platforms, we build software around the way your business works, grows and evolves.
          </p>
        </div>

        {/* Category Groups */}
        <div className="space-y-8">
          {serviceCategories.map((group) => {
            const isHorizontalRow = group.layout === "horizontal";

            return (
              <div key={group.category}>
                {/* Category Header */}
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <group.icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                    {group.category}
                  </h3>
                  <span className="hidden h-px w-6 bg-slate-300 sm:inline-block" aria-hidden="true" />
                  <p className="text-sm text-slate-500"></p>
                </div>

                <div
                  className={`grid grid-cols-1 gap-5 items-stretch ${
                    isHorizontalRow
                      ? "lg:grid-cols-3"
                      : "sm:grid-cols-2 xl:grid-cols-4"
                  }`}
                >
                  {group.items.map((item, index) => (
                    <div
                      key={index}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.04)] transition-all duration-200 hover:shadow-[0_12px_30px_rgba(15,23,42,0.07)]"
                    >
                      <div className="flex flex-col items-start p-6 pb-3">
                        <div className="mb-4 flex min-h-12 items-center gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <ServiceIcon title={item.title} />
                          </div>
                          <h4 className="card-title mb-0!"><Link href={DETAIL_PAGE[item.title] ?? "/contact"} className="after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary">{item.title}</Link></h4>
                        </div>

                        <p className="card-description">{item.description}</p>
                        <CheckList items={item.points} className="mt-4" />
                      </div>

                      <div className="relative mt-auto flex items-end justify-center px-4 pb-4 pt-2">
                        <div className="relative flex w-full items-end justify-center overflow-hidden rounded-xl bg-gradient-to-t from-primary/[0.08] via-primary/[0.03] to-transparent pt-3">
                          <item.image
                            className="h-32 w-full transition-transform duration-300 group-hover:scale-105 sm:h-36"
                          />
                        </div>
                        <span
                          aria-hidden="true"
                          className="absolute bottom-6 right-6 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-xs transition-colors duration-200 group-hover:text-primary"
                        >
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Bottom Custom Project Banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-primary/15 bg-primary/[0.08] px-6 py-5 sm:px-7">
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/80 text-primary border border-primary/20">
                <Puzzle size={22} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <span aria-hidden="true" className="hidden sm:block h-9 w-px bg-primary/20" />
              <div>
                <h4 className="card-title">
                  Building something that doesn&apos;t fit a standard solution?
                </h4>
                <p className="card-description">
                  Tell us what you are trying to build or improve.
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <ActionButton slug="/contact">Discuss Your Project</ActionButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}