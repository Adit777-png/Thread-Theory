import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Order } from "@/models/Order";
import crypto from "crypto";

// ── POST /api/orders ── Create order + Razorpay order ────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { items, shippingAddress, subtotal, shippingCost, tax, total, isGuest, userId } = body;

    if (!items?.length || !shippingAddress) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Attempt Razorpay order creation (only if key is set)
    let razorpayOrderId: string | undefined;
    if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
      try {
        const Razorpay = (await import("razorpay")).default;
        const razorpay = new Razorpay({
          key_id: process.env.RAZORPAY_KEY_ID,
          key_secret: process.env.RAZORPAY_KEY_SECRET,
        });
        const rzOrder = await razorpay.orders.create({
          amount: Math.round(total * 100), // paise
          currency: "INR",
          receipt: `tt_${Date.now()}`,
        });
        razorpayOrderId = rzOrder.id;
      } catch (rzErr) {
        console.error("[Razorpay]", rzErr);
        // Non-fatal — continue creating order without payment reference
      }
    }

    await connectDB();

    const orderNumber = `TT${Date.now()}`;
    const order = await Order.create({
      orderNumber,
      items,
      shippingAddress,
      subtotal,
      shippingCost,
      tax,
      total,
      razorpayOrderId,
      isGuest: isGuest ?? true,
      userId: userId ?? undefined,
    });

    return NextResponse.json({ order, razorpayOrderId }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/orders]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// ── GET /api/orders (admin) ───────────────────────────────────────────────
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") ?? "1");
    const limit = 20;
    const status = searchParams.get("status");

    const filter = status ? { orderStatus: status } : {};
    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    const total = await Order.countDocuments(filter);
    return NextResponse.json({ orders, total, page });
  } catch (err) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
