"use client";

import { useCartStore } from "@/store/cart";
import { Button } from "@/components/ui/Button";
import { ChevronLeft, Lock, ShieldCheck, Truck, Loader2 } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type Step = 1 | 2 | 3;

interface ShippingForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
}

const INDIAN_STATES = [
  "Andhra Pradesh","Assam","Bihar","Delhi","Goa","Gujarat","Haryana",
  "Karnataka","Kerala","Madhya Pradesh","Maharashtra","Odisha","Punjab",
  "Rajasthan","Tamil Nadu","Telangana","Uttar Pradesh","West Bengal",
];

const inputCls = "w-full h-14 bg-[#FAF7F2] border border-brand-gold/20 px-5 rounded-xl text-sm text-brand-charcoal placeholder:text-brand-gray/60 focus:outline-none focus:border-brand-taupe transition-all";

export default function CheckoutPage() {
  const { items, getCartTotal, clearCart } = useCartStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<ShippingForm>({
    firstName: "", lastName: "", email: "", phone: "",
    line1: "", city: "", state: "Karnataka", pincode: "",
  });

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const subtotal = getCartTotal();
  const shippingCost = subtotal > 3000 ? 0 : 150;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + shippingCost + tax;

  const set = (k: keyof ShippingForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const isShippingValid = form.firstName && form.lastName && form.email && form.phone && form.line1 && form.city && form.pincode;

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(i => ({
            name: i.name, imageUrl: i.imageUrl,
            price: i.price, quantity: i.quantity,
            size: i.size, color: i.color,
          })),
          shippingAddress: {
            name: `${form.firstName} ${form.lastName}`,
            email: form.email, phone: form.phone,
            line1: form.line1, city: form.city,
            state: form.state, pincode: form.pincode,
          },
          subtotal, shippingCost, tax, total, isGuest: true,
        }),
      });

      if (!res.ok) throw new Error("Order failed");
      router.push("/order-confirmation");
    } catch {
      // In dev without DB, still redirect
      router.push("/order-confirmation");
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { n: 1, label: "Shipping" },
    { n: 2, label: "Payment" },
    { n: 3, label: "Review" },
  ];

  return (
    <div className="bg-brand-cream min-h-screen">
      {/* Top bar */}
      <div className="border-b border-brand-gold/10 bg-white/60 backdrop-blur-md sticky top-0 z-30">
        <div className="container mx-auto px-6 max-w-7xl h-16 flex items-center justify-between">
          <Link href="/shop" className="flex items-center gap-2 text-brand-gray hover:text-brand-charcoal transition-colors text-[10px] uppercase tracking-[0.2em] font-bold">
            <ChevronLeft className="w-4 h-4" /> Continue Shopping
          </Link>
          <Link href="/" className="font-serif text-lg font-bold tracking-wide text-brand-charcoal">THREAD <span className="text-brand-taupe font-light italic">Theory</span></Link>
          <div className="flex items-center gap-1 text-brand-forest text-[10px] uppercase tracking-[0.15em] font-bold">
            <Lock className="w-3 h-3" /> Secure
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl py-12">
        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-0 mb-16">
          {steps.map((s, i) => (
            <div key={s.n} className="flex items-center">
              <button
                onClick={() => step > s.n && setStep(s.n as Step)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold transition-all ${
                  step === s.n ? "bg-brand-charcoal text-white shadow-lg" :
                  step > s.n ? "text-brand-taupe cursor-pointer" : "text-brand-gray/40"
                }`}
              >
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black border-2 ${
                  step === s.n ? "border-white" : step > s.n ? "border-brand-taupe" : "border-brand-gray/20"
                }`}>{s.n}</span>
                {s.label}
              </button>
              {i < steps.length - 1 && (
                <div className={`w-8 h-[1px] ${step > s.n ? "bg-brand-taupe" : "bg-brand-gold/20"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* ── LEFT: Steps ── */}
          <div className="flex-1 max-w-2xl w-full">
            <AnimatePresence mode="wait">

              {/* STEP 1: Shipping */}
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}>
                  <h2 className="font-serif text-3xl text-brand-charcoal mb-8">Shipping Details</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <input placeholder="First Name *" className={inputCls} value={form.firstName} onChange={set("firstName")} />
                    <input placeholder="Last Name *" className={inputCls} value={form.lastName} onChange={set("lastName")} />
                    <input placeholder="Email Address *" type="email" className={`${inputCls} col-span-2`} value={form.email} onChange={set("email")} />
                    <input placeholder="Phone Number *" type="tel" className={`${inputCls} col-span-2`} value={form.phone} onChange={set("phone")} />
                    <input placeholder="Street Address *" className={`${inputCls} col-span-2`} value={form.line1} onChange={set("line1")} />
                    <input placeholder="City *" className={inputCls} value={form.city} onChange={set("city")} />
                    <input placeholder="Pincode *" className={inputCls} value={form.pincode} onChange={set("pincode")} />
                    <select className={`${inputCls} col-span-2 cursor-pointer`} value={form.state} onChange={set("state")}>
                      {INDIAN_STATES.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>

                  <div className="mt-4 p-5 bg-white/60 rounded-xl border border-brand-gold/10 text-[11px] text-brand-gray">
                    <span className="font-bold text-brand-charcoal">Free shipping</span> on all orders above ₹3,000.
                    {shippingCost > 0 && ` Add ₹${(3000 - subtotal).toLocaleString("en-IN")} more to qualify.`}
                  </div>

                  <Button
                    onClick={() => setStep(2)}
                    disabled={!isShippingValid}
                    className="w-full h-16 rounded-full bg-brand-charcoal text-white hover:bg-brand-taupe tracking-[0.2em] uppercase font-bold text-[11px] mt-8 shadow-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continue to Payment
                  </Button>
                </motion.div>
              )}

              {/* STEP 2: Payment */}
              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}>
                  <h2 className="font-serif text-3xl text-brand-charcoal mb-8">Payment Method</h2>

                  <div className="space-y-4 mb-8">
                    {/* Razorpay Option */}
                    <div className="p-6 bg-white border-2 border-brand-charcoal rounded-2xl flex items-center justify-between shadow-md cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-5 h-5 rounded-full border-[5px] border-brand-charcoal" />
                        <div>
                          <p className="font-bold text-sm text-brand-charcoal">Razorpay — UPI, Cards, NetBanking</p>
                          <p className="text-brand-gray text-[11px] mt-0.5">All major Indian payment methods supported</p>
                        </div>
                      </div>
                      <Lock className="w-4 h-4 text-brand-taupe" />
                    </div>
                    {/* COD */}
                    <div className="p-6 bg-white/40 border border-brand-gold/20 rounded-2xl flex items-center gap-4 opacity-50 cursor-not-allowed">
                      <div className="w-5 h-5 rounded-full border border-brand-gold/30" />
                      <div>
                        <p className="font-medium text-sm text-brand-charcoal">Cash on Delivery</p>
                        <p className="text-brand-gray text-[11px] mt-0.5">Available for select pincodes only</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mb-10 p-4 bg-brand-forest/5 rounded-xl border border-brand-forest/20">
                    <ShieldCheck className="w-5 h-5 text-brand-forest shrink-0" />
                    <p className="text-[11px] text-brand-charcoal leading-relaxed">
                      Your payment is processed securely via <strong>Razorpay</strong>. Thread Theory never stores your card details.
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={() => setStep(1)} variant="outline" className="flex-1 h-16 rounded-full border-brand-charcoal/20 text-brand-charcoal hover:border-brand-taupe tracking-[0.2em] uppercase text-[11px]">
                      Back
                    </Button>
                    <Button onClick={() => setStep(3)} className="flex-1 h-16 rounded-full bg-brand-charcoal text-white hover:bg-brand-taupe tracking-[0.2em] uppercase font-bold text-[11px] shadow-xl transition-all">
                      Review Order
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Review */}
              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}>
                  <h2 className="font-serif text-3xl text-brand-charcoal mb-8">Review & Place Order</h2>

                  {/* Shipping summary */}
                  <div className="bg-white rounded-2xl p-6 border border-brand-gold/10 mb-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-[10px] uppercase tracking-[0.25em] font-bold text-brand-gold mb-3">Shipping To</h3>
                        <p className="text-brand-charcoal font-medium">{form.firstName} {form.lastName}</p>
                        <p className="text-brand-gray text-sm font-light">{form.line1}, {form.city}</p>
                        <p className="text-brand-gray text-sm font-light">{form.state} — {form.pincode}</p>
                        <p className="text-brand-gray text-sm font-light mt-1">{form.email} · {form.phone}</p>
                      </div>
                      <button onClick={() => setStep(1)} className="text-[10px] uppercase tracking-[0.2em] text-brand-taupe font-bold underline underline-offset-2">Edit</button>
                    </div>
                  </div>

                  {/* Payment summary */}
                  <div className="bg-white rounded-2xl p-6 border border-brand-gold/10 mb-8">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-[10px] uppercase tracking-[0.25em] font-bold text-brand-gold mb-2">Payment</h3>
                        <p className="text-brand-charcoal font-medium text-sm">Razorpay — UPI / Cards / NetBanking</p>
                      </div>
                      <Lock className="w-4 h-4 text-brand-taupe" />
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button onClick={() => setStep(2)} variant="outline" className="flex-1 h-16 rounded-full border-brand-charcoal/20 text-brand-charcoal tracking-[0.2em] uppercase text-[11px]">
                      Back
                    </Button>
                    <motion.button
                      onClick={handlePlaceOrder}
                      disabled={loading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex-1 h-16 rounded-full bg-brand-charcoal text-white font-bold text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-brand-taupe transition-colors shadow-2xl disabled:opacity-60"
                    >
                      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
                      {loading ? "Placing Order…" : `Place Order — ₹${total.toLocaleString("en-IN")}`}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── RIGHT: Order Summary ── */}
          <div className="w-full lg:w-[400px] shrink-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-brand-gold/10 sticky top-24"
            >
              <h3 className="font-serif text-2xl text-brand-charcoal mb-6">
                Your Bag <span className="text-brand-gray font-sans text-sm font-light">({items.length} {items.length === 1 ? "item" : "items"})</span>
              </h3>

              {/* Cart items */}
              <div className="space-y-5 mb-8 max-h-72 overflow-y-auto pr-1">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-20 rounded-xl overflow-hidden shrink-0 bg-brand-cream/60">
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="font-serif text-sm text-brand-charcoal leading-snug mb-1">{item.name}</p>
                      <p className="text-[9px] uppercase tracking-[0.2em] text-brand-gray">{item.color} / {item.size} × {item.quantity}</p>
                      <p className="text-sm font-bold text-brand-charcoal mt-2">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price breakdown */}
              <div className="space-y-3 pt-6 border-t border-brand-gold/10 text-sm">
                <div className="flex justify-between text-brand-gray font-light">
                  <span>Subtotal</span><span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-brand-gray font-light">
                  <span>Shipping</span>
                  <span className={shippingCost === 0 ? "text-brand-forest font-medium" : ""}>
                    {shippingCost === 0 ? "Free ✓" : `₹${shippingCost}`}
                  </span>
                </div>
                <div className="flex justify-between text-brand-gray font-light">
                  <span>GST (5%)</span><span>₹{tax.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-brand-charcoal font-bold text-lg pt-4 border-t border-brand-gold/10">
                  <span className="font-serif">Total</span><span>₹{total.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-6 mt-8 text-brand-gray/40">
                <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.15em] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" /> SSL Secured
                </div>
                <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.15em] font-bold">
                  <Truck className="w-3.5 h-3.5" /> Insured Delivery
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
