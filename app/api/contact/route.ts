import { NextResponse } from "next/server";
import { z } from "zod";
import { guardSubmission } from "@/utils/serverGuard";
import { TRAP_FIELD, phoneProblem } from "@/utils/formGuard";

// Zod schema for server-side validation
const contactSchema = z.object({
  name: z.string().min(1, "Name is required."),
  email: z.string().email("Invalid email address."),
  phone: z.string().max(30).optional(),
  company: z.string().max(120).optional(),
  budget: z.string().max(120).optional(),
  timeline: z.string().max(120).optional(),
  serviceRequired: z.string().optional(),
  projectBrief: z.string().optional(),
  page: z.string().default("contact"), // Defaults to 'contact', can be 'home'
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validate request body with Zod
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      const errorMessages = result.error.issues.map((err) => err.message).join(", ");
      return NextResponse.json(
        { success: false, message: errorMessages, errors: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const phoneError = phoneProblem(result.data.phone ?? "");
    if (phoneError) return NextResponse.json({ success: false, message: phoneError }, { status: 400 });

    const guard = await guardSubmission(req, {
      email: result.data.email,
      trap: body[TRAP_FIELD],
      openedMs: body.openedMs,
      text: result.data.projectBrief,
    });
    if (!guard.ok) {
      return NextResponse.json({ success: false, message: guard.message }, { status: guard.status });
    }

    // Loaded only after the checks above, so a wrong form never opens a database connection
    const [{ default: connectDB }, { default: Contact }] = await Promise.all([
      import("@/utils/db"),
      import("@/utils/models/Contact"),
    ]);
    await connectDB();

    const { name, email, phone, company, budget, timeline, serviceRequired, projectBrief, page } = result.data;

    // Safely build the projectBrief string without printing "undefined"
    const metadataLines = [
      phone?.trim() ? `Mobile: ${phone.trim()}` : null,
      company ? `Company/Brand: ${company}` : null,
      budget?.trim() ? `Estimated budget: ${budget.trim()}` : null,
      timeline?.trim() ? `Timeline: ${timeline.trim()}` : null,
      `Page Source: ${page}`,
    ].filter(Boolean);

    const formattedProjectBrief = projectBrief?.trim()
      ? `${metadataLines.join("\n")}\n\nMessage:\n${projectBrief.trim()}`
      : metadataLines.join("\n");

    // Insert document into database with fallbacks in case Mongoose schema requires strings
    const newContact = await Contact.create({
      name,
      email,
      serviceRequired: serviceRequired?.trim() || "Not specified",
      projectBrief: formattedProjectBrief,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been sent successfully!",
        data: newContact,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}