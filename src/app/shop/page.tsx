"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProductCard } from "@/components/ui/ProductCard";
import { SlidersHorizontal, Grid, LayoutList, Search, X } from "lucide-react";
import Image from "next/image";

const ALL_PRODUCTS = [
  { id: "p_1", name: "Sage Dream Crop Top", price: 2499, category: "Tops", imageUrl: "https://images.unsplash.com/photo-1615886753866-979e04c3fd35?q=80&w=800&auto=format&fit=crop", isNew: true },
  { id: "p_2", name: "Artisan Linen Tote", price: 3200, category: "Bags", imageUrl: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop" },
  { id: "p_3", name: "Chunky Knit Blanket", price: 5999, category: "Home", imageUrl: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?q=80&w=800&auto=format&fit=crop" },
  { id: "p_4", name: "Boho Bucket Hat", price: 1800, category: "Accessories", imageUrl: "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=800&auto=format&fit=crop", isNew: true },
  { id: "p_5", name: "Ivory Shell Cami", price: 2199, category: "Tops", imageUrl: "https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=800&auto=format&fit=crop" },
  { id: "p_6", name: "Terracotta Market Bag", price: 2800, category: "Bags", imageUrl: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=800&auto=format&fit=crop" },
  { id: "p_7", name: "Woven Wall Hanging", price: 4200, category: "Home", imageUrl: "https://images.unsplash.com/photo-1567225477277-c8162bf65e5d?q=80&w=800&auto=format&fit=crop", isNew: true },
  { id: "p_8", name: "Fringe Crossbody", price: 3500, category: "Bags", imageUrl: "https://images.unsplash.com/photo-1566150905458-1bf1a5cc72f2?q=80&w=800&auto=format&fit=crop" },
];

const CATEGORIES = ["All", "Tops", "Bags", "Home", "Accessories"];
const SORTS = ["Newest", "Price: Low–High", "Price: High–Low"];

function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] rounded-xl skeleton mb-6" />
      <div className="h-3 skeleton rounded-full w-1/3 mx-auto mb-3" />
      <div className="h-4 skeleton rounded-full w-2/3 mx-auto mb-2" />
      <div className="h-3 skeleton rounded-full w-1/4 mx-auto" />
    </div>
  );
}

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSort, setActiveSort] = useState("Newest");
  const [maxPrice, setMaxPrice] = useState(7000);
  const [searchQ, setSearchQ] = useState("");
  const [isGridView, setIsGridView] = useState(true);
  const [loading] = useState(false);

  const filtered = useMemo(() => {
    let list = ALL_PRODUCTS.filter(p => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchPrice = p.price <= maxPrice;
      const matchSearch = !searchQ || p.name.toLowerCase().includes(searchQ.toLowerCase()) || p.category.toLowerCase().includes(searchQ.toLowerCase());
      return matchCat && matchPrice && matchSearch;
    });
    if (activeSort === "Price: Low–High") list = [...list].sort((a, b) => a.price - b.price);
    if (activeSort === "Price: High–Low") list = [...list].sort((a, b) => b.price - a.price);
    if (activeSort === "Newest") list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    return list;
  }, [activeCategory, activeSort, maxPrice, searchQ]);

  return (
    <div className="min-h-screen bg-brand-cream">
      {/* Hero Banner */}
      <div className="relative h-[45vh] overflow-hidden flex items-end pb-16">
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop"
            alt="shop"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-cream via-brand-charcoal/30 to-brand-charcoal/10" />
        </motion.div>
        <div className="container mx-auto px-8 max-w-7xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <span className="text-brand-gold text-[9px] tracking-[0.4em] uppercase font-bold mb-3 block">Explore</span>
            <h1 className="font-serif text-[clamp(3rem,7vw,6rem)] text-brand-charcoal leading-none">The Shop</h1>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-8 max-w-7xl py-12">
        {/* Search bar */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative mb-10 max-w-md">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray" />
          <input
            type="text"
            value={searchQ}
            onChange={e => setSearchQ(e.target.value)}
            placeholder="Search products..."
            className="w-full h-12 bg-white border border-brand-gold/20 pl-12 pr-10 rounded-full text-sm text-brand-charcoal placeholder:text-brand-gray/50 focus:outline-none focus:border-brand-taupe transition-colors"
          />
          <AnimatePresence>
            {searchQ && (
              <motion.button
                initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                onClick={() => setSearchQ("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray hover:text-brand-charcoal transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Controls Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className={`px-5 h-10 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-brand-charcoal text-white shadow-lg"
                    : "bg-white text-brand-gray hover:text-brand-charcoal border border-brand-gold/20 hover:border-brand-charcoal/30"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-5">
            {/* Price range */}
            <div className="hidden md:flex items-center gap-3">
              <span className="text-[9px] uppercase tracking-[0.2em] text-brand-gray font-bold whitespace-nowrap">
                Max: ₹{maxPrice.toLocaleString("en-IN")}
              </span>
              <input
                type="range"
                min={500}
                max={7000}
                step={100}
                value={maxPrice}
                onChange={e => setMaxPrice(Number(e.target.value))}
                className="w-28 accent-brand-taupe cursor-pointer"
              />
            </div>

            <span className="text-brand-gray text-[10px] uppercase tracking-[0.2em] font-bold">{filtered.length} products</span>

            {/* Sort */}
            <div className="relative">
              <select
                value={activeSort}
                onChange={e => setActiveSort(e.target.value)}
                className="appearance-none bg-white border border-brand-gold/20 text-brand-charcoal text-[10px] uppercase tracking-[0.15em] font-bold px-5 h-10 rounded-full focus:outline-none focus:border-brand-taupe cursor-pointer pr-9"
              >
                {SORTS.map(s => <option key={s}>{s}</option>)}
              </select>
              <SlidersHorizontal className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-brand-gray pointer-events-none" />
            </div>

            {/* Grid / List toggle */}
            <div className="flex border border-brand-gold/20 rounded-full overflow-hidden">
              <button onClick={() => setIsGridView(true)} className={`p-2.5 transition-colors ${isGridView ? "bg-brand-charcoal text-white" : "text-brand-gray hover:text-brand-charcoal"}`}>
                <Grid className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => setIsGridView(false)} className={`p-2.5 transition-colors ${!isGridView ? "bg-brand-charcoal text-white" : "text-brand-gray hover:text-brand-charcoal"}`}>
                <LayoutList className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid / Skeleton */}
        {loading ? (
          <div className={`grid gap-x-8 gap-y-16 ${isGridView ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2"}`}>
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-20 h-20 rounded-full bg-brand-gold/10 flex items-center justify-center mb-6">
              <Search className="w-8 h-8 text-brand-gold/40" />
            </div>
            <h3 className="font-serif text-2xl text-brand-charcoal mb-3">No products found</h3>
            <p className="text-brand-gray font-light mb-8">Try adjusting your filters or exploring a different category.</p>
            <button onClick={() => { setActiveCategory("All"); setSearchQ(""); setMaxPrice(7000); }} className="px-8 h-12 rounded-full bg-brand-charcoal text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-taupe transition-colors">
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <motion.div layout className={`grid gap-x-8 gap-y-16 ${isGridView ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2"}`}>
            <AnimatePresence mode="popLayout">
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                >
                  <ProductCard {...product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
