"use client";

import { useState } from "react";
import { ArrowRight, Check, CircleHelp, Minus, RotateCcw, X, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { CARD } from "../sections";

export interface Question { title: string; text?: string; href?: string; label?: string }
type Answer = "Yes" | "Partly" | "No";

const OPTIONS: [Answer, LucideIcon][] = [["Yes", Check], ["Partly", Minus], ["No", X]];

/** Eight questions with Yes, Partly or No. The advice shows only for Partly and No. Nothing is sent or saved. */
export default function Assessment({ id, questions }: { id: string; questions: Question[] }) {
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const all = Object.values(answers);
  const count = (a: Answer) => all.filter((x) => x === a).length;

  return (
    <div className="mx-auto max-w-4xl">
      <ol className="grid gap-4">
        {questions.map((q, i) => {
          const answer = answers[i];
          return (
            <li key={q.title} className={`p-5 sm:p-6 ${CARD}`}>
              <fieldset className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8">
                <legend className="sr-only">{q.title}</legend>
                <p aria-hidden="true" className="flex items-start gap-4 font-display text-lg font-semibold leading-snug text-ink">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-base font-bold text-primary">{i + 1}</span>
                  <span className="pt-1">{q.title}</span>
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {OPTIONS.map(([value, Icon]) => (
                    <label
                      key={value}
                      className={`flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 text-[15px] font-semibold transition-colors has-focus-visible:ring-3 has-focus-visible:ring-primary/40 sm:min-w-[92px] ${answer === value ? "border-primary bg-primary text-white" : "border-gray-300 bg-white text-ink hover:border-primary hover:bg-primary/5"}`}
                    >
                      <input type="radio" name={`${id}-${i}`} value={value} checked={answer === value} onChange={() => setAnswers((a) => ({ ...a, [i]: value }))} className="sr-only" />
                      <Icon className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                      {value}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div aria-live="polite">
                {/* Always in the page, so search engines can read the advice */}
                <div hidden={!answer || answer === "Yes"}>
                  <div className="mt-4 flex items-start gap-3 rounded-xl bg-primary/[0.08] p-4 text-[15px] leading-6 text-ink">
                    <CircleHelp className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.8} aria-hidden="true" />
                    <p>
                      {q.text}{" "}
                      {q.href && (
                        <Link href={q.href} className="inline-flex items-center gap-1.5 font-bold text-primary underline decoration-primary/35 underline-offset-4 hover:decoration-primary">
                          {q.label}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-2xl bg-deep px-6 py-5 text-white">
        <p role="status" className="font-semibold">
          {all.length} of {questions.length} answered
          {all.length > 0 && <span className="ml-4 font-normal text-white/85">Yes: {count("Yes")} · Partly: {count("Partly")} · No: {count("No")}</span>}
        </p>
        {all.length > 0 && (
          <button type="button" onClick={() => setAnswers({})} className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-lime-bg underline-offset-4 hover:underline">
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Start again
          </button>
        )}
      </div>
    </div>
  );
}
