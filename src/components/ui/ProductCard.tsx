"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ShoppingBag, Heart } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { useToastStore } from "@/store/toast";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  isNew?: boolean;
}

export function ProductCard({ id, name, price, imageUrl, category, isNew }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((s) => s.addItem);

  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const sRotX = useSpring(rotX, { damping: 25, stiffness: 200 });
  const sRotY = useSpring(rotY, { damping: 25, stiffness: 200 });
  const gloss = useMotionValue(0);
  const sGloss = useSpring(gloss, { damping: 25, stiffness: 200 });

  const glossOpacity = useTransform(sGloss, [0, 1], [0, 0.12]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    rotX.set(dy * -10);
    rotY.set(dx * 10);
    gloss.set(Math.max(Math.abs(dx), Math.abs(dy)));
  };

  const handleMouseLeave = () => {
    rotX.set(0);
    rotY.set(0);
    gloss.set(0);
  };

  const { addToast } = useToastStore();
  const [wishlisted, setWishlisted] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      productId: id,
      name,
      price,
      quantity: 1,
      size: "M",
      color: "Default",
      imageUrl,
    });
    addToast(`${name} added to cart`, "success");
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    setWishlisted(w => !w);
    addToast(wishlisted ? "Removed from wishlist" : "Saved to wishlist", "info");
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      className="group cursor-pointer"
    >
      <motion.div
        style={{
          rotateX: sRotX,
          rotateY: sRotY,
          transformStyle: "preserve-3d",
        }}
        className="relative"
      >
        {/* Image container */}
        <Link href={`/shop/${id}`} className="block relative aspect-[3/4] overflow-hidden rounded-xl mb-6 bg-brand-cream shadow-lg group-hover:shadow-2xl transition-shadow duration-500">
          {isNew && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="absolute top-4 left-4 z-20 bg-brand-charcoal text-white text-[8px] uppercase tracking-[0.3em] px-3 py-1.5 rounded-full font-black shadow-lg"
            >
              New Drop
            </motion.span>
          )}

          {/* Gloss overlay for 3D effect */}
          <motion.div
            style={{ opacity: glossOpacity }}
            className="absolute inset-0 z-10 bg-gradient-to-br from-white via-transparent to-transparent pointer-events-none rounded-xl"
          />

          <div className="relative w-full h-full">
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="object-cover transition-transform duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
              style={{ translateZ: 20 }}
            />
          </div>

          {/* Bottom hover actions */}
          <div className="absolute inset-x-0 bottom-0 z-20 flex gap-2 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
            <button
              onClick={handleQuickAdd}
              className="flex-1 h-12 bg-brand-charcoal/90 backdrop-blur-md text-white rounded-full text-[10px] uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-2 hover:bg-brand-taupe transition-colors shadow-xl"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Quick Add
            </button>
            <button
              onClick={handleWishlist}
              className="relative w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-brand-blush transition-colors shadow-xl"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={wishlisted ? "filled" : "empty"}
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  transition={{ duration: 0.2, type: "spring" }}
                >
                  <Heart className={`w-4 h-4 transition-colors ${wishlisted ? "fill-brand-taupe text-brand-taupe" : "text-brand-charcoal"}`} />
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </Link>

        {/* Text info */}
        <motion.div style={{ translateZ: 10 }} className="text-center px-2">
          <span className="text-brand-taupe text-[9px] tracking-[0.3em] uppercase font-bold mb-2 block">{category}</span>
          <Link href={`/shop/${id}`}>
            <h3 className="font-serif text-brand-charcoal text-[1.15rem] mb-2 group-hover:text-brand-taupe transition-colors duration-300 leading-tight">
              {name}
            </h3>
          </Link>
          <p className="text-brand-gray text-sm font-light italic">₹{price.toLocaleString("en-IN")}</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
