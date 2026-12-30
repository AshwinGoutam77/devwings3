"use client";
import Link from "next/link";
import Footer from "../components/Footer";
import { ArrowRight, Calendar, MessageCircle } from "lucide-react";
import Container from "../components/Container";
import { CARD, CARD_HOVER, IconBox } from "../components/sections";
import Herosection from "../components/Herosection";
import ProjectAssessmentForm from "./Projectassessmentform";

const WAYS = [
  { icon: Calendar, title: "Book a Strategy Call", text: "Speak with our senior team.", href: "/contact", external: false },
  { icon: MessageCircle, title: "Chat on WhatsApp", text: "Get in touch instantly.", href: "https://wa.me/918619410788", external: true },
];

export default function Code() {
  return (
    <div className="min-h-screen overflow-hidden relative bg-background-light">
      <Herosection
        title="Request a Project <span class='highlight'>Assessment</span>"
        description="Share your idea, requirements or challenges. We'll review your details and get back to you with a practical direction and the right next steps."
        label="Get Your Estimate"
        extradiv={
          <div className="pb-24 md:pb-32"></div>
        }
      />
      <ProjectAssessmentForm />

      <section className="pb-14 pt-4 md:pb-20 xl:pb-24">
        <Container>
          <div className="grid items-center gap-6 lg:grid-cols-3 lg:gap-8">
            <div>
              <h2 className="text-2xl! font-bold">Prefer to discuss your project directly?</h2>
              <p className="mt-2 text-body">Sometimes a quick conversation works best.</p>
            </div>
            {WAYS.map((w) => (
              <Link key={w.title} href={w.href} {...(w.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`group flex items-center gap-4 p-5 ${CARD} ${CARD_HOVER}`}>
                <IconBox icon={w.icon} />
                <span className="flex-1">
                  <span className="block font-display text-lg font-bold leading-tight text-ink">{w.title}</span>
                  <span className="mt-1 block text-[15px] leading-tight text-body">{w.text}</span>
                </span>
                <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}