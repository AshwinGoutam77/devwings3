import { NextResponse } from "next/server";
import { guardSubmission } from "@/utils/serverGuard";
import { TRAP_FIELD, phoneProblem } from "@/utils/formGuard";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
  "image/jpg",
];

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    // 2. Extract input values
    const rawType = ((formData.get("applicationType") as string) || "standard").trim();
    const applicationType = rawType === "general" ? "general" : "standard";

    const fullName = ((formData.get("fullName") as string) || "").trim();
    const email = ((formData.get("email") as string) || "").trim();
    const phone = ((formData.get("phone") as string) || "").trim();
    const position = ((formData.get("position") as string) || "").trim();
    const experience = ((formData.get("experience") as string) || "").trim();
    const portfolioUrl = ((formData.get("portfolioUrl") as string) || "").trim();
    const coverLetter = ((formData.get("coverLetter") as string) || "").trim();

    // 3. Extract uploaded resume/CV file
    const resumeFile = formData.get("resume") as File | null;

    // 4. Input validation
    if (!fullName || !email) {
      return NextResponse.json(
        { success: false, message: "Full Name and Email are required fields." },
        { status: 400 }
      );
    }

    const phoneError = phoneProblem(phone, true);
    if (phoneError) {
      return NextResponse.json({ success: false, message: phoneError }, { status: 400 });
    }

    const guard = await guardSubmission(request, {
      email,
      trap: formData.get(TRAP_FIELD),
      openedMs: formData.get("openedMs"),
      text: coverLetter,
    });
    if (!guard.ok) {
      return NextResponse.json({ success: false, message: guard.message }, { status: guard.status });
    }

    if (!resumeFile || resumeFile.size === 0) {
      return NextResponse.json(
        { success: false, message: "Resume / CV file is required." },
        { status: 400 }
      );
    }

    if (!ACCEPTED_FILE_TYPES.includes(resumeFile.type)) {
      return NextResponse.json(
        { success: false, message: "Invalid resume file format." },
        { status: 400 }
      );
    }

    if (resumeFile.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, message: "Resume file size exceeds the 5MB limit." },
        { status: 400 }
      );
    }

    // Extra fields are mandatory only for standard role applications
    if (applicationType === "standard") {
      if (!position || !experience || !portfolioUrl || !coverLetter) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Position, experience, portfolio URL, and cover letter are required for role applications.",
          },
          { status: 400 }
        );
      }
    }

    // 5. Convert resume file to Base64 string
    const resumeName = resumeFile.name;
    const bytes = await resumeFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const resumeData = `data:${resumeFile.type};base64,${buffer.toString("base64")}`;

    const [{ default: connectDB }, { default: Career }] = await Promise.all([
      import("@/utils/db"),
      import("@/utils/models/Career"),
    ]);
    await connectDB();

    // 6. Save job application to database
    const newApplication = await Career.create({
      applicationType,
      fullName,
      email,
      phone,
      position: applicationType === "general" ? "" : position,
      experience: applicationType === "general" ? "" : experience,
      portfolioUrl: applicationType === "general" ? "" : portfolioUrl,
      coverLetter: applicationType === "general" ? "" : coverLetter,
      resumeName,
      resumeData,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Application submitted successfully.",
        data: newApplication,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Error processing career application:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}