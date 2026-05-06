"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ChevronRight, Heart, Share2, Truck, RotateCcw, ShieldCheck, Star, Minus, Plus, ZoomIn } from "lucide-react";
import { useCartStore } from "@/store/cart";

// --- Mock catalogue (shared with shop page) ---
const CATALOGUE: Record<string, {
  id: string; name: string; price: number; category: string;
  images: string[]; sizes: string[];
  colors: { name: string; hex: string }[];
  description: string; materials: string; care: string;
  reviews: { author: string; rating: number; text: string; date: string }[];
}> = {
  p_1: {
    id: "p_1", name: "Sage Dream Crop Top", price: 2499, category: "Tops",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1400&auto=format&fit=crop",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Sage", hex: "#9EB09E" },
      { name: "Cream", hex: "#FAF7F2" },
      { name: "Blush", hex: "#E8C5B5" },
    ],
    description: "A meticulously handcrafted crochet crop top in a soothing sage green. Made with 100% organic cotton yarn, this piece is breathable, soft on the skin, and features a delicate scalloped hem. Perfect for warm days or layering under linen. Each stitch is placed by hand — an 8-hour labour of love.",
    materials: "100% Organic Cotton Yarn. Natural dyes. Zero synthetic fibres.",
    care: "Hand wash cold in mild detergent. Lay flat to dry. Store folded, never hung. Do not bleach or tumble dry.",
    reviews: [
      { author: "Aisha M.", rating: 5, text: "Absolutely stunning quality. Worth every rupee — you can feel the craftsmanship.", date: "April 2025" },
      { author: "Priya K.", rating: 5, text: "Fits beautifully and the sage color is even more gorgeous in person.", date: "March 2025" },
    ],
  },
  p_2: {
    id: "p_2", name: "Artisan Linen Tote", price: 3200, category: "Bags",
    images: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=1400&auto=format&fit=crop",
    ],
    sizes: ["One Size"],
    colors: [{ name: "Natural", hex: "#D4C5A9" }, { name: "Taupe", hex: "#8B6F61" }],
    description: "A spacious, handwoven tote crafted from a blend of organic cotton and linen yarn. Features reinforced handles and a hidden inner pocket. The perfect companion for markets, beach days, or weekend getaways.",
    materials: "60% Organic Cotton, 40% Linen. Natural dye colours.",
    care: "Spot clean with damp cloth. Air dry only. Shape while damp.",
    reviews: [
      { author: "Rahul S.", rating: 5, text: "Bought as a gift — she absolutely loved it. Beautiful packaging too.", date: "April 2025" },
    ],
  },
};

