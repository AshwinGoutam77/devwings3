import type { Metadata } from "next";
import { BarChart3, CalendarDays, Clapperboard, MessageCircle, MonitorSmartphone, PenTool, TrendingUp, UserRoundCheck } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "../components/ServiceDetailPage";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "SMO Services",
  kind: "seo",
  title: "Social Media That Builds Trust and",
  highlight: "Starts Conversations.",
  description:
    "We optimize your social profiles, plan useful content and help you talk with your audience, so your channels support your brand, your website and your sales.",
  cta: "Discuss Your Social Media",
  servicesTitle: "Social Media Optimization, <span class='highlight'>Done Properly.</span>",
  servicesText: "Good social media is steady work. We give your channels a clear plan, consistent design and content people want to read.",
  services: [
    { icon: UserRoundCheck, title: "Profile Optimization", text: "Clear, complete profiles that explain what you do and where to go next.", points: ["Bio and links", "Cover and highlights", "Consistent business details"] },
    { icon: CalendarDays, title: "Strategy & Content Calendar", text: "A practical plan for what to post, where and why.", points: ["Channel choice", "Content themes", "Monthly calendar"] },
    { icon: PenTool, title: "Post & Graphic Design", text: "Branded posts, carousels and stories that look like one company.", points: ["Post design", "Carousels", "Reusable templates"] },
    { icon: Clapperboard, title: "Reels & Short Videos", text: "Short videos planned around one clear message.", points: ["Scripts", "Editing", "Captions"] },
    { icon: MessageCircle, title: "Community Engagement", text: "Replies and conversations handled in your tone of voice.", points: ["Comment replies", "Message routing", "Response guidelines"] },
    { icon: BarChart3, title: "Reporting & Improvement", text: "A simple monthly view of what worked and what to change.", points: ["Reach and engagement", "Website visits", "Next steps"] },
  ],
  fitTitle: "What to Expect From <span class='highlight'>Social Media</span>",
  fitText: "Social media builds trust over time. It is not a quick switch for sales, and we will not tell you it is.",
  goodFit: [
    "Customers check your profiles before they contact you",
    "You have knowledge, work or products worth showing",
    "You can share photos, news or answers each month",
    "You want social, search and website to work together",
  ],
  otherFit: [
    "You need enquiries this week: paid campaigns may fit better",
    "Your website is not ready for visitors yet",
    "You want bought followers or fake engagement",
    "Nobody can approve content on your side",
  ],
  stepsTitle: "A Steady Rhythm, <span class='highlight'>Every Month.</span>",
  stepsText: "A repeatable monthly process keeps your channels active without adding work for your team.",
  steps: [
    { title: "Review", description: "We check your profiles, audience, competitors and past posts." },
    { title: "Plan", description: "We choose channels and themes and prepare a content calendar for approval." },
    { title: "Create & Publish", description: "We design, write and schedule approved posts and videos." },
    { title: "Engage & Improve", description: "We follow up on comments, report results and adjust the next month." },
  ],
  relatedTitle: "Works Well <span class='highlight'>Together With</span>",
  related: [
    { icon: TrendingUp, title: "SEO & Performance Growth", text: "Search, content and paid campaigns that work together.", href: "/seo-performance-growth", cta: "Explore the Service" },
    { icon: Clapperboard, title: "Video Generation", text: "AI-assisted videos for products, ads and social media.", href: "/video-generation", cta: "Explore Video Generation" },
    { icon: MonitorSmartphone, title: "Websites & Digital Experience", text: "Design, development and support for business websites.", href: "/digital-experience", cta: "Explore the Service" },
  ],
  faqs: [
    { question: "What is social media optimization (SMO)?", answer: "SMO means improving your profiles, content and activity on social platforms so more of the right people find you, trust you and visit your website." },
    { question: "Which platforms do you work with?", answer: "That depends on where your customers are. For many businesses this means LinkedIn, Instagram, Facebook, YouTube or X. We recommend a few that fit, not all of them." },
    { question: "What is the difference between SMO and paid social ads?", answer: "SMO improves your own profiles and regular content. Paid ads buy extra reach for a campaign. They work well together, and we can help with both." },
    { question: "Do we approve posts before they go live?", answer: "Yes. You receive a content calendar and approve posts before publishing. We agree how quickly feedback is needed." },
    { question: "How soon will we see results?", answer: "Better profiles are visible straight away. Reach, trust and enquiries grow over months and depend on your market and activity. We do not promise follower numbers." },
    { question: "Do you buy followers or likes?", answer: "No. Fake followers harm your reputation and make your numbers useless. We work only with real content and real people." },
  ],
  closingTitle: "Make Your Social Channels <span class='highlight'>Work Harder.</span>",
  closingText: "Share your profiles and your goals. We will tell you what to improve first.",
};

export const metadata: Metadata = pageMeta("/smo-services", "SMO Services | Devwings", PAGE.description);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
