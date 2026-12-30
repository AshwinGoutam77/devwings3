"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ActionButton } from "../components/ui/Button";
import { SERVICES } from "./content";
import s from "./home5.module.css";

type Errors = Partial<Record<"name" | "email" | "brief", string>>;

const check = (d: FormData): Errors => {
  const text = (k: string) => String(d.get(k) ?? "").trim();
  const e: Errors = {};
  if (text("name").length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text("email"))) e.email = "Please enter a full email, like name@company.com.";
  if (text("brief").length < 10) e.brief = "Please write one or two lines about your project.";
  return e;
};

/** Sends to the same /api/contact endpoint as the current homepage form. */
export default function ProjectForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const data = new FormData(event.currentTarget);
    const found = check(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const text = (k: string) => String(data.get(k) ?? "").trim();
    const extra = [text("phone") && `Phone: ${text("phone")}`, data.get("nda") && "NDA requested before sharing details"];
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: text("name"),
          email: text("email"),
          company: text("company"),
          serviceRequired: text("service"),
          projectBrief: [text("brief"), ...extra].filter(Boolean).join("\n"),
          page: "home5",
        }),
      });
      if (!res.ok) throw new Error();
      form.current?.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  }

  const clear = (e: React.FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name as keyof Errors;
    if (errors[name]) setErrors((old) => ({ ...old, [name]: undefined }));
  };

  const field = (name: keyof Errors) => ({
    id: `h5-${name}`,
    name,
    required: true,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `h5-${name}-error` : undefined,
  });
  const problem = (name: keyof Errors) => errors[name] && <span id={`h5-${name}-error`} className={s.error}>{errors[name]}</span>;
  const star = <span className={s.star} aria-hidden="true">*</span>;

  return (
    <form ref={form} className={s.form} onSubmit={submit} onInput={clear} noValidate>
      <h3>Tell Us About Your Project</h3>
      <div>
        <label htmlFor="h5-name">Name {star}</label>
        <input {...field("name")} maxLength={100} autoComplete="name" />
        {problem("name")}
      </div>
      <div>
        <label htmlFor="h5-email">Email {star}</label>
        <input {...field("email")} type="email" autoComplete="email" />
        {problem("email")}
      </div>
      <div>
        <label htmlFor="h5-phone">Phone <small>(optional)</small></label>
        <input id="h5-phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 000 0000" />
      </div>
      <div>
        <label htmlFor="h5-company">Company <small>(optional)</small></label>
        <input id="h5-company" name="company" autoComplete="organization" />
      </div>
      <div className={s.wide}>
        <label htmlFor="h5-service">What do you need?</label>
        <select id="h5-service" name="service">
          {SERVICES.map((o) => (
            <option key={o.label} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
      <div className={s.wide}>
        <label htmlFor="h5-brief">What are you working on? {star}</label>
        <textarea {...field("brief")} rows={4} maxLength={1500} />
        {problem("brief")}
      </div>
      <label className={`${s.tick} ${s.wide}`}>
        <input type="checkbox" name="nda" /> I&apos;d like an NDA before sharing details
      </label>
      <div className={`${s.send} ${s.wide}`}>
        <ActionButton type="submit" isArrow={false} disabled={state === "sending"}>
          {state === "sending" ? "Sending..." : "Send Message"}
        </ActionButton>
        <p>We use your details only to answer your enquiry. See our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
      </div>
      <p className={s.wide} role="status" data-state={state}>
        {state === "sent" && "Message sent. We will reply within 24 hours."}
        {state === "failed" && <>Your message was not sent. Please try again, or email info@devwings.com.</>}
      </p>
    </form>
  );
}