// --- Star rating ---
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(n => (
        <Star key={n} className={`w-3.5 h-3.5 ${n <= rating ? "fill-brand-gold text-brand-gold" : "text-brand-gray/30"}`} />
      ))}
    </div>
  );
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = CATALOGUE[params.id] ?? CATALOGUE["p_1"];
  const [selectedSize, setSelectedSize] = useState(product.sizes[2] ?? product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [addedToast, setAddedToast] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const handleAddToCart = () => {
    addItem({ productId: product.id, name: product.name, price: product.price, quantity: qty, size: selectedSize, color: selectedColor, imageUrl: product.images[0] });
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  return (
    <div className="bg-brand-cream min-h-screen">

      {/* Breadcrumbs */}
      <div className="container mx-auto px-8 max-w-7xl pt-8 pb-0">
        <nav className="flex items-center text-[9px] tracking-[0.25em] uppercase text-brand-gray gap-2">
          <Link href="/" className="hover:text-brand-charcoal transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/shop" className="hover:text-brand-charcoal transition-colors">Shop</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-brand-charcoal font-bold">{product.name}</span>
        </nav>
      </div>

      {/* Main Product Section */}
      <div className="container mx-auto px-8 max-w-7xl py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-28">

          {/* === LEFT: Image Gallery === */}
          <div ref={heroRef} className="flex flex-col gap-4">
            {/* Main Image */}
            <div
              className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-white shadow-xl cursor-zoom-in group"
              onClick={() => setZoomed(true)}
            >
              <div className="relative w-full h-full">
                <Image
                  key={activeImage}
                  src={product.images[activeImage]}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ y: imageY }}
                />
              </div>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg z-10">
                <ZoomIn className="w-4 h-4 text-brand-charcoal" />
              </div>
              {product.id === "p_1" && (
                <span className="absolute top-4 left-4 bg-brand-charcoal text-white text-[8px] uppercase tracking-[0.3em] px-3 py-1.5 rounded-full font-black shadow-lg z-10">
                  New Drop
                </span>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-20 aspect-square rounded-lg overflow-hidden border-2 transition-all duration-300 ${activeImage === i ? "border-brand-charcoal shadow-md" : "border-transparent opacity-60 hover:opacity-90"}`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* === RIGHT: Product Details === */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center"
          >
            <span className="text-brand-taupe text-[9px] tracking-[0.4em] uppercase font-bold mb-4">{product.category}</span>
            <h1 className="font-serif text-[clamp(2rem,4vw,3.5rem)] text-brand-charcoal leading-[1.1] mb-4">{product.name}</h1>

            {/* Reviews */}
            <div className="flex items-center gap-3 mb-6">
              <StarRating rating={5} />
              <span className="text-brand-gray text-xs font-light">{product.reviews.length} reviews</span>
            </div>

            <div className="flex items-baseline gap-4 mb-8">
              <span className="font-serif text-4xl text-brand-charcoal">₹{product.price.toLocaleString("en-IN")}</span>
              <span className="text-brand-gray text-sm font-light line-through">₹{(product.price * 1.2).toFixed(0)}</span>
              <span className="bg-brand-blush text-brand-charcoal text-[9px] uppercase tracking-widest px-2 py-1 rounded-full font-bold">Save 20%</span>
            </div>

            <p className="text-brand-gray font-light leading-relaxed mb-10 text-[15px]">{product.description}</p>

            <div className="h-px w-full bg-brand-charcoal/8 mb-8" />

            {/* Color */}
            <div className="mb-7">
              <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-bold mb-3">
                <span className="text-brand-charcoal">Colour — <span className="text-brand-taupe">{selectedColor}</span></span>
              </div>
              <div className="flex gap-3">
                {product.colors.map(c => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    title={c.name}
                    className={`w-9 h-9 rounded-full border-2 transition-all duration-200 ring-offset-2 ring-offset-brand-cream ${selectedColor === c.name ? "border-brand-charcoal ring-2 ring-brand-charcoal/30" : "border-transparent ring-1 ring-brand-gold/30 hover:border-brand-taupe"}`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-8">
              <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-bold mb-3">
                <span className="text-brand-charcoal">Size — <span className="text-brand-taupe">{selectedSize}</span></span>
                <button className="text-brand-taupe underline underline-offset-2">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(s => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`h-11 px-5 rounded-full border text-[10px] uppercase tracking-[0.15em] font-bold transition-all duration-200 ${selectedSize === s ? "border-brand-charcoal bg-brand-charcoal text-white shadow-lg" : "border-brand-gold/30 text-brand-charcoal hover:border-brand-charcoal"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty + Add to Cart */}
            <div className="flex gap-3 mb-8">
              <div className="flex items-center border border-brand-gold/30 rounded-full px-2">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-9 h-9 flex items-center justify-center text-brand-charcoal hover:text-brand-taupe transition-colors">
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-bold text-brand-charcoal">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="w-9 h-9 flex items-center justify-center text-brand-charcoal hover:text-brand-taupe transition-colors">
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <motion.button
                onClick={handleAddToCart}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="flex-1 h-14 rounded-full bg-brand-charcoal text-white font-bold text-[11px] uppercase tracking-[0.2em] hover:bg-brand-taupe transition-colors shadow-xl"
              >
                Add to Cart — ₹{(product.price * qty).toLocaleString("en-IN")}
              </motion.button>
              <button className="w-14 h-14 rounded-full border border-brand-gold/30 flex items-center justify-center hover:bg-brand-blush/30 transition-colors">
                <Heart className="w-5 h-5 text-brand-charcoal" />
              </button>
            </div>

            {/* Trust signals */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              {[
                { icon: Truck, text: "Free shipping over ₹3000" },
                { icon: RotateCcw, text: "7-day returns" },
                { icon: ShieldCheck, text: "Secure payment" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center text-center gap-2 p-4 rounded-xl bg-white/60 border border-brand-gold/10">
                  <Icon className="w-4 h-4 text-brand-taupe" />
                  <span className="text-[9px] uppercase tracking-[0.15em] text-brand-gray font-bold leading-tight">{text}</span>
                </div>
              ))}
            </div>

            {/* Accordion: materials & care */}
            <div className="space-y-4">
              {[{ label: "Materials", content: product.materials }, { label: "Care Instructions", content: product.care }].map(item => (
                <details key={item.label} className="group border-b border-brand-charcoal/10 pb-4">
                  <summary className="cursor-pointer text-[10px] uppercase tracking-[0.25em] font-bold text-brand-charcoal flex justify-between items-center py-1 list-none">
                    {item.label}
                    <span className="text-brand-taupe transition-transform group-open:rotate-45 inline-block text-lg">+</span>
                  </summary>
                  <p className="text-brand-gray text-sm font-light leading-relaxed mt-3">{item.content}</p>
                </details>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="py-24 bg-[#F5F0E8]">
        <div className="container mx-auto px-8 max-w-7xl">
          <h2 className="font-serif text-4xl text-brand-charcoal mb-16">
            What People <span className="italic font-light text-brand-taupe">Are Saying</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {product.reviews.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-brand-gold/10"
              >
                <StarRating rating={r.rating} />
                <p className="text-brand-charcoal font-light leading-relaxed mt-5 mb-6 text-[15px] italic">"{r.text}"</p>
                <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.2em] text-brand-gray font-bold">
                  <span>{r.author}</span>
                  <span>{r.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Zoom Modal */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-[100] bg-brand-charcoal/90 backdrop-blur-md flex items-center justify-center p-8 cursor-zoom-out"
          >
            <div className="relative w-full h-full flex items-center justify-center p-4">
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                width={1200}
                height={1600}
                className="max-h-full w-auto object-contain rounded-xl shadow-2xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Added to cart toast */}
      <AnimatePresence>
        {addedToast && (
          <motion.div
            initial={{ opacity: 0, y: 30, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 30, x: "-50%" }}
            className="fixed bottom-8 left-1/2 z-[200] bg-brand-charcoal text-white px-8 py-4 rounded-full shadow-2xl text-[11px] uppercase tracking-[0.2em] font-bold flex items-center gap-3"
          >
            <span className="w-2 h-2 bg-brand-forest rounded-full"></span>
            Added to cart successfully!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
