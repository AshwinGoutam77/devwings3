"use client";

import { useId, type ReactNode } from "react";
import { Check, type LucideIcon } from "lucide-react";

type Common = { label: string; name: string; required?: boolean; icon: LucideIcon; value: string; error?: string; ok?: boolean; wide?: boolean; onValue: (v: string) => void; hint?: ReactNode };
type InputProps = Common & Omit<React.InputHTMLAttributes<HTMLInputElement>, keyof Common>;
type AreaProps = Common & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, keyof Common>;

function Frame({ id, label, required, icon: Icon, value, error, ok, wide, hint, area, children }: Omit<Common, "onValue" | "name"> & { id: string; area?: boolean; children: ReactNode }) {
  return (
    <div className={`fld ${wide ? "f2" : ""} ${error ? "bad" : ""}`}>
      <label htmlFor={id}>{label} {required ? <span aria-hidden="true">*</span> : <em>(optional)</em>}</label>
      <span className={`fi ${area ? "ta" : ""} ${(ok ?? value.trim().length > 1) && !error ? "ok" : ""}`}><i aria-hidden="true"><Icon /><Check /></i>{children}</span>
      <span className="fer">{error && <strong id={`${id}-error`}>{error}</strong>}{hint}</span>
    </div>
  );
}

/** One line of a form. The sign at its start becomes a tick when the line is filled in. */
export function Field({ onValue, icon, label, error, ok, wide, hint, ...p }: InputProps) {
  const id = useId();
  return (
    <Frame {...{ id, icon, label, error, ok, wide, hint }} required={p.required} value={p.value}>
      <input {...p} id={id} onChange={(e) => onValue(e.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />
    </Frame>
  );
}

export function Area({ onValue, icon, label, error, ok, wide, hint, ...p }: AreaProps) {
  const id = useId();
  return (
    <Frame {...{ id, icon, label, error, ok, wide, hint }} area required={p.required} value={p.value}>
      <textarea {...p} id={id} onChange={(e) => onValue(e.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />
    </Frame>
  );
}

/** Choices as large buttons instead of a closed list */
export function Choices({ label, name, required, options, value, error, hint, onValue }: { hint?: string; label: string; name: string; required?: boolean; options: { label: string; value: string; icon: LucideIcon }[]; value: string; error?: string; onValue: (v: string) => void }) {
  const id = useId();
  return (
    <fieldset className={`f2 ${error ? "bad" : ""}`} aria-describedby={error ? `${id}-error` : undefined}>
      <legend>{label} {required ? <span aria-hidden="true">*</span> : <em>(optional)</em>}{hint && <small> {hint}</small>}</legend>
      <div className="pk">
        {options.map(({ label: l, value: v, icon: I }) => (
          <label key={v}><input type="radio" name={name} value={v} checked={value === v} onChange={() => onValue(v)} onClick={() => !required && value === v && onValue("")} /><span><I aria-hidden="true" />{l}</span></label>
        ))}
      </div>
      <span className="fer">{error && <strong id={`${id}-error`}>{error}</strong>}</span>
    </fieldset>
  );
}
