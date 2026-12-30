"use client";

import { FormEvent, useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { z } from "zod";
import {
  User,
  Mail,
  MessageCircle,
  CalendarClock,
  ShieldCheck,
  ArrowRight,
  Code2,
  Building2,
  CheckCircle2,
  XCircle,
  Loader2,
  X,
  Speech,
} from "lucide-react";
import Container from "../Container";
import Heading from "../Heading";
import { ActionButton } from "../ui/Button"; 
import { CustomSelect } from "../custom-select";
import Link from "next/link";
import NavigationLink from "../ui/Link";
import { useFormTrap } from "../FormTrap";
import { emailProblem } from "@/utils/formGuard";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().superRefine((v, ctx) => {
    const message = emailProblem(v);
    if (message) ctx.addIssue({ code: "custom", message });
  }),
  serviceRequired: z.string().min(1, "Please select a service."),
  projectBrief: z

    .string()
    .trim()
    .min(10, "Project brief must be at least 10 characters."),
});

const SERVICE_OPTIONS = [
  { label: "Product Engineering", value: "Web Development" },
  { label: "Websites & Digital Experience", value: "Websites & Digital Experience" },
  { label: "Ecommerce Development", value: "Ecommerce Development" },
  { label: "SEO & Performance Growth", value: "SEO & Performance Growth" },
  { label: "AI & Workflow Automation", value: "AI & Workflow Automation" },
  { label: "Technology Consulting", value: "Technology Consulting" },
  { label: "Ongoing Engineering Support", value: "Ongoing Engineering Support" },
  { label: "Something Else", value: "Something Else" },
];

