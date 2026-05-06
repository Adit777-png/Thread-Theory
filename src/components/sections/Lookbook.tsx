"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const LOOKBOOK = [
  {
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    caption: "Sage Dream Crop Top",
    tag: "@threadtheory_official",
    size: "tall",
  },
  {
    img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop",
    caption: "Artisan Linen Tote",
    tag: "@aisha.styles",
    size: "short",
  },
  {
    img: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?q=80&w=800&auto=format&fit=crop",
    caption: "Chunky Knit Blanket",
    tag: "@priya.homestyle",
    size: "short",
  },
  {
    img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop",
    caption: "Ivory Shell Cami",
    tag: "@threadtheory_official",
    size: "tall",
  },
  {
    img: "https://images.unsplash.com/photo-1621784562877-436d2ad84408?q=80&w=800&auto=format&fit=crop",
    caption: "Behind the Studio",
    tag: "@aanya.creates",
    size: "short",
  },
  {
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop",
    caption: "Crafted with love",
    tag: "@meera.artisan",
    size: "short",
  },
];

export function Lookbook() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="py-32 bg-brand-cream overflow-hidden">
      <div className="container mx-auto px-8 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <span className="text-brand-taupe text-[9px] tracking-[0.5em] uppercase font-bold mb-4 block">
              As Seen On
            </span>
            <h2 className="font-serif text-[clamp(2.5rem,6vw,5rem)] text-brand-charcoal leading-none">
              The Lookbook
            </h2>
          </div>
          <a
            href="https://instagram.com/threadtheory"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 md:mt-0 flex items-center gap-3 text-brand-charcoal font-bold text-[11px] uppercase tracking-[0.2em] hover:text-brand-taupe transition-colors"
          >
            Follow @threadtheory
            <span className="w-9 h-9 rounded-full border border-brand-charcoal flex items-center justify-center transition-all group-hover:bg-brand-charcoal group-hover:text-white">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {LOOKBOOK.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.7 }}
              onHoverStart={() => setHoveredIdx(i)}
              onHoverEnd={() => setHoveredIdx(null)}
              className="relative overflow-hidden rounded-2xl cursor-pointer break-inside-avoid mb-4 group"
            >
              <div className={`${item.size === "tall" ? "aspect-[3/4]" : "aspect-square"} relative overflow-hidden`}>
                <motion.div
                  animate={{ scale: hoveredIdx === i ? 1.07 : 1 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full"
                >
                  <Image
                    src={item.img}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover"
                  />
                </motion.div>
              </div>

              {/* Hover overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredIdx === i ? 1 : 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-brand-charcoal/20 to-transparent flex flex-col justify-end p-5"
              >
                <p className="text-white font-serif text-[1rem] leading-tight mb-1">{item.caption}</p>
                <p className="text-brand-gold text-[9px] uppercase tracking-[0.25em] font-bold">{item.tag}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
