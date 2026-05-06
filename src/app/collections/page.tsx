"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProductCard } from "@/components/ui/ProductCard";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const COLLECTIONS = [
  {
    id: "summer-24",
    name: "Summer '24",
    subtitle: "Sun-kissed & handmade.",
    description: "Light cotton and linen pieces made for the long days of summer. Breathable, beautiful, and built to last.",
    coverImage: "https://images.unsplash.com/photo-1610444391694-a2123f15c7e4?q=80&w=1400&auto=format&fit=crop",
    products: [
      { id: "p_1", name: "Sage Dream Crop Top", price: 2499, category: "Tops", imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop", isNew: true },
      { id: "p_4", name: "Boho Bucket Hat", price: 1800, category: "Accessories", imageUrl: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?q=80&w=800&auto=format&fit=crop", isNew: true },
      { id: "p_5", name: "Ivory Shell Cami", price: 2199, category: "Tops", imageUrl: "https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=800&auto=format&fit=crop" },
    ],
  },
  {
    id: "home-studio",
    name: "Home Studio",
    subtitle: "Slow living, beautifully made.",
    description: "Handwoven pieces that bring warmth and texture to your living space. From chunky throws to wall art.",
    coverImage: "https://images.unsplash.com/photo-1567225477277-c8162bf65e5d?q=80&w=1400&auto=format&fit=crop",
    products: [
      { id: "p_3", name: "Chunky Knit Blanket", price: 5999, category: "Home", imageUrl: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?q=80&w=800&auto=format&fit=crop" },
      { id: "p_7", name: "Woven Wall Hanging", price: 4200, category: "Home", imageUrl: "https://images.unsplash.com/photo-1567225477277-c8162bf65e5d?q=80&w=800&auto=format&fit=crop", isNew: true },
    ],
  },
  {
    id: "market-day",
    name: "Market Day",
    subtitle: "Carry it in style.",
    description: "Our most-loved bags and totes. Crafted from organic fibres with reinforced handles for everyday use.",
    coverImage: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=1400&auto=format&fit=crop",
    products: [
      { id: "p_2", name: "Artisan Linen Tote", price: 3200, category: "Bags", imageUrl: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop" },
      { id: "p_6", name: "Terracotta Market Bag", price: 2800, category: "Bags", imageUrl: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=800&auto=format&fit=crop" },
      { id: "p_8", name: "Fringe Crossbody", price: 3500, category: "Bags", imageUrl: "https://images.unsplash.com/photo-1566150905458-1bf1a5cc72f2?q=80&w=800&auto=format&fit=crop" },
    ],
  },
];

export default function CollectionsPage() {
  const [activeCollection, setActiveCollection] = useState(COLLECTIONS[0]);

  return (
    <div className="bg-brand-cream min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-[55vh] overflow-hidden flex items-end pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCollection.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={activeCollection.coverImage}
              alt={activeCollection.name}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/90 via-brand-charcoal/30 to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="container mx-auto px-8 max-w-7xl relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCollection.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-brand-gold text-[9px] tracking-[0.5em] uppercase font-bold mb-3 block">Collection</span>
              <h1 className="font-serif text-[clamp(3rem,7vw,6rem)] text-white leading-none mb-3">
                {activeCollection.name}
              </h1>
              <p className="text-white/70 text-lg font-light italic">{activeCollection.subtitle}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Collection Tabs */}
      <div className="bg-white border-b border-brand-gold/10 sticky top-0 z-20">
        <div className="container mx-auto px-8 max-w-7xl">
          <div className="flex gap-0 overflow-x-auto">
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                onClick={() => setActiveCollection(col)}
                className={`relative px-8 py-5 text-[10px] uppercase tracking-[0.25em] font-bold whitespace-nowrap transition-colors duration-300 ${
                  activeCollection.id === col.id
                    ? "text-brand-charcoal"
                    : "text-brand-gray hover:text-brand-charcoal"
                }`}
              >
                {col.name}
                {activeCollection.id === col.id && (
                  <motion.div
                    layoutId="collection-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-charcoal"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-8 max-w-7xl py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCollection.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            {/* Description */}
            <div className="max-w-2xl mb-20">
              <p className="text-brand-gray text-xl font-light leading-relaxed mb-6">{activeCollection.description}</p>
              <Link href="/shop" className="group inline-flex items-center gap-3 text-brand-charcoal font-bold text-[10px] uppercase tracking-[0.2em]">
                <span className="w-12 h-[1px] bg-brand-taupe transition-all group-hover:w-20" />
                View All Products
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Product Grid */}
            <div className={`grid grid-cols-1 sm:grid-cols-2 ${activeCollection.products.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"} gap-x-10 gap-y-16 max-w-4xl`}>
              {activeCollection.products.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                >
                  <ProductCard {...product} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
