"use client";

import { ClipboardList, Cpu, Handshake, RefreshCw, Users } from "lucide-react";
import WhiteLabelSection from "../components/solutions/WhiteLabelSection";

export default function Partnership() {
  return (
    <WhiteLabelSection
      title="Your Clients. Your Brand. <span class='highlight'>Our Engineering.</span>"
      subtitle="Your agency owns the client relationship. We provide the technical expertise, engineering execution and delivery support needed to bring your projects to life."
      features={[
        { icon: Handshake, title: "Confidential White-Label Delivery", description: "We work behind your brand. Confidentiality and communication boundaries are agreed before the engagement begins." },
        { icon: ClipboardList, title: "Project-Based Delivery", description: "Bring us in for a defined client project, feature or specialist technical requirement." },
        { icon: RefreshCw, title: "Ongoing Development Support", description: "Access flexible technical capacity for recurring projects, maintenance and evolving requirements." },
        { icon: Cpu, title: "Embedded Engineering", description: "Extend your existing team with engineers aligned with your workflows and technical standards." },
        { icon: Users, title: "Pre-Sales Technical Support", description: "Get engineering input on feasibility, scope and technical requirements before you commit to a client." },
      ]}
    />
  );
}
