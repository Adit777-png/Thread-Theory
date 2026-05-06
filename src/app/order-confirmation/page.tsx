"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, Package, Truck, MapPin, ArrowRight, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart";

export default function OrderConfirmationPage() {
  const { clearCart } = useCartStore();
  const [orderNum] = useState(`TT${Date.now()}`);

  useEffect(() => {
    clearCart();
  }, []);

  const steps = [
    { icon: CheckCircle, label: "Order Placed", done: true },
    { icon: Package, label: "Being Crafted", done: false },
    { icon: Truck, label: "Shipped", done: false },
    { icon: MapPin, label: "Delivered", done: false },
  ];

  return (
    <div className="min-h-screen bg-brand-cream flex flex-col items-center justify-center px-6 py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl text-center"
      >
        {/* Animated checkmark */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-28 h-28 rounded-full bg-brand-forest/10 border-2 border-brand-forest/30 flex items-center justify-center mx-auto mb-10"
        >
          <CheckCircle className="w-14 h-14 text-brand-forest" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <span className="text-brand-taupe text-[9px] tracking-[0.4em] uppercase font-bold mb-4 block">Order Confirmed</span>
          <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] text-brand-charcoal leading-[0.95] mb-6">
            Thank you <br />
            <span className="italic font-light text-brand-taupe">for your order.</span>
          </h1>
          <p className="text-brand-gray font-light text-lg mb-3 max-w-md mx-auto leading-relaxed">
            Your handcrafted piece is now being lovingly prepared. We&apos;ll send a confirmation email with tracking details once it ships.
          </p>
          <p className="text-brand-charcoal font-bold text-sm mb-16">
            Order #<span className="text-brand-taupe font-mono">{orderNum}</span>
          </p>

          {/* Order Tracker */}
          <div className="bg-white rounded-3xl p-10 shadow-xl border border-brand-gold/10 mb-12">
            <h2 className="font-serif text-xl text-brand-charcoal mb-10 text-left">Your Order Journey</h2>
            <div className="flex items-start gap-0">
              {steps.map((step, i) => (
                <div key={i} className="flex-1 flex flex-col items-center relative">
                  {/* Connecting line */}
                  {i < steps.length - 1 && (
                    <div className={`absolute top-5 left-1/2 w-full h-[2px] ${step.done ? "bg-brand-forest" : "bg-brand-gold/20"}`} />
                  )}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.15 }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center z-10 mb-4 border-2 transition-colors ${
                      step.done
                        ? "bg-brand-forest border-brand-forest text-white"
                        : "bg-white border-brand-gold/30 text-brand-gray/50"
                    }`}
                  >
                    <step.icon className="w-4 h-4" />
                  </motion.div>
                  <span className={`text-[9px] uppercase tracking-[0.15em] font-bold text-center leading-tight ${step.done ? "text-brand-charcoal" : "text-brand-gray/50"}`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Artisan message */}
          <div className="bg-brand-taupe/10 rounded-2xl p-8 mb-12 border border-brand-taupe/20">
            <p className="text-brand-charcoal font-light italic text-[15px] leading-relaxed">
              "Every Thread Theory piece is made with my hands and my heart. I hope this piece brings you as much joy as it did me while making it."
            </p>
            <span className="text-brand-taupe text-[9px] uppercase tracking-[0.3em] font-bold mt-4 block">— Aanya, Founder</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group px-10 h-14 rounded-full bg-brand-charcoal text-white font-bold text-[11px] uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-brand-taupe transition-colors shadow-xl"
              >
                <ShoppingBag className="w-4 h-4" />
                Continue Shopping
              </motion.button>
            </Link>
            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-10 h-14 rounded-full border border-brand-charcoal/20 text-brand-charcoal font-bold text-[11px] uppercase tracking-[0.2em] hover:border-brand-taupe hover:text-brand-taupe transition-colors"
              >
                Back to Home
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
