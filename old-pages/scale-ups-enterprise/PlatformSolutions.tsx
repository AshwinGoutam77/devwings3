"use client";

import { AppWindow, Server, Users, Workflow } from "lucide-react";
import SystemCapabilitiesGrid from "../components/SystemCapabilitiesGrid";

export default function PlatformSolutions() {
  return (
    <SystemCapabilitiesGrid
      title={"How Devwings Helps Scale and <span class='highlight'>Modernize Platforms.</span>"}
      subtitle="We bring architecture, engineering and practical technical leadership together to modernize existing systems, improve reliability and prepare platforms for changing business requirements."
      cards={[
        {
          icon: AppWindow,
          title: "Application & Architecture Modernization",
          description: "Modernize existing applications and strengthen their foundations through targeted, phased improvements.",
          points: ["Legacy application and codebase assessment", "Architecture restructuring and technical debt reduction", "Modular application and backend development", "Database modernization and incremental migration"],
          outcome: "A prioritized modernization roadmap and more maintainable application architecture.",
          cta: "Explore Product Engineering",
          href: "/product-engineering",
        },
        {
          icon: Server,
          title: "Platform Engineering & Scalability",
          description: "Strengthen the infrastructure and engineering foundations behind growing digital platforms.",
          points: ["Application performance and scalability optimization", "Cloud infrastructure and deployment improvements", "DevOps and CI/CD workflows", "Monitoring, testing and system reliability"],
          outcome: "A stronger technical foundation that supports increasing usage and future development.",
          cta: "Explore Our Technology Stack",
          href: "/technology",
        },
        {
          icon: Workflow,
          title: "Systems Integration, Data & AI",
          description: "Connect applications, data and intelligent capabilities across your existing technology environment.",
          points: ["API development and system integrations", "CRM, ERP and third-party platform connectivity", "Data architecture and workflow automation", "AI integration and intelligent business workflows"],
          outcome: "Better-connected systems, more accessible data and reduced operational complexity.",
          cta: "Explore AI & Workflow Automation",
          href: "/ai-automation",
        },
        {
          icon: Users,
          title: "Engineering Enablement & Technical Leadership",
          description: "Strengthen internal engineering capabilities through experienced technical guidance and practical development support.",
          points: ["Codebase and architecture reviews", "Engineering collaboration and team extension", "Quality assurance and development workflow improvements", "Technical guidance, documentation and knowledge transfer"],
          outcome: "Clearer technical direction and stronger engineering delivery capabilities.",
          cta: "Explore Our Process",
          href: "/process",
        },
      ]}
    />
  );
}
