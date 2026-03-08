import mongoose from "mongoose";

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  excerpt: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  author: { type: String, default: "Admin" },
  date: { type: String, default: () => new Date().toLocaleDateString('vi-VN') },
  views: { type: Number, default: 0 }
}, { timestamps: true });

export const News = mongoose.model("News", newsSchema);