const TRUST_POINTS = [
  { icon: CalendarClock, text: "Replies within 24 hours on working days" },
  { icon: ShieldCheck, text: "Free 30-minute assessment, no commitment" },
  { icon: Speech, text: "Speak directly with a senior engineer" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const inputBase =
  "w-full min-w-0 rounded-xl border border-transparent bg-white text-[15px] text-[#0f1f14] outline-0 transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-[#8b958e] focus:border-lime-bg focus:ring-2 focus:ring-lime-bg/60";

/** Names of the services as they are written on the live pages */
const NEW_LABELS: Record<string, string> = { "Websites & Digital Experience": "Digital Experience Systems", "AI & Workflow Automation": "AI & Automation Systems" };

/** `content` holds the words of the live homepage. Without it the design drafts keep their own words. */
export default function ContactAssessmentSection({ bg = "", content }: { bg?: string; content?: { title: string; text: string; points: string[] } }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    serviceRequired: "",
    projectBrief: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(false);
  const trap = useFormTrap();

  const [popup, setPopup] = useState<{
    isOpen: boolean;
    success: boolean;
    message: string;
  }>({
    isOpen: false,
    success: false,
    message: "",
  });


  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (fieldErrors[e.target.name]) {
      setFieldErrors({ ...fieldErrors, [e.target.name]: [] });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setFieldErrors({});

    const result = contactSchema.safeParse(formData);

    if (!result.success) {
      const formattedErrors = result.error.flatten().fieldErrors;
      setFieldErrors(formattedErrors as Record<string, string[]>);
      setLoading(false);
      return;
    }

    try {
      const payload = {
        ...formData,
        page: "home",
        ...trap.values(),
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        throw new Error(data.message || "Something went wrong.");
      }

      setLoading(false);
      setPopup({
        isOpen: true,
        success: true,
        message:
          data.message ||
          "Your message has been sent successfully! We will get back to you soon.",
      });

      setFormData({
        name: "",
        email: "",
        company: "",
        serviceRequired: "",
        projectBrief: "",
      });
    } catch (error: any) {
      setLoading(false);
      setPopup({
        isOpen: true,
        success: false,
        message:
          error.message || "Internal Server Error. Please try again later.",
      });
    }
  };

  return (
    <section className={`relative overflow-x-clip section-gap ${bg}`}>
      {/* <svg aria-hidden="true" className="pointer-events-none absolute -bottom-10 -left-10 h-[340px] w-[300px] opacity-70" viewBox="0 0 300 340"><path d="M0 340V120C80 150 170 230 230 340Z" fill="#dfeccf" /><path d="M0 340V210C60 230 110 280 140 340Z" fill="#c9e2b0" /></svg> */}

      <Container>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="relative z-10 mx-auto grid max-w-7xl items-center gap-x-12 gap-y-5 md:gap-y-12 lg:grid-cols-2 lg:gap-16"
        >
          {/* Left Column */}
          <motion.div variants={fadeUp} className="flex min-w-0 flex-col items-start">
            {!content && <p className="eyebrow">Start a Conversation</p>}

            {content ? <Heading heading={content.title} centerHeading={false} preventGap /> : (
              <h2 className="xl:text-[60px] xl:leading-[1.08]">
                Have a Challenge Worth <span className="highlight">Solving?</span>
              </h2>
            )}

            <p className="intro mt-5 max-w-xl">
              {content?.text ?? "Whether it's a new product, an existing platform or an opportunity to put AI to work, tell us what you're trying to achieve."}
            </p>

            {/* Same reassurance on every screen size */}
            <ul className="mt-8 flex w-full flex-col gap-3.5">
              {TRUST_POINTS.map(({ icon: Icon, text: own }, i) => ({ Icon, text: content?.points[i] ?? own })).map(({ Icon, text }) => (
                <li key={text} className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span className="text-[17px] text-ink">{text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 inline-flex w-full max-w-lg items-center gap-3 border-t border-[#dadfd3] pt-7 font-display text-lg">
              <Link href="mailto:info@devwings.com" className="group flex items-center gap-2 bg-gradient-to-r from-primary to-primary bg-[length:0%_2px] bg-no-repeat bg-left-bottom pb-0.5 text-lg font-medium tracking-tight text-black transition-[background-size] duration-300 hover:bg-[length:100%_2px] hover:text-primary sm:text-xl ">
                <Mail className="h-6 w-6 shrink-0 text-black font-bold group-hover:text-primary" strokeWidth={1.8} />
                <span className="font-bold">info@devwings.com</span>
              </Link>
            </div>
            {!content && <dl className="mt-7 grid w-full max-w-lg gap-5 border-t border-[#dadfd3] pt-7">
              <div>
                <dt className="font-display text-[17px] font-bold text-ink">Have questions before getting started?</dt>
                <dd>
                  <NavigationLink slug="/faq" className="mt-1.5 font-bold!">Explore Our FAQs</NavigationLink>
                </dd>
              </div>
            </dl>}
          </motion.div>

          {/* Right Column: Form Card */}
          <motion.div
            variants={fadeUp}
            className="relative mx-auto w-full min-w-0 lg:max-w-xl"
          >
            <div className="relative z-10 rounded-[28px] bg-linear-to-br bg-[#0f3a20] from-[#0f3a20] to-[#0b2c18] p-6 text-white shadow-[0_40px_70px_-40px_rgba(11,44,24,0.85)] sm:p-10">
              {!content && <h3 className="mb-6 font-display text-[26px] font-bold tracking-tight text-white sm:text-[30px]">Tell Us About Your Project</h3>}
              <form onSubmit={handleSubmit} className="relative space-y-4" noValidate>
                {trap.field}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label
                      htmlFor="ca-name"
                      className="font-display text-sm font-semibold text-white"
                    >
                      Name <span className="text-[#ff8a65]">*</span>
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#5c6660]" />
                      <input
                        id="ca-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Jane Smith"
                        className={`${inputBase} h-12 pl-11 pr-3.5`}
                      />
                    </div>
                    {fieldErrors.name && (
                      <span className="text-sm text-[#ffb4a2]">
                        {fieldErrors.name[0]}
                      </span>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label
                      htmlFor="ca-email"
                      className="font-display text-sm font-semibold text-white"
                    >
                      Email <span className="text-[#ff8a65]">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#5c6660]" />
                      <input
                        id="ca-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jane@brand.com"
                        className={`${inputBase} h-12 pl-11 pr-3.5`}
                      />
                    </div>
                    {fieldErrors.email && (
                      <span className="text-sm text-[#ffb4a2]">
                        {fieldErrors.email[0]}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label
                      htmlFor="ca-company"
                      className="font-display text-sm font-semibold text-white"
                    >
                      Company <span className="font-normal text-white/80">(optional)</span>
                    </label>
                    <div className="relative">
                      <Building2 className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#5c6660]" />
                      <input
                        id="ca-company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Acme Inc."
                        className={`${inputBase} h-12 pl-11 pr-3.5`}
                      />
                    </div>
                    {fieldErrors.company && (
                      <span className="text-sm text-[#ffb4a2]">
                        {fieldErrors.company[0]}
                      </span>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label
                      htmlFor="ca-service"
                      className="font-display text-sm font-semibold text-white"
                    >
                      What do you need? <span className="text-[#ff8a65]">*</span>
                    </label>
                    <CustomSelect
                      name="serviceRequired"
                      ariaLabel="What do you need?"
                      value={formData.serviceRequired}
                      onValueChange={(value) => {
                        setFormData((prev) => ({
                          ...prev,
                          serviceRequired: value,
                        }));
                        if (fieldErrors.serviceRequired) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            serviceRequired: [],
                          }));
                        }
                      }}
                      placeholder="Select service..."
                      options={content ? SERVICE_OPTIONS.map((o) => ({ label: NEW_LABELS[o.label] ?? o.label, value: NEW_LABELS[o.value] ?? o.value })) : SERVICE_OPTIONS}
                      className="[&_button]:h-12 [&_button]:rounded-xl [&_button]:border-transparent [&_button]:bg-white"
                    />
                    {fieldErrors.serviceRequired && (
                      <span className="text-sm text-[#ffb4a2]">
                        {fieldErrors.serviceRequired[0]}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex min-w-0 flex-col gap-1.5">
                  <label
                    htmlFor="ca-message"
                    className="font-display text-sm font-semibold text-white"
                  >
                    What are you working on? <span className="text-[#ff8a65]">*</span>
                  </label>
                  <div className="relative">
                    <MessageCircle className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#7c8780]" />
                    <textarea
                      id="ca-message"
                      name="projectBrief"
                      value={formData.projectBrief}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      className={`${inputBase} min-h-28 resize-none py-3 pl-10 pr-3.5`}
                    />
                  </div>
                  {fieldErrors.projectBrief && (
                    <span className="text-sm text-[#ffb4a2]">
                      {fieldErrors.projectBrief[0]}
                    </span>
                  )}
                </div>

                <ActionButton
                  disabled={loading}
                  className="  flex items-center justify-center gap-2 !py-4 text-lg"
                  isArrow={false}
                  type="submit"

                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </div>
                  ) : (
                    <span>Send Message</span>
                  )}
                </ActionButton>
                <p className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85">
                  <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-lime-bg" strokeWidth={1.8} aria-hidden="true" />
                  <span>
                    Your information will only be used to respond to your enquiry. View our{" "}
                    <Link href="/privacy-policy" className="font-semibold text-white underline underline-offset-4 hover:text-lime-bg">Privacy Policy</Link>.
                  </span>
                </p>
              </form>
            </div>

          </motion.div>
        </motion.div>
      </Container>

      {/* Popup Modal */}
      <AnimatePresence>
        {popup.isOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md rounded-3xl border border-slate-100 bg-white p-6 text-center text-[#0f1f14] shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setPopup({ ...popup, isOpen: false })}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl">
                {popup.success ? (
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#e8f8d2] text-[#2e6f14]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                    <XCircle className="h-8 w-8" />
                  </div>
                )}
              </div>

              <h3 className="mb-2 text-xl font-bold text-[#0f1f14]">
                {popup.success ? "Message Sent!" : "Something Went Wrong"}
              </h3>

              <p className="mb-6 text-sm leading-relaxed text-slate-600">
                {popup.message}
              </p>

              <ActionButton
                type="button"
                isArrow={false}
                className="w-full"
                onClick={() => setPopup({ ...popup, isOpen: false })}
              >
                Close
              </ActionButton>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}