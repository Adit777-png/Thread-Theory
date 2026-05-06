"use client";

import { useCartStore } from "@/store/cart";
import { X, Minus, Plus, ShoppingBag, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FREE_SHIPPING_THRESHOLD = 3000;

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, getCartTotal } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  const subtotal = getCartTotal();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-brand-charcoal/50 backdrop-blur-sm z-50"
            onClick={closeCart}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: isOpen ? 0 : "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 35 }}
        className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-brand-cream z-50 flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-7 py-6 border-b border-brand-charcoal/10 bg-white/60 backdrop-blur-md">
          <h2 className="font-serif text-2xl text-brand-charcoal flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5" />
            Your Bag
            <span className="font-sans text-sm font-light text-brand-gray">({items.length})</span>
          </h2>
          <button
            onClick={closeCart}
            className="w-9 h-9 rounded-full border border-brand-charcoal/20 flex items-center justify-center hover:bg-brand-charcoal hover:text-white transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <AnimatePresence>
          {items.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="px-7 py-4 bg-white/40 border-b border-brand-gold/10"
            >
              <div className="flex justify-between items-center mb-2.5">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-charcoal">
                  {freeShipping ? (
                    <span className="flex items-center gap-1.5 text-brand-forest">
                      <Sparkles className="w-3 h-3" /> Free shipping unlocked!
                    </span>
                  ) : (
                    <>Add ₹{remaining.toLocaleString("en-IN")} for free shipping</>
                  )}
                </span>
                {freeShipping && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-[9px] bg-brand-forest text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider"
                  >
                    Free!
                  </motion.span>
                )}
              </div>
              <div className="h-1.5 bg-brand-gold/15 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full rounded-full ${freeShipping ? "bg-brand-forest" : "bg-brand-gold"}`}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-7 py-6 flex flex-col gap-5">
          <AnimatePresence mode="popLayout">
            {items.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center h-full text-center text-brand-gray py-16"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-20 h-20 rounded-full bg-brand-gold/10 flex items-center justify-center mb-6"
                >
                  <ShoppingBag className="w-8 h-8 opacity-30" />
                </motion.div>
                <h3 className="font-serif text-xl text-brand-charcoal mb-2">Your bag is empty</h3>
                <p className="text-sm font-light mb-8 text-brand-gray">Start exploring our handmade collection.</p>
                <Button onClick={closeCart} variant="outline" className="rounded-full px-8 h-12 border-brand-charcoal/30 text-brand-charcoal hover:border-brand-taupe text-[10px] uppercase tracking-[0.2em] font-bold">
                  Continue Shopping
                </Button>
              </motion.div>
            ) : (
              items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: 30, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -30, scale: 0.92, height: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex gap-4 bg-white/60 rounded-2xl p-4 border border-brand-gold/10 hover:border-brand-gold/20 transition-colors"
                >
                  <Link href={`/shop/${item.productId}`} onClick={closeCart} className="w-20 h-24 bg-brand-cream/50 rounded-xl overflow-hidden shrink-0 shadow-sm">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </Link>

                  <div className="flex flex-col flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <Link href={`/shop/${item.productId}`} onClick={closeCart} className="font-serif text-brand-charcoal text-sm leading-tight hover:text-brand-taupe transition-colors truncate">
                        {item.name}
                      </Link>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-brand-gray/50 hover:text-red-400 transition-colors shrink-0 w-6 h-6 flex items-center justify-center"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-[9px] uppercase tracking-[0.2em] text-brand-gray font-bold mb-3">
                      {item.color} · {item.size}
                    </span>

                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-0 border border-brand-gold/20 rounded-full overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="w-7 h-7 flex items-center justify-center text-brand-charcoal hover:bg-brand-charcoal hover:text-white transition-colors disabled:opacity-30"
                        >
                          <Minus className="w-2.5 h-2.5" />
                        </button>
                        <span className="text-xs font-bold w-6 text-center text-brand-charcoal">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-brand-charcoal hover:bg-brand-charcoal hover:text-white transition-colors"
                        >
                          <Plus className="w-2.5 h-2.5" />
                        </button>
                      </div>
                      <span className="font-bold text-brand-charcoal text-sm">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <AnimatePresence>
          {items.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="px-7 py-6 border-t border-brand-charcoal/10 bg-white/60 backdrop-blur-md"
            >
              <div className="flex justify-between items-center mb-2 text-brand-charcoal">
                <span className="font-serif text-xl">Subtotal</span>
                <span className="font-bold text-xl">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <p className="text-[9px] text-brand-gray text-center mb-5 uppercase tracking-widest font-bold">
                {freeShipping ? "✓ Free shipping applied" : "Taxes calculated at checkout"}
              </p>
              <Link href="/checkout" onClick={closeCart}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="group w-full h-16 rounded-full bg-brand-charcoal text-white font-bold text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-brand-taupe transition-colors shadow-xl overflow-hidden relative"
                >
                  <motion.div
                    className="absolute inset-0 bg-brand-taupe"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.4 }}
                  />
                  <span className="relative z-10 flex items-center gap-3">
                    Proceed to Checkout
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </motion.button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
