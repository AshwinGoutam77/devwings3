import { Bot, ShoppingCart, TrendingUp, Workflow } from "lucide-react";
import { IntegrationArt } from "../components/ScreenArt";
import { AgentWorkflowArt, SearchResultArt, StoreArt } from "../components/ServiceArt";
import SolutionLayout from "../components/SolutionLayout";

export default function SolutionCards() {
  return (
    <SolutionLayout
      title={"Connected Digital Solutions for <span class='highlight'>Real Business Needs.</span>"}
      subtitle="We bring engineering, digital experiences, marketing and AI together to address the challenges businesses face as they grow."
      cards={[
        { icon: ShoppingCart, title: "Digital Platforms & Commerce", text: "Build websites, ecommerce platforms and digital experiences that support customer engagement, conversions and business growth.", href: "/digital-experience", cta: "Explore Digital Experience", art: StoreArt },
        { icon: TrendingUp, title: "Brand Visibility & Digital Growth", text: "Strengthen your brand presence and attract relevant audiences through search optimization, AI search, content, social media and performance marketing.", href: "/seo-performance-growth", cta: "Explore SEO & Performance Growth", art: SearchResultArt },
        { icon: Bot, title: "Business Automation & AI", text: "Reduce manual effort and improve operational efficiency through AI agents, intelligent assistants and automated business workflows.", href: "/ai-automation", cta: "Explore AI & Workflow Automation", art: AgentWorkflowArt },
        { icon: Workflow, title: "Business Applications & Integrations", text: "Develop custom applications, modernize existing platforms and connect the systems your business depends on.", href: "/product-engineering", cta: "Explore Product Engineering", art: IntegrationArt },
      ]}
    />
  );
}
