import mongoose, { Schema, model, models, Document } from "mongoose";

export interface IVariant {
  color: string;
  colorHex: string;
  size: string;
  stock: number;
  sku: string;
}

export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  price: number;
  comparePrice?: number;
  category: string;
  images: string[];
  variants: IVariant[];
  materials: string;
  care: string;
  isPublished: boolean;
  isFeatured: boolean;
  tags: string[];
  averageRating: number;
  reviewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const VariantSchema = new Schema<IVariant>({
  color: { type: String, required: true },
  colorHex: { type: String, default: "#FAF7F2" },
  size: { type: String, required: true },
  stock: { type: Number, default: 0, min: 0 },
  sku: { type: String },
});

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    comparePrice: { type: Number },
    category: { type: String, required: true, enum: ["Tops", "Bags", "Home", "Accessories"] },
    images: [{ type: String }],
    variants: [VariantSchema],
    materials: { type: String, default: "" },
    care: { type: String, default: "" },
    isPublished: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
    tags: [{ type: String }],
    averageRating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ProductSchema.index({ name: "text", description: "text", tags: "text" });
ProductSchema.index({ category: 1, isPublished: 1 });
ProductSchema.index({ isFeatured: 1 });

export const Product = models.Product || model<IProduct>("Product", ProductSchema);
