"use client";

import { useMemo, useState } from "react";
import { Briefcase, FilePlus, MapPin, Search, Users, X } from "lucide-react";
import Container from "./Container";
import Heading from "./Heading";
import ApplyButton from "./careers/ApplyButton";
import { CustomSelect } from "./custom-select";
import { CARD, CARD_HOVER, IconBox } from "./sections";
import { ActionButton } from "./ui/Button";
import { JOBS, type Job } from "../careers/jobs";

const uniq = (key: "stream" | "experience" | "location") => [...new Set(JOBS.map((j) => j[key]))].sort();
const options = (all: string, key: "stream" | "experience" | "location") => [
  { label: all, value: "all" },
  ...uniq(key).map((v) => ({ label: v, value: v })),
];
const FIELD = "h-12! rounded-xl!";

function JobMeta({ job }: { job: Job }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm font-medium text-body">
      {[
        [Users, job.stream] as const,
        [Briefcase, job.experience] as const,
        [MapPin, job.location] as const,
      ].map(([Icon, text]) => (
        <li key={text} className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <Icon className="h-4 w-4 text-primary" strokeWidth={1.8} aria-hidden="true" />
          {text}
        </li>
      ))}
    </ul>
  );
}

export default function OpenRolesSection({ bg = "bg-white" }: { bg?: string }) {
  const [query, setQuery] = useState("");
  const [stream, setStream] = useState("all");
  const [experience, setExperience] = useState("all");
  const [location, setLocation] = useState("all");

  const jobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOBS.filter(
      (j) =>
        (!q || [j.title, j.description, j.stream, j.experience, j.location, ...j.skills].join(" ").toLowerCase().includes(q)) &&
        (stream === "all" || j.stream === stream) &&
        (experience === "all" || j.experience === experience) &&
        (location === "all" || j.location === location)
    );
  }, [query, stream, experience, location]);

  const filtered = query.trim() !== "" || [stream, experience, location].some((v) => v !== "all");
  const reset = () => {
    setQuery("");
    setStream("all");
    setExperience("all");
    setLocation("all");
  };

  return (
    <section className={`section-gap scroll-mt-20 ${bg}`} id="roles">
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[minmax(0,360px)_minmax(0,1fr)] xl:gap-20">
          <aside className="lg:sticky lg:top-28">
            <Heading
              heading="Open <span class='highlight'>Roles</span>"
              subheading="Engineering, design, SEO, AI, content and delivery."
              centerHeading={false}
              preventGap
            />
            <p aria-live="polite" className="mt-6 inline-flex items-center gap-2.5 rounded-lg bg-primary/[0.08] px-3.5 py-2 text-sm font-semibold text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              {jobs.length} open {jobs.length === 1 ? "role" : "roles"}
            </p>
            <div className="mt-8 hidden rounded-2xl bg-ink p-6 lg:block">
              <IconBox icon={FilePlus} dark />
              <h3 className="card-title mt-5 text-white!">Don&apos;t See the Right Role?</h3>
              <p className="card-description mb-5 text-white/85!">Tell us about your experience and the kind of work you want to do.</p>
              <ApplyButton>Submit Your Profile</ApplyButton>
            </div>
          </aside>

          <div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="relative sm:col-span-3">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-primary" aria-hidden="true" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by job title, skill or keyword"
                  aria-label="Search roles"
                  className="h-12 w-full rounded-xl border border-gray-300 bg-white pl-11 pr-12 text-[15px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-gray-500 focus:border-primary focus:ring-[3px] focus:ring-primary/15"
                />
                {query && (
                  <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-hover hover:text-ink">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <CustomSelect ariaLabel="Department" value={stream} onValueChange={setStream} options={options("All departments", "stream")} triggerClassName={FIELD} />
              <CustomSelect ariaLabel="Experience" value={experience} onValueChange={setExperience} options={options("All experience levels", "experience")} triggerClassName={FIELD} />
              <CustomSelect ariaLabel="Location" value={location} onValueChange={setLocation} options={options("All locations", "location")} triggerClassName={FIELD} />
            </div>
            {filtered && (
              <button type="button" onClick={reset} className="mt-3 inline-flex min-h-9 cursor-pointer items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                <X className="h-4 w-4" aria-hidden="true" /> Clear all filters
              </button>
            )}

            <ul className="mt-6 grid gap-4">
              {jobs.map((job) => (
                <li key={job.title} className={`flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between ${CARD} ${CARD_HOVER}`}>
                  <div className="min-w-0">
                    <h3 className="card-title">{job.title}</h3>
                    <p className="card-description mb-3">{job.description}</p>
                    <JobMeta job={job} />
                  </div>
                  <div className="flex shrink-0 items-center gap-2.5">
                    <ApplyButton position={job.title}>Apply</ApplyButton>
                  </div>
                </li>
              ))}
            </ul>

            {jobs.length === 0 && (
              <div className={`p-10 text-center ${CARD}`}>
                <IconBox icon={Search} className="mx-auto mb-4" />
                <h3 className="card-title">No matching roles</h3>
                <p className="card-description mb-5">Try another keyword or change your filters.</p>
                <ActionButton type="button" size="sm" isArrow={false} onClick={reset}>Clear Filters</ActionButton>
              </div>
            )}

            <div className="mt-6 rounded-2xl bg-ink p-6 lg:hidden">
              <h3 className="card-title text-white!">Don&apos;t See the Right Role?</h3>
              <p className="card-description mb-5 text-white/85!">Tell us about your experience and the kind of work you want to do.</p>
              <ApplyButton>Submit Your Profile</ApplyButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
