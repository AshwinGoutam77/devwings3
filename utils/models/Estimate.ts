import mongoose, { Schema, Document, Model } from "mongoose";

export interface IEstimate extends Document {
  fullName: string;
  workEmail: string;
  phone?: string;
  solutionType?: string;
  budget?: string;
  timeline?: string;
  projectBrief?: string;
  fileName?: string;
  fileData?: string; // Stored as base64 data URL
  createdAt: Date;
  updatedAt: Date;
}

const EstimateSchema: Schema<IEstimate> = new Schema(
  {
    fullName: { type: String, required: true, trim: true },
    workEmail: { type: String, required: true, trim: true },
    phone: { type: String, trim: true, default: "" },
    solutionType: { type: String, trim: true, default: "" },
    budget: { type: String, trim: true, default: "" },
    timeline: { type: String, trim: true, default: "" },
    projectBrief: { type: String, trim: true, default: "" },
    fileName: { type: String, default: "" },
    fileData: { type: String, default: "" },
  },
  { timestamps: true }
);

const Estimate: Model<IEstimate> =
  mongoose.models.Estimate || mongoose.model<IEstimate>("Estimate", EstimateSchema);

export default Estimate;