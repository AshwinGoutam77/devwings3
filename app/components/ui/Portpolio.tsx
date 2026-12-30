import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "../portfolio/projects";
import { CARD, CARD_HOVER, Tags } from "../sections";

const LINK = "group/link inline-flex min-h-8 items-center gap-1.5 font-bold text-primary underline-offset-4 hover:underline";

/** Project card. `story` shows the longer case study title and focus points. */
export default function ProjectCard({ project: p, story = false }: { project: Project; story?: boolean }) {
  return (
    <li className={`group flex h-full flex-col overflow-hidden p-3 ${CARD} ${CARD_HOVER}`}>
      <div className={`relative overflow-hidden rounded-xl bg-[#e9efe6] ${story ? "aspect-[16/10]" : "aspect-[3/2]"}`}>
        <Image src={p.image} alt={p.alt} fill sizes={story ? "(min-width:768px) 50vw, 100vw" : "(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"} className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-4 sm:pb-4">
        <p className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">
          <span className="rounded-lg bg-primary/10 px-2.5 py-1 font-semibold text-primary">{p.industry}</span>
          <span className="text-muted">{p.type}</span>
        </p>
        <h3 className="card-title">{story ? p.story.title : p.name}</h3>
        <p className="card-description">{story ? p.story.text : p.text}</p>
        <div className="mt-auto pt-5">
          <div className="border-t border-gray-200 pt-4">
            <p className="mb-2.5 text-sm font-bold text-ink">{story ? "Project focus" : "Our contribution"}</p>
            <Tags items={story ? p.story.focus : p.work} />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            {p.caseStudy && (
              <Link href={p.caseStudy} aria-label={`Read the ${p.name} case study`} className={LINK}>
                Read Case Study
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" aria-hidden="true" />
              </Link>
            )}
            <a href={p.site} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${p.name} website (opens in a new tab)`} className={LINK}>
              Visit Live Website
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </li>
  );
}
