import mongoose, { Schema, Document } from "mongoose";

export interface IOrder extends Document {
  customerName: string;
  customerEmail: string;
  items: {
    modId: mongoose.Types.ObjectId;
    title: string;
    price: number;
    quantity: number;
  }[];
  totalAmount: number;
  paymentMethod: string;
  status: string;
  createdAt: Date;
}

const orderSchema = new Schema<IOrder>({
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  items: [
    {
      modId: { type: Schema.Types.ObjectId, ref: "Mod", required: true },
      title: { type: String, required: true },
      price: { type: Number, required: true },
      quantity: { type: Number, required: true },
    },
  ],
  totalAmount: { type: Number, required: true },
  paymentMethod: { type: String, required: true, enum: ["bank_transfer", "momo", "stripe"] },
  status: { type: String, default: "pending", enum: ["pending", "completed", "failed"] },
  createdAt: { type: Date, default: Date.now },
});

export const Order = mongoose.models.Order || mongoose.model<IOrder>("Order", orderSchema);
