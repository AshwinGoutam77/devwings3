import { NextResponse } from "next/server";
import { guardSubmission } from "@/utils/serverGuard";
import { TRAP_FIELD, phoneProblem } from "@/utils/formGuard";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    // 2. Extract text fields
    const projectBrief = (formData.get("projectBrief") as string) || "";
    const solutionType = (formData.get("solutionType") as string) || "";
    const budget = (formData.get("budget") as string) || "";
    const timeline = (formData.get("timeline") as string) || "";
    const fullName = (formData.get("fullName") as string) || "";
    const workEmail = (formData.get("workEmail") as string) || "";
    const phone = (formData.get("phone") as string) || "";

    // 3. Extract uploaded file if present
    const file = formData.get("file") as File | null;

    // Server-side validation
    if (!fullName || !workEmail) {
      return NextResponse.json(
        { success: false, message: "Full Name and Work Email are required fields." },
        { status: 400 }
      );
    }

    const phoneError = phoneProblem(phone);
    if (phoneError) {
      return NextResponse.json({ success: false, message: phoneError }, { status: 400 });
    }

    const guard = await guardSubmission(request, {
      email: workEmail,
      trap: formData.get(TRAP_FIELD),
      openedMs: formData.get("openedMs"),
      text: projectBrief,
    });
    if (!guard.ok) {
      return NextResponse.json({ success: false, message: guard.message }, { status: guard.status });
    }

    // 4. Handle file buffer conversion if attached
    let fileName = "";
    let fileData = "";

    if (file && file.size > 0) {
      fileName = file.name;
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      // Store file as base64 string
      fileData = `data:${file.type};base64,${buffer.toString("base64")}`;
    }

    const [{ default: connectDB }, { default: Estimate }] = await Promise.all([
      import("@/utils/db"),
      import("@/utils/models/Estimate"),
    ]);
    await connectDB();

    // 5. Save document into MongoDB
    const newEstimate = await Estimate.create({
      fullName,
      workEmail,
      phone,
      solutionType,
      budget,
      timeline,
      projectBrief,
      fileName,
      fileData,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Project assessment received and saved successfully.",
        data: newEstimate,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error saving project assessment:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}