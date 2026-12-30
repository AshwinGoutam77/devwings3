"use client";
import { CustomSelect } from "../components/custom-select";

import React, { useRef, useState } from "react";
import { AlertCircle, Bot, CalendarDays, Check, CheckCircle2, CloudUpload, Code2, Database, Loader2, Lock, MoreHorizontal, PenTool, ShoppingCart, TrendingUp, Users, Workflow, X } from "lucide-react";
import { z } from "zod";
import Link from "next/link";
import Container from "../components/Container";
import { ActionButton } from "../components/ui/Button";
import { useFormTrap } from "../components/FormTrap";
import { emailProblem, phoneProblem } from "@/utils/formGuard";

/* ---------------- Data ---------------- */

const solutions = [
    { label: "Product Development", icon: Code2 },
    { label: "AI & Automation", icon: Bot },
    { label: "Ecommerce", icon: ShoppingCart },
    { label: "UX & Design", icon: PenTool },
    { label: "SEO & Growth", icon: TrendingUp },
    { label: "Infrastructure & Integrations", icon: Workflow },
    { label: "Consulting & Strategy", icon: Users },
    { label: "Other", icon: MoreHorizontal },
];

const budgets = [
    "Not Sure Yet",
    "Less than $5,000",
    "$5,000 – $20,000",
    "$20,000 – $50,000",
    "$50,000 – $100,000",
    "$100,000+",
];

const timelines = [
    "Not Sure Yet",
    "Less than 1 Month",
    "1 – 3 Months",
    "3 – 6 Months",
    "6+ Months",
];

const BRIEF_MAX = 1000;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-powerpoint",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "image/jpeg",
    "image/png",
];

// Zod Schema Validation (Making budget, timeline, phone, and company optional)
const assessmentSchema = z.object({
    projectBrief: z.string().trim().min(1, "Please tell us about your project."),
    selectedSolutions: z.array(z.string()).min(1, "Please select at least one area you need help with."),
    otherSolution: z.string(),
    selectedBudget: z.string().optional(),
    selectedTimeline: z.string().optional(),
    fullName: z.string().trim().min(1, "Full name is required."),
    workEmail: z.string().superRefine((value, ctx) => {
        const message = emailProblem(value);
        if (message) ctx.addIssue({ code: "custom", message });
    }),
    phone: z.string().superRefine((value, ctx) => {
        const message = phoneProblem(value);
        if (message) ctx.addIssue({ code: "custom", message });
    }),
    company: z.string().optional(),
}).refine((v) => !v.selectedSolutions.includes("Other") || v.otherSolution.trim() !== "", {
    path: ["otherSolution"],
    message: "Please tell us what else you need.",
});

const inputBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-gray-500 focus:ring-[3px]";
const inputOk = "border-gray-300 focus:border-primary focus:ring-primary/15";
const inputBad = "border-red-500 focus:border-red-600 focus:ring-red-200";

/* ---------------- Small building blocks ---------------- */

function SectionHeader({
    number,
    title,
    sublabel,
    required = false,
}: {
    number: string;
    title: string;
    sublabel: string;
    required?: boolean;
}) {
    return (
        <div className="mb-5 flex items-center gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-lg font-semibold text-primary">
                {number}
            </span>
            <div>
                <h3 className="text-lg font-bold leading-tight text-ink">{title}{required && <span className="ml-1 text-red-600" aria-hidden="true">*</span>}</h3>
                <p className="mt-1 text-sm leading-tight text-muted">{sublabel}</p>
            </div>
        </div>
    );
}

const Tick = () => (
    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-primary text-white">
        <Check className="h-3 w-3" strokeWidth={3} />
    </span>
);

function Chip({
    selected,
    onClick,
    icon: Icon,
    children,
}: {
    selected: boolean;
    onClick: () => void;
    icon: React.ElementType;
    children: React.ReactNode;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={selected}
            className={`flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium leading-tight transition-all ${selected
                ? "border-primary bg-primary/10 text-gray-900 shadow-sm"
                : "border-gray-200 bg-white text-gray-800 hover:shadow-[0_14px_28px_-18px_rgba(16,36,26,0.45)]"
                }`}
        >
            <Icon className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.8} />
            <span className="flex-1">{children}</span>
            {selected && <Tick />}
        </button>
    );
}

