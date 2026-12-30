import { Calendar } from "lucide-react";
import Header from "./Header";
import Container from "./Container";
import Breadcrumbs from "./Breadcrumbs";
import Eyebrow from "./Eyebrow";
import HeroBackground from "./HeroBackground";
import { twoTone } from "@/utils/twoTone";

/** First screen of the privacy and terms pages. */
export default function LegalHero({ title, text, updated }: { title: string; text: string; updated: string }) {
  return (
    <div className="relative isolate">
      <HeroBackground isLeftWave={false} />
      <Header whiteBgHeader={true} />
      <Breadcrumbs />
      <Container>
        <div className="max-w-3xl pt-8 pb-12 md:pt-10 md:pb-20">
          <Eyebrow text="Legal" />
          <h1 className="hero-title" dangerouslySetInnerHTML={{ __html: twoTone(title) }} />
          <p className="intro">{text}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white/80 px-4 py-2 text-sm font-medium text-ink">
            <Calendar className="text-primary" size={16} aria-hidden="true" />
            Last updated: {updated}
          </p>
        </div>
      </Container>
    </div>
  );
}
