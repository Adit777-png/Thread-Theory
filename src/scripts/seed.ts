/**
 * Thread Theory — Database Seed Script
 * Run: npx tsx src/scripts/seed.ts
 * Requires MONGODB_URI to be set in .env
 */

import { config } from "dotenv";
config({ path: ".env" });

import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("❌  MONGODB_URI not set in .env");
  process.exit(1);
}

// Inline schema (avoids module resolution issues in standalone script)
const ProductSchema = new mongoose.Schema({
  name: String, slug: { type: String, unique: true },
  description: String, price: Number, comparePrice: Number,
  category: String, images: [String], variants: [{
    color: String, colorHex: String, size: String, stock: Number, sku: String,
  }],
  materials: String, care: String,
  isPublished: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  tags: [String], averageRating: Number, reviewCount: Number,
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);

const PRODUCTS = [
  {
    name: "Sage Dream Crop Top", slug: "sage-dream-crop-top", price: 2499, comparePrice: 2999,
    category: "Tops", isFeatured: true, isPublished: true, averageRating: 4.9, reviewCount: 24,
    images: ["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1400&auto=format&fit=crop"],
    variants: [
      { color: "Sage", colorHex: "#9EB09E", size: "XS", stock: 3 },
      { color: "Sage", colorHex: "#9EB09E", size: "S", stock: 5 },
      { color: "Sage", colorHex: "#9EB09E", size: "M", stock: 4 },
      { color: "Sage", colorHex: "#9EB09E", size: "L", stock: 2 },
      { color: "Cream", colorHex: "#FAF7F2", size: "S", stock: 4 },
      { color: "Cream", colorHex: "#FAF7F2", size: "M", stock: 3 },
    ],
    description: "A handcrafted crochet crop top in soothing sage green. Made with 100% organic cotton yarn.",
    materials: "100% Organic Cotton Yarn. Natural dyes. Zero synthetic fibres.",
    care: "Hand wash cold. Lay flat to dry. Do not bleach.",
    tags: ["tops", "summer", "organic", "featured", "new"],
  },
  {
    name: "Artisan Linen Tote", slug: "artisan-linen-tote", price: 3200, comparePrice: 3800,
    category: "Bags", isFeatured: true, isPublished: true, averageRating: 5.0, reviewCount: 18,
    images: ["https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=1400&auto=format&fit=crop"],
    variants: [
      { color: "Natural", colorHex: "#D4C5A9", size: "One Size", stock: 8 },
      { color: "Taupe", colorHex: "#8B6F61", size: "One Size", stock: 5 },
    ],
    description: "A spacious handwoven tote crafted from organic cotton and linen. Features reinforced handles and an inner pocket.",
    materials: "60% Organic Cotton, 40% Linen. Natural dye colours.",
    care: "Spot clean. Air dry. Shape while damp.",
    tags: ["bags", "tote", "organic", "featured"],
  },
  {
    name: "Chunky Knit Blanket", slug: "chunky-knit-blanket", price: 5999, comparePrice: 7500,
    category: "Home", isFeatured: true, isPublished: true, averageRating: 4.8, reviewCount: 31,
    images: ["https://images.unsplash.com/photo-1580136608260-4ebf15fac612?q=80&w=1400&auto=format&fit=crop"],
    variants: [
      { color: "Cream", colorHex: "#FAF7F2", size: "One Size", stock: 6 },
      { color: "Taupe", colorHex: "#8B6F61", size: "One Size", stock: 4 },
    ],
    description: "A luxuriously chunky hand-knit throw blanket. Takes 15 hours to complete. A forever piece.",
    materials: "100% Merino Wool. No synthetic blends.",
    care: "Dry clean only or hand wash in cold water with wool detergent.",
    tags: ["home", "blanket", "merino", "featured"],
  },
  {
    name: "Boho Bucket Hat", slug: "boho-bucket-hat", price: 1800, comparePrice: 2200,
    category: "Accessories", isFeatured: false, isPublished: true, averageRating: 4.7, reviewCount: 12,
    images: ["https://images.unsplash.com/photo-1575428652377-a2d80b2273fd?q=80&w=1400&auto=format&fit=crop"],
    variants: [
      { color: "Cream", colorHex: "#FAF7F2", size: "S/M", stock: 7 },
      { color: "Cream", colorHex: "#FAF7F2", size: "L/XL", stock: 5 },
    ],
    description: "A handcrafted bucket hat in classic cream. Adjustable drawstring. UPF 40+ protection.",
    materials: "100% Cotton Crochet yarn with natural dye.",
    care: "Hand wash cold. Air dry in shade.",
    tags: ["accessories", "hat", "summer", "new"],
  },
  {
    name: "Ivory Shell Cami", slug: "ivory-shell-cami", price: 2199, comparePrice: 2700,
    category: "Tops", isFeatured: false, isPublished: true, averageRating: 4.6, reviewCount: 9,
    images: ["https://images.unsplash.com/photo-1551163943-3f6a855d1153?q=80&w=1400&auto=format&fit=crop"],
    variants: [
      { color: "Ivory", colorHex: "#FFFFF0", size: "XS", stock: 3 },
      { color: "Ivory", colorHex: "#FFFFF0", size: "S", stock: 4 },
      { color: "Ivory", colorHex: "#FFFFF0", size: "M", stock: 3 },
    ],
    description: "A delicate shell-stitch cami with adjustable ties. Perfect layered over shorts or a midi skirt.",
    materials: "100% Organic Cotton. Ivory natural dye.",
    care: "Hand wash cold. Lay flat to dry.",
    tags: ["tops", "cami", "summer", "organic"],
  },
  {
    name: "Terracotta Market Bag", slug: "terracotta-market-bag", price: 2800, comparePrice: 3300,
    category: "Bags", isFeatured: false, isPublished: true, averageRating: 4.9, reviewCount: 22,
    images: ["https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=1400&auto=format&fit=crop"],
    variants: [{ color: "Terracotta", colorHex: "#C17C6A", size: "One Size", stock: 10 }],
    description: "A bold terracotta open-weave market bag. Expandable for groceries, beach trips, or farmers markets.",
    materials: "Recycled cotton blend. Natural terracotta dye.",
    care: "Machine wash cold on gentle cycle. Air dry.",
    tags: ["bags", "market", "sustainable"],
  },
  {
    name: "Woven Wall Hanging", slug: "woven-wall-hanging", price: 4200, comparePrice: 5000,
    category: "Home", isFeatured: false, isPublished: true, averageRating: 5.0, reviewCount: 7,
    images: ["https://images.unsplash.com/photo-1615886753866-979e04c3fd35?q=80&w=1400&auto=format&fit=crop"],
    variants: [{ color: "Natural", colorHex: "#D4C5A9", size: "One Size", stock: 4 }],
    description: "A handwoven macramé wall hanging with fringe details. Driftwood hanging rod included.",
    materials: "Unbleached cotton macramé cord. Reclaimed driftwood.",
    care: "Spot clean only. Avoid direct sunlight.",
    tags: ["home", "wall-art", "macrame", "new"],
  },
  {
    name: "Fringe Crossbody", slug: "fringe-crossbody", price: 3500, comparePrice: 4200,
    category: "Bags", isFeatured: false, isPublished: true, averageRating: 4.8, reviewCount: 16,
    images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1400&auto=format&fit=crop"],
    variants: [
      { color: "Natural", colorHex: "#D4C5A9", size: "One Size", stock: 6 },
      { color: "Mocha", colorHex: "#5C4033", size: "One Size", stock: 4 },
    ],
    description: "A boho fringe crossbody bag with an adjustable strap and magnetic closure. Fits your essentials.",
    materials: "100% Cotton yarn with leather-look magnetic clasp.",
    care: "Spot clean. Air dry. Keep away from moisture.",
    tags: ["bags", "crossbody", "boho"],
  },
];

async function seed() {
  await mongoose.connect(MONGODB_URI!);
  console.log("✅  Connected to MongoDB");

  await Product.deleteMany({});
  console.log("🗑️   Cleared existing products");

  const inserted = await Product.insertMany(PRODUCTS);
  console.log(`🌱  Seeded ${inserted.length} products`);

  await mongoose.disconnect();
  console.log("👋  Disconnected. Done!");
}

seed().catch(err => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
