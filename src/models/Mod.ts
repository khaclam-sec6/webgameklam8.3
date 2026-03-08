import mongoose, { Schema, Document } from "mongoose";

export interface IMod extends Document {
  title: string;
  description: string;
  gameName: string;
  version: string;
  imageUrl: string;
  downloadUrl: string;
  category: string;
  author: mongoose.Types.ObjectId;
  features: string[];
  installationGuide?: string;
  ratings: { userId: mongoose.Types.ObjectId; rating: number }[];
  rating: number;
  downloads: number;
  views: number;
  isFeatured: boolean;
  price: number;
  type: "mod" | "game";
  createdAt: Date;
}

const modSchema = new Schema<IMod>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  gameName: { type: String, required: true },
  version: { type: String, required: true },
  imageUrl: { type: String, required: true },
  downloadUrl: { type: String, required: true },
  category: { type: String, required: true },
  author: { type: Schema.Types.ObjectId, ref: "User" },
  features: [{ type: String }],
  installationGuide: { type: String },
  ratings: [
    {
      userId: { type: Schema.Types.ObjectId, ref: "User" },
      rating: { type: Number, min: 1, max: 5 },
    },
  ],
  rating: { type: Number, default: 5 },
  downloads: { type: Number, default: 0 },
  views: { type: Number, default: 0 },
  isFeatured: { type: Boolean, default: false },
  price: { type: Number, default: 0 },
  type: { type: String, enum: ["mod", "game"], default: "mod" },
  createdAt: { type: Date, default: Date.now },
});

export const Mod = mongoose.models.Mod || mongoose.model<IMod>("Mod", modSchema);
