import mongoose, { Schema, Document, Model } from "mongoose";

export interface IContact extends Document {
  name: string;
  email: string;
  serviceRequired: string;
  projectBrief: string;
  createdAt: Date;
}

const ContactSchema: Schema<IContact> = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true },
    serviceRequired: { type: String, required: true },
    projectBrief: { type: String, required: true, maxlength: 2000 },
  },
  { timestamps: true }
);

// Prevent re-compilation errors in serverless/hot-reloading dev environment
const Contact: Model<IContact> =
  mongoose.models.Contact || mongoose.model<IContact>("Contact", ContactSchema);

export default Contact;