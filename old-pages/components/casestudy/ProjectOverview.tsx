import React from "react";
import {
  Target,
  Lightbulb,
  User,
  TrendingUp,
  Search,
  Layers,
  FileText,
  ExternalLink,
} from "lucide-react";
import Container from "../Container";
import Link from "next/link";

// --- Types ---
export interface GoalItem {
  icon: React.ReactNode;
  text: string;
}

export interface SnapshotItem {
  label: string;
  value: React.ReactNode;
}

export interface ProjectOverviewProps {
  sectionTag?: string;
  title?: string;
  paragraphs?: string[];
  goalsTitle?: string;
  goals?: GoalItem[];
  snapshotTitle?: string;
  snapshotDetails?: SnapshotItem[];
}

// --- Default Data Matching Image Exact Content ---
const defaultParagraphs = [
  "Big Bang needed a digital platform that matched the quality of its work and supported the next stage of business growth. The existing website made it difficult for visitors to understand the company's services, navigate the content, and take the next step. Performance improvements and a stronger technical foundation were also needed to support future expansion.",
  "Our goal was simple. Create a platform that was easier to use, faster to navigate, and built to grow with the business.",
];

const defaultGoals: GoalItem[] = [
  { icon: <Lightbulb size={28} className="text-indigo-500" />, text: "Present services with greater clarity" },
  { icon: <User size={28} className="text-indigo-500" />, text: "Improve the customer journey" },
  { icon: <TrendingUp size={28} className="text-indigo-500" />, text: "Increase qualified enquiries" },
  { icon: <Search size={28} className="text-indigo-500" />, text: "Strengthen technical SEO" },
  { icon: <Layers size={28} className="text-indigo-500" />, text: "Build a scalable platform for future growth" },
];

const defaultSnapshot: SnapshotItem[] = [
  { label: "Client", value: "Big Bang" },
  {
    label: "Country",
    value: (
      <span className="flex items-center sm:justify-between justify-end gap-2">
      <span>  Canada</span> <span className="text-sm">
          {/* <img src="/icon/canada-flag.webp" className="w-6 h-6" alt="Canada Flag" /> */}
          <img src="/icon/canada-flag2.webp" className="w-6 h-6" alt="Canada Flag" />
        </span>
      </span>
    ),
  },
  { label: "Industry", value: "Media, Events & Digital Experiences" },
  {
    label: "Website",
    value: (
      <Link
        href="https://bigbang360.com"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:underline flex items-center sm:justify-start justify-end gap-1.5 font-medium"
      >
        bigbang360.com <ExternalLink className="w-4 h-4" />
      </Link>
    ),
  },
  {
    label: "Services",
    value: "Product Engineering, UX/UI Design, Technical SEO, Conversion Strategy",
  },
  {
    label: "Technology",
    value: "WordPress, Google Analytics 4, Cloudflare CDN",
  },
];

// --- Main Component ---
export const ProjectOverview: React.FC<ProjectOverviewProps> = ({
  sectionTag = "SECTION 02 · PROJECT OVERVIEW",
  title = "Project Overview",
  paragraphs = defaultParagraphs,
  goalsTitle = "Business Goals",
  goals = defaultGoals,
  snapshotTitle = "Project Snapshot",
  snapshotDetails = defaultSnapshot,
}) => {
  return (
    <section className="section-gap bg-background-light">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left Column: Text Overview */}
          <div className="lg:col-span-4 space-y-6 pr-0">
            {/* Heading */}
            <div className="space-y-3">
              <h2 className="highlight">
                {title}
              </h2>
           
            </div>

            {/* Body Paragraphs */}
            <div className="space-y-4">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          {/* Middle Column: Business Goals */}
          <div className="lg:col-span-4 bg-white/70 backdrop-blur-md rounded-3xl p-6 border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-2xl  flex items-center justify-center ">
                <img src="/icons/scale-ups-enterprise1.webp" alt="" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{goalsTitle}</h3>
            </div>

            <div className="space-y-3">
              {goals.map((goal, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-100 font-semibold text-slate-700 shadow transition-all hover:bg-white hover:shadow-md"
                >
                  <div className="p-2 rounded-xl bg-white shadow-sm flex-shrink-0">
                    {goal.icon}
                  </div>
                  <span>{goal.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Project Snapshot */}
          <div className="lg:col-span-4 bg-white/70 backdrop-blur-md rounded-3xl p-6 border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{snapshotTitle}</h3>
            </div>

            <div className="divide-y divide-slate-100 text-sm">
              {snapshotDetails.map((item, index) => (
                <div key={index} className="py-6 first:pt-0 last:pb-0 grid grid-cols-3 items-center sm:justify-start justify-end">
                  <span className="text-slate-400 font-medium">{item.label}</span>
                  <span className="col-span-2 text-slate-900 font-semibold text-right sm:text-left">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default ProjectOverview;