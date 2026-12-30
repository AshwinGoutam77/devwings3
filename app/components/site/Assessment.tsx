"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus, RotateCcw, X, type LucideIcon } from "lucide-react";

export interface Question { title: string; text?: string; href?: string; label?: string }
type Answer = "Yes" | "Partly" | "No";

const OPTIONS: [Answer, LucideIcon][] = [["Yes", Check], ["Partly", Minus], ["No", X]];

/** Eight questions with Yes, Partly or No. The advice shows only for Partly and No. Nothing is sent or saved. */
export default function Assessment({ id, questions }: { id: string; questions: Question[] }) {
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const all = Object.values(answers);
  const count = (a: Answer) => all.filter((x) => x === a).length;
  return (
    <div className="asq">
      <ol>
        {questions.map((q, i) => (
          <li key={q.title} className={answers[i] ? "done" : undefined}>
            <fieldset>
              <legend className="bsr">{q.title}</legend>
              <p aria-hidden="true"><span className="no">{i + 1}</span><span>{q.title}</span></p>
              <div className="asr">
                {OPTIONS.map(([value, Icon]) => (
                  <label key={value}>
                    <input type="radio" name={`${id}-${i}`} value={value} checked={answers[i] === value} onChange={() => setAnswers((a) => ({ ...a, [i]: value }))} />
                    <Icon strokeWidth={2.2} aria-hidden="true" />{value}
                  </label>
                ))}
              </div>
            </fieldset>
            <div aria-live="polite">
              {/* Always in the page, so search engines can read the advice */}
              <div className="adv" hidden={!answers[i] || answers[i] === "Yes"}>
                <p>{q.text} {q.href && <Link href={q.href} className="xt">{q.label}<ArrowRight aria-hidden="true" /></Link>}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="asb">
        <div className="asp" aria-hidden="true">{questions.map((q, i) => <i key={q.title} data-a={answers[i]} />)}</div>
        <p role="status">{all.length} of {questions.length} answered{all.length > 0 && <span>Yes: {count("Yes")} · Partly: {count("Partly")} · No: {count("No")}</span>}</p>
        {all.length > 0 && <button type="button" onClick={() => setAnswers({})}><RotateCcw aria-hidden="true" /> Start again</button>}
      </div>
    </div>
  );
}
