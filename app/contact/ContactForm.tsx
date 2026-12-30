"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2, Lock } from "lucide-react";
import { CustomSelect } from "../components/custom-select";
import { useFormTrap } from "../components/FormTrap";
import { CARD } from "../components/sections";
import { ActionButton } from "../components/ui/Button";
import { emailProblem, phoneProblem } from "@/utils/formGuard";

const EMPTY = { name: "", email: "", company: "", phone: "", serviceRequired: "", projectBrief: "", budget: "", timeline: "" };
type Values = typeof EMPTY;
type Name = keyof Values;

const TOPICS = [
  "Product Engineering", "Digital Experience Systems", "SEO & Performance Growth", "AI & Automation Systems",
  "Agency Partnerships", "Not Sure Yet", "General Enquiry",
];
const BRIEF_MAX = 2000;

const INPUT = "w-full rounded-xl border bg-white px-4 text-[15px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-gray-500 focus:ring-[3px]";
const tone = (bad?: string) => (bad ? "border-red-500 focus:border-red-600 focus:ring-red-200" : "border-gray-300 focus:border-primary focus:ring-primary/15");

function check(v: Values): Partial<Values> {
  const e: Partial<Values> = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  const email = emailProblem(v.email);
  if (email) e.email = email;
  const phone = phoneProblem(v.phone);
  if (phone) e.phone = phone;
  if (!v.projectBrief.trim()) e.projectBrief = "Please tell us a little about your project.";
  return e;
}

function Label({ name, children, required }: { name: Name; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={`contact-${name}`} className="mb-1.5 block text-[15px] font-semibold text-ink">
      {children}{" "}
      {required ? <span className="text-red-600" aria-hidden="true">*</span> : <span className="font-normal text-muted">(optional)</span>}
    </label>
  );
}

const Problem = ({ name, text }: { name: Name; text?: string }) =>
  text ? <p id={`contact-${name}-error`} className="mt-1.5 text-sm font-medium text-red-600">{text}</p> : null;

export default function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const trap = useFormTrap();

  const set = (name: Name, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };
  const field = (name: Name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(name, e.target.value),
    onBlur: () => values[name].trim() && setErrors((e) => ({ ...e, [name]: check(values)[name] })),
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const found = check(values);
    setErrors(found);
    setFailure("");
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, page: "contact", ...trap.values() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message);
      setValues(EMPTY);
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      setFailure((err instanceof Error && err.message !== "Failed to fetch" && err.message) || "We couldn't send your message. Please try again or email info@devwings.com.");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className={`p-8 text-center sm:p-12 ${CARD}`}>
        <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <CheckCircle2 className="h-9 w-9" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h3 className="mb-2 text-2xl! font-bold">Thanks for Reaching Out!</h3>
        <p className="mx-auto mb-7 max-w-md text-body">Your message has been sent. A senior engineer replies within 24 hours on working days.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ActionButton size="sm" slug="/work" isArrow={false}>View Our Work</ActionButton>
          <ActionButton size="sm" type="button" variant="secondary" isArrow={false} className="border border-gray-200" onClick={() => setStatus("idle")}>Send Another Message</ActionButton>
        </div>
      </div>
    );
  }

  const text = (name: Name, label: string, placeholder: string, autoComplete?: string) => (
    <div>
      <Label name={name}>{label}</Label>
      <input {...field(name)} type="text" autoComplete={autoComplete} maxLength={120} placeholder={placeholder} className={`h-12 ${INPUT} ${tone()}`} />
    </div>
  );

  return (
    <form ref={form} onSubmit={submit} noValidate className={`relative p-6 sm:p-8 ${CARD}`}>
      {trap.field}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label name="name" required>Name</Label>
          <input {...field("name")} type="text" autoComplete="name" placeholder="Your full name" className={`h-12 ${INPUT} ${tone(errors.name)}`} />
          <Problem name="name" text={errors.name} />
        </div>
        <div>
          <Label name="email" required>Email</Label>
          <input {...field("email")} type="email" autoComplete="email" placeholder="you@company.com" className={`h-12 ${INPUT} ${tone(errors.email)}`} />
          <Problem name="email" text={errors.email} />
        </div>
        {text("company", "Company", "Company name", "organization")}
        <div>
          <Label name="phone">Mobile Number</Label>
          <input {...field("phone")} type="tel" autoComplete="tel" maxLength={20} placeholder="+91 98765 43210" className={`h-12 ${INPUT} ${tone(errors.phone)}`} />
          <Problem name="phone" text={errors.phone} />
        </div>
        <div className="sm:col-span-2">
          <p className="mb-1.5 text-[15px] font-semibold text-ink">Topic <span className="font-normal text-muted">(optional)</span></p>
          <CustomSelect ariaLabel="Topic" placeholder="Select an area" value={values.serviceRequired} onValueChange={(v) => set("serviceRequired", v)} options={TOPICS.map((t) => ({ label: t, value: t }))} triggerClassName="h-12! rounded-xl! text-[15px]! font-normal!" />
        </div>
        <div className="sm:col-span-2">
          <Label name="projectBrief" required>What is going on?</Label>
          <textarea {...field("projectBrief")} rows={5} maxLength={BRIEF_MAX} placeholder="Two or three honest sentences are plenty." className={`block resize-y py-3 ${INPUT} ${tone(errors.projectBrief)}`} />
          <div className="flex items-start justify-between gap-4">
            <Problem name="projectBrief" text={errors.projectBrief} />
            <p className="ml-auto mt-1.5 text-sm text-muted">{values.projectBrief.length} / {BRIEF_MAX.toLocaleString("en-US")}</p>
          </div>
        </div>
        {text("budget", "Estimated budget", "For example: 20,000 USD")}
        {text("timeline", "Timeline", "For example: before June")}
      </div>

      {failure && (
        <p role="alert" className="mt-4 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-[15px] text-red-700">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" /> {failure}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <ActionButton type="submit" size="sm" isArrow={false} disabled={status === "sending"} className="w-fit px-7">
          {status === "sending" ? <span className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending...</span> : "Submit Project Enquiry"}
        </ActionButton>
        <p className="flex max-w-sm items-center gap-3 text-sm leading-snug text-body">
          <Lock className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.8} aria-hidden="true" />
          <span>We use your information only to respond to your enquiry. <Link href="/privacy-policy" className="font-semibold text-primary underline underline-offset-4">Privacy Policy</Link></span>
        </p>
      </div>
    </form>
  );
}
