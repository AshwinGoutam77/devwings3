import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICareer extends Document {
  applicationType?: "standard" | "general";
  fullName: string;
  email: string;
  phone?: string;
  position?: string;
  experience?: string;
  portfolioUrl?: string;
  coverLetter?: string;
  resumeName?: string;
  resumeData?: string;
}

const CareerSchema = new Schema<ICareer>(
  {
    applicationType: {
      type: String,
      enum: ["standard", "general"],
      default: "standard",
    },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    position: { type: String, default: "" },
    experience: { type: String, default: "" },
    portfolioUrl: { type: String, default: "" },
    coverLetter: { type: String, default: "" },
    resumeName: { type: String, default: "" },
    resumeData: { type: String, default: "" },
  },
  { timestamps: true }
);

const Career: Model<ICareer> =
  mongoose.models.Career || mongoose.model<ICareer>("Career", CareerSchema);

export default Career;