function OptionSelectGroup({
    icon: Icon,
    heading,
    placeholder,
    options,
    value,
    onChange,
    error,
}: {
    icon: React.ElementType;
    heading: string;
    placeholder: string;
    options: string[];
    value: string;
    onChange: (v: string) => void;
    error?: string;
}) {
    return (
        <div>
            <p className="mb-2 flex items-center gap-2.5 text-sm font-medium text-gray-800">
                <Icon className="h-5 w-5 text-primary" strokeWidth={1.6} />
                <span>{heading}</span>
            </p>

            <CustomSelect
                ariaLabel={heading}
                placeholder={placeholder}
                value={value}
                onValueChange={onChange}
                invalid={!!error}
                options={options.map((o) => ({ label: o, value: o }))}
                triggerClassName="h-12 rounded-xl text-[15px] font-normal"
            />

            {error && (
                <div className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{error}</span>
                </div>
            )}
        </div>
    );
}

function Field({
    label,
    required,
    error,
    innerRef,
    className = "",
    children,
}: {
    label: string;
    required?: boolean;
    error?: string;
    innerRef?: React.RefObject<HTMLDivElement | null>;
    className?: string;
    children: React.ReactNode;
}) {
    const [main, optional] = label.split(" (");
    return (
        <div ref={innerRef} className={`flex scroll-mt-24 flex-col gap-1.5 ${className}`}>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
                <span>{main}
                {required && <span className="ml-0.5 text-red-600" aria-hidden="true">*</span>}
                {optional && <span className="font-normal text-muted"> ({optional}</span>}</span>
                {children}
            </label>
            {error && (
                <div className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{error}</span>
                </div>
            )}
        </div>
    );
}

/* ---------------- Form ---------------- */

export default function ProjectAssessmentForm() {
    const trap = useFormTrap();
    const [projectBrief, setProjectBrief] = useState("");
    const [selectedSolutions, setSelectedSolutions] = useState<string[]>([]);
    // free-text detail shown when "Other" is picked
    const [otherSolution, setOtherSolution] = useState("");
    const [selectedBudget, setSelectedBudget] = useState("");
    const [selectedTimeline, setSelectedTimeline] = useState("");
    const [fullName, setFullName] = useState("");
    const [workEmail, setWorkEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [company, setCompany] = useState("");
    const [file, setFile] = useState<File | null>(null);

    const [isDragging, setIsDragging] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [feedback, setFeedback] = useState<{
        type: "success" | "error";
        message: string;
    } | null>(null);

    // Refs for smooth auto-scrolling to errors
    const briefRef = useRef<HTMLDivElement>(null);
    const solutionsRef = useRef<HTMLDivElement>(null);
    const budgetRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<HTMLDivElement>(null);
    const fullNameRef = useRef<HTMLDivElement>(null);
    const workEmailRef = useRef<HTMLDivElement>(null);
    const phoneRef = useRef<HTMLDivElement>(null);
    const companyRef = useRef<HTMLDivElement>(null);
    const fileRef = useRef<HTMLDivElement>(null);

    const toggleSolution = (label: string) => {
        setSelectedSolutions((prev) =>
            prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label]
        );
        if (errors.selectedSolutions) {
            setErrors((prev) => ({ ...prev, selectedSolutions: "" }));
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            if (!ACCEPTED_FILE_TYPES.includes(selectedFile.type)) {
                setErrors((prev) => ({ ...prev, file: "Invalid file format. Accepted formats: PDF, DOC, DOCX, PPT, PPTX, JPG, PNG." }));
                setFile(null);
                return;
            }
            if (selectedFile.size > MAX_FILE_SIZE) {
                setErrors((prev) => ({ ...prev, file: "File size exceeds the 5MB limit." }));
                setFile(null);
                return;
            }
            setErrors((prev) => ({ ...prev, file: "" }));
            setFile(selectedFile);
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const droppedFile = e.dataTransfer.files[0];
            if (!ACCEPTED_FILE_TYPES.includes(droppedFile.type)) {
                setErrors((prev) => ({ ...prev, file: "Invalid file format." }));
                return;
            }
            if (droppedFile.size > MAX_FILE_SIZE) {
                setErrors((prev) => ({ ...prev, file: "File size exceeds the 5MB limit." }));
                return;
            }
            setErrors((prev) => ({ ...prev, file: "" }));
            setFile(droppedFile);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFeedback(null);
        setErrors({});

        const formDataPayload = {
            projectBrief,
            selectedSolutions,
            otherSolution,
            selectedBudget,
            selectedTimeline,
            fullName,
            workEmail,
            phone,
            company,
        };

        const result = assessmentSchema.safeParse(formDataPayload);

        if (!result.success) {
            const newErrors: Record<string, string> = {};
            result.error.issues.forEach((err) => {
                if (err.path[0]) {
                    newErrors[err.path[0] as string] = err.message;
                }
            });
            setErrors(newErrors);

            setTimeout(() => {
                let targetRef = null;
                if (newErrors.projectBrief) targetRef = briefRef.current;
                else if (newErrors.selectedSolutions || newErrors.otherSolution) targetRef = solutionsRef.current;
                else if (newErrors.selectedBudget) targetRef = budgetRef.current;
                else if (newErrors.selectedTimeline) targetRef = timelineRef.current;
                else if (newErrors.fullName) targetRef = fullNameRef.current;
                else if (newErrors.workEmail) targetRef = workEmailRef.current;
                else if (newErrors.phone) targetRef = phoneRef.current;
                else if (newErrors.company) targetRef = companyRef.current;

                targetRef?.scrollIntoView({ behavior: "smooth", block: "center" });
            }, 100);

            return;
        }

        setIsSubmitting(true);

        try {
            const formData = new FormData();
            formData.append("projectBrief", projectBrief);
            formData.append(
                "solutionType",
                selectedSolutions
                    .map((s) => (s === "Other" && otherSolution.trim() ? `Other: ${otherSolution.trim()}` : s))
                    .join(", ")
            );
            formData.append("budget", selectedBudget);
            formData.append("timeline", selectedTimeline);
            formData.append("fullName", fullName);
            formData.append("workEmail", workEmail);
            formData.append("phone", phone);
            formData.append("company", company);
            if (file) formData.append("file", file);
            Object.entries(trap.values()).forEach(([key, value]) => formData.append(key, String(value)));

            const response = await fetch("/api/project-assessment", {
                method: "POST",
                body: formData,
            });
            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to submit assessment. Please try again.");
            }

            setFeedback({
                type: "success",
                message: "We've received your request and will respond within one business day.",
            });

            setProjectBrief("");
            setSelectedSolutions([]);
            setOtherSolution("");
            setSelectedBudget("");
            setSelectedTimeline("");
            setFullName("");
            setWorkEmail("");
            setPhone("");
            setCompany("");
            setFile(null);
        } catch (error: any) {
            setFeedback({ type: "error", message: error.message || "Something went wrong." });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <form
                onSubmit={handleSubmit}
                noValidate
                className="relative z-10 -mt-16 pb-10 md:-mt-24"
            >
                {trap.field}
                <Container><div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-[0_20px_60px_rgba(15,40,90,0.10)] sm:p-8">
                    {/* 01 PROJECT OVERVIEW */}
                    <section ref={briefRef} className="scroll-mt-24">
                        <SectionHeader
                            number="01"
                            title="Project Overview"
                            required
                            sublabel="What are you looking to build? Tell us about your project, goals, requirements or challenges."
                        />
                        <textarea
                            rows={4}
                            maxLength={BRIEF_MAX}
                            aria-label="Project overview"
                            aria-invalid={Boolean(errors.projectBrief)}
                            value={projectBrief}
                            onChange={(e) => {
                                setProjectBrief(e.target.value);
                                if (errors.projectBrief) setErrors((prev) => ({ ...prev, projectBrief: "" }));
                            }}
                            className={`${inputBase} ${errors.projectBrief ? inputBad : inputOk} min-h-24 resize-y bg-gray-50/50 text-gray-700`}
                            placeholder="Describe your project, goals, requirements or challenges. Include what you're trying to achieve, any important features or existing systems involved."
                        />
                        <div className="mt-1 flex items-center justify-between">
                            {errors.projectBrief ? (
                                <p className="flex items-center gap-1.5 text-sm font-medium text-red-600">
                                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                    <span>{errors.projectBrief}</span>
                                </p>
                            ) : <span />}
                            <p className="text-right text-xs text-muted">
                                {projectBrief.length} / {BRIEF_MAX.toLocaleString()}
                            </p>
                        </div>
                    </section>

                    {/* 02 WHAT DO YOU NEED */}
                    <section ref={solutionsRef} className="mt-6 border-t border-gray-100 pt-6 scroll-mt-24">
                        <SectionHeader
                            number="02"
                            title="What Do You Need?"
                            required
                            sublabel="Select one or more areas you'd like us to help with."
                        />
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {solutions.map(({ label, icon }) => (
                                <Chip
                                    key={label}
                                    icon={icon}
                                    selected={selectedSolutions.includes(label)}
                                    onClick={() => toggleSolution(label)}
                                >
                                    {label}
                                </Chip>
                            ))}
                        </div>
                        {selectedSolutions.includes("Other") && (
                            <div className="mt-3">
                                <label htmlFor="other-solution" className="mb-1.5 block text-sm font-medium text-ink">What else do you need? <span className="text-red-600" aria-hidden="true">*</span></label>
                                <input
                                    id="other-solution"
                                    type="text"
                                    value={otherSolution}
                                    onChange={(e) => {
                                        setOtherSolution(e.target.value);
                                        if (errors.otherSolution) setErrors((prev) => ({ ...prev, otherSolution: "" }));
                                    }}
                                    maxLength={200}
                                    aria-invalid={Boolean(errors.otherSolution)}
                                    placeholder="Tell us what else you need help with"
                                    className={`${inputBase} ${errors.otherSolution ? inputBad : inputOk}`}
                                    autoFocus
                                />
                                {errors.otherSolution && (
                                    <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-600">
                                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                        <span>{errors.otherSolution}</span>
                                    </p>
                                )}
                            </div>
                        )}
                        {errors.selectedSolutions && (
                            <div className="mt-2 flex items-center gap-1.5 text-sm font-medium text-red-600">
                                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                <span>{errors.selectedSolutions}</span>
                            </div>
                        )}
                    </section>

                    {/* 03 BUDGET & TIMELINE (Optional) */}
                    <section className="mt-6 border-t border-gray-100 pt-6">
                        <SectionHeader
                            number="03"
                            title="Budget & Timeline (Optional)"
                            sublabel="Help us understand your expected investment and timeline. This gives us a better sense of scope and the right approach."
                        />
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-0">
                            <div ref={budgetRef} className="lg:pr-8 scroll-mt-24">
                                <OptionSelectGroup
                                    icon={Database}
                                    heading="Estimated Budget (USD)"
                                    placeholder="Select a range"
                                    options={budgets}
                                    value={selectedBudget}
                                    onChange={(v) => {
                                        setSelectedBudget(v);
                                        if (errors.selectedBudget) setErrors((prev) => ({ ...prev, selectedBudget: "" }));
                                    }}
                                    error={errors.selectedBudget}
                                />
                            </div>
                            <div ref={timelineRef} className="lg:border-l lg:border-gray-100 lg:pl-8 scroll-mt-24">
                                <OptionSelectGroup
                                    icon={CalendarDays}
                                    heading="Expected Timeline"
                                    placeholder="Select a timeline"
                                    options={timelines}
                                    value={selectedTimeline}
                                    onChange={(v) => {
                                        setSelectedTimeline(v);
                                        if (errors.selectedTimeline) setErrors((prev) => ({ ...prev, selectedTimeline: "" }));
                                    }}
                                    error={errors.selectedTimeline}
                                />
                            </div>
                        </div>
                    </section>

                    {/* 04 YOUR DETAILS */}
                    <section className="mt-6 border-t border-gray-100 pt-6">
                        <SectionHeader
                            number="04"
                            title="Your Details"
                            sublabel="Share your contact details so our team can get in touch with you."
                        />

                        <div className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
                            <Field label="Full Name" required error={errors.fullName} innerRef={fullNameRef}>
                                <input
                                    type="text"
                                    value={fullName}
                                    onChange={(e) => {
                                        setFullName(e.target.value);
                                        if (errors.fullName) setErrors({ ...errors, fullName: "" });
                                    }}
                                    placeholder="Your full name"
                                    className={`${inputBase} ${errors.fullName ? inputBad : inputOk}`}
                                />
                            </Field>

                            <Field label="Work Email" required error={errors.workEmail} innerRef={workEmailRef}>
                                <input
                                    type="email"
                                    value={workEmail}
                                    onChange={(e) => {
                                        setWorkEmail(e.target.value);
                                        if (errors.workEmail) setErrors({ ...errors, workEmail: "" });
                                    }}
                                    placeholder="you@company.com"
                                    className={`${inputBase} ${errors.workEmail ? inputBad : inputOk}`}
                                />
                            </Field>

                            <Field label="Phone / WhatsApp (Optional)" error={errors.phone} innerRef={phoneRef}>
                                <input
                                    type="tel"
                                    value={phone}
                                    maxLength={20}
                                    autoComplete="tel"
                                    onChange={(e) => {
                                        setPhone(e.target.value);
                                        if (errors.phone) setErrors({ ...errors, phone: "" });
                                    }}
                                    placeholder="+91 98765 43210"
                                    className={`${inputBase} ${errors.phone ? inputBad : inputOk}`}
                                />
                            </Field>

                            <Field label="Company / Website (Optional)" error={errors.company} innerRef={companyRef}>
                                <input
                                    type="text"
                                    value={company}
                                    onChange={(e) => {
                                        setCompany(e.target.value);
                                        if (errors.company) setErrors({ ...errors, company: "" });
                                    }}
                                    placeholder="Your company name or website"
                                    className={`${inputBase} ${errors.company ? inputBad : inputOk}`}
                                />
                            </Field>
                        </div>

                        {/* Supporting documents */}

                    </section>
                    <section className="mt-6 border-t border-gray-100 pt-6">
                        <SectionHeader number="05" title="Supporting Documents (Optional)"
                            sublabel="Have a project brief, reference document or existing specification?" />
                        <div ref={fileRef} className="mt-5 scroll-mt-24">
                            <label
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                className={`block cursor-pointer rounded-xl p-4 border border-dashed transition-colors ${isDragging
                                    ? "border-primary bg-primary/5"
                                    : "border-gray-300 bg-gray-50/60"
                                    }`}
                            >
                                <input
                                    type="file"
                                    className="hidden"
                                    onChange={handleFileChange}
                                    accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.png"
                                />
                                <div className={`flex items-center gap-5 ${file ? "w-fit p-4 rounded-xl border border-black/10 bg-primary/10" : ""}`}>
                                    <div className="flex items-center gap-4 ">
                                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                                            <CloudUpload className="h-[22px] w-[22px]" strokeWidth={1.8} />
                                        </span>
                                        <div>
                                            <p className="text-sm font-bold text-gray-900">
                                                {file ? (
                                                    file.name
                                                ) : (
                                                    <>
                                                        Drag & drop files here or click to browse.
                                                    </>
                                                )}
                                            </p>
                                            <p className="mt-0.5 text-xs leading-snug text-muted">
                                                Maximum 5 MB per file. PDF, DOC, DOCX, PPT, PPTX, JPG and PNG.

                                            </p>
                                        </div>
                                    </div>
                                    {file && (
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setFile(null);
                                            }}
                                            className="p-2 text-red-600 hover:text-red-400"
                                            aria-label="Remove file"
                                        >
                                            <X className="h-5 w-5" />
                                        </button>
                                    )}
                                </div>
                            </label>
                            {errors.file && (
                                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-red-600">
                                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                    <span>{errors.file}</span>
                                </p>
                            )}
                        </div>

                    </section>

                    {/* SUBMIT AREA */}
                    <div className="mt-6 flex flex-col gap-4 border-t border-gray-100 pt-6 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex items-center gap-3">
                            <Lock className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.6} />
                            <p className="text-xs text-body sm:text-sm">
                                Your information stays confidential and will only be used to review and respond to your project enquiry.{" "}
                                <Link href="/privacy-policy" className="font-semibold text-primary underline underline-offset-4">Privacy Policy</Link>
                            </p>
                        </div>

                        <ActionButton
                            isArrow={false}
                            size="sm"
                            type="submit"
                            disabled={isSubmitting}
                            className="flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full sm:w-auto"
                        >
                            {isSubmitting ? (
                                <div className="flex items-center gap-2">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    <span>Submitting...</span>
                                </div>
                            ) : (
                                <>
                                    Submit Project Assessment
                                </>
                            )}
                        </ActionButton>
                    </div>

                    {feedback && feedback.type === "error" && (
                        <div className="mt-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
                            <AlertCircle className="h-5 w-5 shrink-0" />
                            <span>{feedback.message}</span>
                        </div>
                    )}
                </div></Container>
            </form>

            {/* SUCCESS MODAL */}
            {feedback && feedback.type === "success" && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                    <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl md:p-8">
                        <button
                            onClick={() => setFeedback(null)}
                            className="absolute right-4 top-4 p-1 text-gray-400 hover:text-body"
                            aria-label="Close"
                        >
                            <X className="h-5 w-5" />
                        </button>
                        <div className="flex flex-col items-center text-center">
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
                                <CheckCircle2 className="h-10 w-10 text-primary" />
                            </div>
                            <h3 className="mb-2 text-xl font-bold text-gray-900 md:text-2xl">
                                Assessment Requested!
                            </h3>
                            <p className="mb-6 text-sm leading-relaxed text-body md:text-base">
                                {feedback.message}
                            </p>
                            <ActionButton
                                type="button"
                                isArrow={false}
                                onClick={() => setFeedback(null)}
                                className="w-full cursor-pointer py-3"
                            >
                                Got it
                            </ActionButton>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}