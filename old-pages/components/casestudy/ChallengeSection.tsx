import React from "react";
import {
  Quote,
  Network,
  Gauge,
  MousePointerClick,
  FileText,
  Layers,
  type LucideIcon,
} from "lucide-react";

// The original image icons were missing from /public, so these render as broken images.
// Lucide icons keep the cards consistent with the rest of the site.
const CHALLENGE_ICONS: LucideIcon[] = [Network, Gauge, MousePointerClick, FileText, Layers];
import Container from "../Container";

// --- Types ---
export interface ChallengeCard {
  icon: string;
  title: string;
  description: string;
}

export interface ClientFeedback {
  quote: string;
  author?: string;
  role?: string;
  badgeText?: string;
}

export interface ChallengeSectionProps {
  sectionTag?: string;
  title?: string;
  paragraphs?: string[];
  feedbackTitle?: string;
  feedback?: ClientFeedback;
  coreChallengesTitle?: string;
  challenges?: ChallengeCard[];
}

// --- Default Props (Exact Content from Image) ---
const defaultParagraphs = [
  "The existing platform wasn't keeping pace with the business. Visitors struggled to find information, page performance affected the overall experience, and the website lacked a clear path from discovery to enquiry.",
  "The project wasn't about giving the website a new look. It was about building a stronger foundation for growth.",
];

const defaultChallenges: ChallengeCard[] = [
  {
    icon: "/icons/architect.webp",
    title: "Information Architecture",
    description:
      "The navigation and content structure made it difficult for visitors to quickly find the information they needed.",
  },
  {
    icon: "/icons/performance.webp",
    title: "Performance",
    description:
      "Slow loading pages affected both user experience and search visibility.",
  },
  {
    icon: "/icons/conversion.webp",
    title: "Conversion Journey",
    description:
      "Calls to action were inconsistent, making it harder for visitors to move from interest to enquiry.",
  },
  {
    icon: "/icons/content.webp",
    title: "Content Structure",
    description:
      "Pages weren't organised around user intent, reducing clarity throughout the journey.",
  },
  {
    icon: "/images/integration-services.webp",
    title: "Scalability",
    description:
      "The existing build wasn't designed to support future improvements or ongoing growth.",
  },
];

// --- Main Component ---
export const ChallengeSection: React.FC<ChallengeSectionProps> = ({ 
   title = "The Challenge",
  paragraphs = defaultParagraphs,
  feedbackTitle = "Client Feedback",
  // Add the client's quote (and name) here; the card stays hidden until there is a real quote.
  feedback = {
    quote: "",
    badgeText : "Verified testimonial",
  } as ClientFeedback,
  coreChallengesTitle = "Core Challenges",
  challenges = defaultChallenges,
}) => {
  return (
    <section className="section-gap">
      <Container> 
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Top Left: Title & Intro */}
        <div className={`${feedback.quote ? "lg:col-span-7" : "lg:col-span-12"} space-y-6`}> 
          <h2 className="highlight">
            {title}
          </h2> 
          <div className="space-y-4 max-w-2xl">
            {paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </div>

        {/* Top Right: Client Feedback Card */}
        {feedback.quote && (
        <div className="lg:col-span-5">
          <div className="relative bg-white/60 backdrop-blur-md rounded-3xl p-8 border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.03)] flex flex-col justify-between min-h-[220px]"  style={{
              boxShadow: 'rgba(0, 0, 0, 0.1) 0px 4px 12px'
            }}>
            <Quote className="w-12 h-12 text-primary/70 rotate-180 mb-6 opacity-80" />

            <div>
              <p className="text-lg leading-relaxed text-slate-800 mb-4">
                &ldquo;{feedback.quote}&rdquo;
              </p>
              <h3 className="text-base font-semibold text-slate-900 mb-1">
                {feedbackTitle}
              </h3>
              <p className="text-xs font-medium tracking-wider text-primary uppercase">
                {feedback.badgeText}
              </p>
            </div>
          </div>
        </div>
        )}
      </div>

      {/* Core Challenges Section */}
      <div className="space-y-8">
        <div>
          <h3 className="text-2xl  text-slate-900 mb-2">
            {coreChallengesTitle}
          </h3> 
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {challenges.map((item, index) => (
            <div
            style={{
              boxShadow: 'rgba(0, 0, 0, 0.1) 0px 4px 12px'
            }}
              key={index}
              className="group bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-white/80 shadow-[0_4px_20px_rgb(0,0,0,0.03)] flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              {/* Soft Gradient Icon Bubble */}
              <div className="w-16 h-16 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                {(() => {
                  const Icon = CHALLENGE_ICONS[index % CHALLENGE_ICONS.length];
                  return <Icon className="w-7 h-7" strokeWidth={1.6} aria-hidden="true" />;
                })()}
              </div>

              <h4 className="text-lg  font-semibold text-slate-900 mb-2">
                {item.title}
              </h4> 
              <p className=" leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      </Container> 
    </section>
  );
};

export default ChallengeSection;