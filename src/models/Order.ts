import mongoose, { Schema, model, models, Document } from "mongoose";

export interface IOrderItem {
  product: mongoose.Types.ObjectId;
  name: string;
  imageUrl: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
}

export interface IShippingAddress {
  name: string;
  email: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
}

export interface IOrder extends Document {
  orderNumber: string;
  items: IOrderItem[];
  shippingAddress: IShippingAddress;
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  paymentMethod: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  orderStatus: "processing" | "confirmed" | "shipped" | "delivered" | "cancelled";
  trackingNumber?: string;
  isGuest: boolean;
  userId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>({
  product: { type: Schema.Types.ObjectId, ref: "Product" },
  name: String,
  imageUrl: String,
  price: Number,
  quantity: Number,
  size: String,
  color: String,
});

const ShippingAddressSchema = new Schema<IShippingAddress>({
  name: String,
  email: String,
  phone: String,
  line1: String,
  city: String,
  state: String,
  pincode: String,
});

const OrderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true },
    items: [OrderItemSchema],
    shippingAddress: ShippingAddressSchema,
    subtotal: { type: Number, required: true },
    shippingCost: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    total: { type: Number, required: true },
    paymentStatus: { type: String, enum: ["pending", "paid", "failed", "refunded"], default: "pending" },
    paymentMethod: { type: String, default: "razorpay" },
    razorpayOrderId: String,
    razorpayPaymentId: String,
    orderStatus: { type: String, enum: ["processing", "confirmed", "shipped", "delivered", "cancelled"], default: "processing" },
    trackingNumber: String,
    isGuest: { type: Boolean, default: true },
    userId: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export const Order = models.Order || model<IOrder>("Order", OrderSchema);
