"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useRef, useEffect, useState } from "react";

const TESTIMONIALS = [
  {
    name: "Aisha Mehta",
    location: "Delhi",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    text: "I've never received so many compliments on a single piece of clothing. The sage crop top is exactly what I was looking for — effortlessly beautiful and incredibly well-made.",
    product: "Sage Dream Crop Top",
  },
  {
    name: "Priya Krishnamurthy",
    location: "Bangalore",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    text: "Thread Theory is everything I want in a brand — sustainable, beautifully designed, and made with real care. The packaging alone made me emotional. Will order again and again.",
    product: "Artisan Linen Tote",
  },
  {
    name: "Rahul Sharma",
    location: "Mumbai",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    text: "Bought the chunky blanket as a birthday gift for my partner. She literally cried when she opened it. The quality is museum-level. Thank you, Thread Theory.",
    product: "Chunky Knit Blanket",
  },
  {
    name: "Meera Nair",
    location: "Pune",
    avatar: "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    text: "Fast delivery, stunning product, and I love that I'm supporting artisans directly. The handwritten note inside the package was such a beautiful touch.",
    product: "Woven Wall Hanging",
  },
  {
    name: "Zara Ahmed",
    location: "Hyderabad",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    text: "The boho bucket hat arrived and I literally dropped everything to wear it immediately. 10/10, will be buying one for every friend.",
    product: "Boho Bucket Hat",
  },
  {
    name: "Kavya Reddy",
    location: "Chennai",
    avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    text: "I study fashion design, and this crochet work is technically flawless. The stitch consistency is extraordinary for a handmade piece. Truly heirloom quality.",
    product: "Ivory Shell Cami",
  },
];

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`w-3.5 h-3.5 ${n <= rating ? "fill-brand-gold text-brand-gold" : "text-brand-gray/20"}`} />
      ))}
    </div>
  );
}

export function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  // Auto-scroll
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIdx((i) => (i + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="py-32 bg-brand-charcoal overflow-hidden">
      <div className="container mx-auto px-8 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <span className="text-brand-gold text-[9px] tracking-[0.5em] uppercase font-bold mb-4 block">
            What They Say
          </span>
          <h2 className="font-serif text-[clamp(2.5rem,6vw,5rem)] text-white leading-none">
            Stories of{" "}
            <span className="italic font-light text-brand-gold/90">love.</span>
          </h2>
        </motion.div>

        {/* Featured Testimonial */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto text-center"
          >
            {/* Avatar */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-6 ring-2 ring-brand-gold/30 ring-offset-4 ring-offset-brand-charcoal"
            >
              <img
                src={TESTIMONIALS[activeIdx].avatar}
                alt={TESTIMONIALS[activeIdx].name}
                className="w-full h-full object-cover"
              />
            </motion.div>

            <StarRow rating={TESTIMONIALS[activeIdx].rating} />

            <blockquote className="font-serif text-[clamp(1.1rem,2.5vw,1.6rem)] text-white/90 font-light italic leading-relaxed mt-6 mb-8">
              &ldquo;{TESTIMONIALS[activeIdx].text}&rdquo;
            </blockquote>

            <div className="flex flex-col items-center gap-1">
              <span className="text-white font-bold text-sm">{TESTIMONIALS[activeIdx].name}</span>
              <span className="text-brand-gray text-[9px] uppercase tracking-[0.3em] font-bold">
                {TESTIMONIALS[activeIdx].location} · {TESTIMONIALS[activeIdx].product}
              </span>
            </div>
          </motion.div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-2 mt-12">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => { setActiveIdx(i); setIsPaused(true); }}
                className={`transition-all duration-500 rounded-full ${
                  i === activeIdx
                    ? "w-8 h-2 bg-brand-gold"
                    : "w-2 h-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Scrolling mini cards */}
        <div className="mt-20 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-brand-charcoal to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-brand-charcoal to-transparent pointer-events-none" />
          <motion.div
            ref={scrollRef}
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 w-max"
            style={{ willChange: "transform" }}
          >
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
              <div
                key={i}
                className="w-72 bg-white/5 border border-white/10 rounded-2xl p-6 shrink-0 hover:bg-white/10 transition-colors duration-300"
              >
                <StarRow rating={t.rating} />
                <p className="text-white/70 text-sm font-light leading-relaxed mt-4 mb-5 line-clamp-3 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-8 h-8 rounded-full object-cover opacity-80" />
                  <div>
                    <p className="text-white text-xs font-bold">{t.name}</p>
                    <p className="text-brand-gray text-[9px] uppercase tracking-widest">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
