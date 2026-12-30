"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bot, Building2, CalendarClock, CircleAlert, CircleCheck, CircleHelp, Code2, Handshake, Mail, MessageCircle, MonitorSmartphone, Phone, Search, ShieldCheck, Sparkles, User, Wallet } from "lucide-react";
import { emailProblem, phoneProblem } from "@/utils/formGuard";
import { useFormTrap } from "../FormTrap";
import { Area, Choices, Field } from "./fields";

const EMPTY = { name: "", email: "", company: "", phone: "", serviceRequired: "", projectBrief: "", budget: "", timeline: "" };
type Values = typeof EMPTY;
type Name = keyof Values;

const TOPICS = ([
  ["Product Engineering", Code2], ["Digital Experience Systems", MonitorSmartphone], ["SEO & Performance Growth", Search], ["AI & Automation Systems", Bot],
  ["Agency Partnerships", Handshake], ["Not Sure Yet", CircleHelp], ["General Enquiry", Sparkles],
] as const).map(([label, icon]) => ({ label, value: label, icon }));
const BRIEF_MAX = 2000;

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

export default function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const trap = useFormTrap();

  const bind = (name: Name) => ({
    name, value: values[name], error: errors[name],
    onValue: (value: string) => { setValues((v) => ({ ...v, [name]: value })); setErrors((e) => ({ ...e, [name]: undefined })); },
  });
  const line = (name: Name) => ({ ...bind(name), onBlur: () => { if (values[name].trim()) setErrors((e) => ({ ...e, [name]: check(values)[name] })); } });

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
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, page: "contact", ...trap.values() }) });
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
      <div role="status" className="sent">
        <CircleCheck aria-hidden="true" />
        <h3>Thanks for Reaching Out!</h3>
        <p>Your message has been sent. A senior engineer replies within 24 hours on working days.</p>
        <div className="a">
          <Link href="/work" className="btn"><span>View Our Work</span></Link>
          <button type="button" className="btn o" onClick={() => setStatus("idle")}><span>Send Another Message</span></button>
        </div>
      </div>
    );
  }

  return (
    <form ref={form} onSubmit={submit} noValidate>
      {trap.field}
      <Field {...line("name")} label="Name" icon={User} required autoComplete="name" placeholder="Your full name" />
      <Field {...line("email")} label="Email" icon={Mail} required type="email" autoComplete="email" placeholder="you@company.com" ok={!emailProblem(values.email)} />
      <Field {...line("company")} label="Company" icon={Building2} autoComplete="organization" maxLength={120} placeholder="Company name" />
      <Field {...line("phone")} label="Mobile Number" icon={Phone} type="tel" autoComplete="tel" maxLength={20} placeholder="+91 98765 43210" ok={values.phone.trim() !== "" && !phoneProblem(values.phone)} />
      <Choices {...bind("serviceRequired")} label="Topic" hint="Select an area" options={TOPICS} />
      <Area {...line("projectBrief")} label="What is going on?" icon={MessageCircle} wide required rows={4} maxLength={BRIEF_MAX} placeholder="Two or three honest sentences are plenty." hint={<span>{values.projectBrief.length} / {BRIEF_MAX.toLocaleString("en-US")}</span>} />
      <Field {...line("budget")} label="Estimated budget" icon={Wallet} maxLength={120} placeholder="For example: 20,000 USD" />
      <Field {...line("timeline")} label="Timeline" icon={CalendarClock} maxLength={120} placeholder="For example: before June" />
      {failure && <p role="alert" className="f2 fal"><CircleAlert aria-hidden="true" /> {failure}</p>}
      <div className="f2 fse">
        <button className="btn" type="submit" disabled={status === "sending"}><span>{status === "sending" ? "Sending..." : "Submit Project Enquiry"}</span><i className="dc" aria-hidden="true"><ArrowRight /></i></button>
        <p><ShieldCheck aria-hidden="true" /><span>We use your information only to respond to your enquiry. <Link href="/privacy-policy" className="xt">Privacy Policy</Link></span></p>
      </div>
    </form>
  );
}
