"use client";

import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { EXPERTISE, type Project } from "../portfolio/projects";
import { CustomSelect } from "../custom-select";
import { CARD } from "../sections";
import { ActionButton } from "./Button";
import ProjectCard from "./Portpolio";

/** Project cards with working filters for expertise and industry. */
export default function ProjectExplorer({ projects, story = false }: { projects: Project[]; story?: boolean }) {
  const [expertise, setExpertise] = useState("all");
  const [industry, setIndustry] = useState("all");

  const tabs = useMemo(() => ["all", ...EXPERTISE.filter((e) => projects.some((p) => p.expertise.includes(e)))], [projects]);
  const industries = useMemo(() => [...new Set(projects.map((p) => p.industry))].sort(), [projects]);
  const shown = projects.filter(
    (p) => (expertise === "all" || p.expertise.some((e) => e === expertise)) && (industry === "all" || p.industry === industry)
  );
  const reset = () => {
    setExpertise("all");
    setIndustry("all");
  };

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <p className="mb-2.5 text-sm font-semibold text-ink">Filter by expertise</p>
          <div className="flex flex-wrap gap-2.5">
            {tabs.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={expertise === t}
                onClick={() => setExpertise(t)}
                className={`min-h-11 cursor-pointer rounded-xl px-4 text-[15px] font-semibold transition-colors duration-200 ${expertise === t ? "bg-ink text-white" : "bg-white text-ink shadow-[0_0_0_1px_#d7dfd3] hover:bg-hover"}`}
              >
                {t === "all" ? "All Projects" : t}
              </button>
            ))}
          </div>
        </div>
        <div className="w-full shrink-0 lg:w-[280px]">
          <p className="mb-2.5 text-sm font-semibold text-ink">Filter by industry</p>
          <CustomSelect
            ariaLabel="Filter by industry"
            value={industry}
            onValueChange={setIndustry}
            options={[{ label: "All industries", value: "all" }, ...industries.map((i) => ({ label: i, value: i }))]}
            triggerClassName="h-11! rounded-xl! text-[15px]!"
          />
        </div>
      </div>
      <div className="mb-5 mt-5 flex min-h-9 items-center justify-between border-t border-gray-200 pt-4 text-[15px]">
        <p aria-live="polite" className="text-muted">{shown.length} {shown.length === 1 ? "project" : "projects"}</p>
        {(expertise !== "all" || industry !== "all") && (
          <button type="button" onClick={reset} className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-primary hover:underline">
            <X className="h-4 w-4" aria-hidden="true" /> Clear filters
          </button>
        )}
      </div>
      {shown.length ? (
        <ul className={`grid gap-5 md:grid-cols-2 ${story ? "" : "lg:grid-cols-3"}`}>
          {shown.map((p) => <ProjectCard key={p.name} project={p} story={story} />)}
        </ul>
      ) : (
        <div className={`p-10 text-center ${CARD}`}>
          <h3 className="card-title">No matching projects found</h3>
          <p className="card-description mb-5">Try selecting a different expertise or industry.</p>
          <ActionButton type="button" size="sm" isArrow={false} onClick={reset}>Clear Filters</ActionButton>
        </div>
      )}
    </div>
  );
}
