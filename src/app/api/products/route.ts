import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Product } from "@/models/Product";

// ── GET /api/products ──────────────────────────────────────────────────────
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const sort = searchParams.get("sort") ?? "newest";
    const search = searchParams.get("search");
    const page = parseInt(searchParams.get("page") ?? "1");
    const limit = parseInt(searchParams.get("limit") ?? "12");

    const db = await connectDB();

    // If DB not connected yet, return mock data so UI isn't blocked
    if (!db) {
      return NextResponse.json({ products: MOCK_PRODUCTS, total: MOCK_PRODUCTS.length, page: 1 });
    }

    const filter: Record<string, unknown> = { isPublished: true };
    if (category && category !== "all") filter.category = category;
    if (search) filter.$text = { $search: search };

    const sortMap: Record<string, Record<string, 1 | -1>> = {
      newest: { createdAt: -1 },
      "price-asc": { price: 1 },
      "price-desc": { price: -1 },
      featured: { isFeatured: -1 },
    };

    const products = await Product.find(filter)
      .sort(sortMap[sort] ?? sortMap.newest)
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    const total = await Product.countDocuments(filter);

    return NextResponse.json({ products, total, page });
  } catch (err) {
    console.error("[GET /api/products]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ── POST /api/products (admin only) ───────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    // TODO: verify admin session via NextAuth

    const product = await Product.create(body);
    return NextResponse.json({ product }, { status: 201 });
  } catch (err: any) {
    if (err.code === 11000) {
      return NextResponse.json({ error: "Slug already exists" }, { status: 409 });
    }
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ── Mock fallback (used before DB is connected) ───────────────────────────
const MOCK_PRODUCTS = [
  { _id: "p_1", name: "Sage Dream Crop Top", price: 2499, category: "Tops", images: ["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop"], isNew: true, slug: "sage-dream-crop-top" },
  { _id: "p_2", name: "Artisan Linen Tote", price: 3200, category: "Bags", images: ["https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop"], slug: "artisan-linen-tote" },
  { _id: "p_3", name: "Chunky Knit Blanket", price: 5999, category: "Home", images: ["https://images.unsplash.com/photo-1580136608260-4ebf15fac612?q=80&w=800&auto=format&fit=crop"], slug: "chunky-knit-blanket" },
  { _id: "p_4", name: "Boho Bucket Hat", price: 1800, category: "Accessories", images: ["https://images.unsplash.com/photo-1575428652377-a2d80b2273fd?q=80&w=800&auto=format&fit=crop"], isNew: true, slug: "boho-bucket-hat" },
  { _id: "p_5", name: "Ivory Shell Cami", price: 2199, category: "Tops", images: ["https://images.unsplash.com/photo-1551163943-3f6a855d1153?q=80&w=800&auto=format&fit=crop"], slug: "ivory-shell-cami" },
  { _id: "p_6", name: "Terracotta Market Bag", price: 2800, category: "Bags", images: ["https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=800&auto=format&fit=crop"], slug: "terracotta-market-bag" },
  { _id: "p_7", name: "Woven Wall Hanging", price: 4200, category: "Home", images: ["https://images.unsplash.com/photo-1615886753866-979e04c3fd35?q=80&w=800&auto=format&fit=crop"], isNew: true, slug: "woven-wall-hanging" },
  { _id: "p_8", name: "Fringe Crossbody", price: 3500, category: "Bags", images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop"], slug: "fringe-crossbody" },
];
