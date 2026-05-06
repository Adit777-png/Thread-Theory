"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const TEAM = [
  { name: "Aanya Sharma", role: "Founder & Head Maker", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop" },
  { name: "Meera Nair", role: "Master Artisan", img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=800&auto=format&fit=crop" },
  { name: "Zara Khan", role: "Creative Director", img: "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?q=80&w=800&auto=format&fit=crop" },
];

const STATS = [
  { value: "8–40", label: "hours per piece" },
  { value: "100%", label: "organic materials" },
  { value: "0", label: "textile waste" },
  { value: "12+", label: "artisan partners" },
];

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <div ref={containerRef} className="bg-brand-cream overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative h-[90vh] flex items-end pb-24 overflow-hidden bg-brand-charcoal">
        <motion.div style={{ y: heroY }} className="absolute inset-0 scale-110">
          <Image
            src="https://images.unsplash.com/photo-1544415810-721db5ec4a02?q=80&w=2070&auto=format&fit=crop"
            alt="About Thread Theory"
            fill
            priority
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/40 to-transparent" />
        </motion.div>

        <motion.div style={{ opacity: heroOpacity }} className="container mx-auto px-8 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-brand-gold text-[9px] tracking-[0.5em] uppercase font-bold mb-6 block">Our Story</span>
            <h1 className="font-serif text-[clamp(3.5rem,9vw,9rem)] text-white leading-[0.92]">
              Made<br />
              <span className="italic font-light text-brand-gold/90">with love.</span>
            </h1>
          </motion.div>
        </motion.div>
      </section>

      {/* ── MANIFESTO ── */}
      <section className="py-40 bg-brand-cream">
        <div className="container mx-auto px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-brand-taupe text-[9px] tracking-[0.4em] uppercase font-bold mb-8 block">Who We Are</span>
              <h2 className="font-serif text-[clamp(2.5rem,5vw,5rem)] text-brand-charcoal leading-[1.05] mb-10">
                Fashion that<br />
                <span className="italic font-light text-brand-taupe">carries a soul.</span>
              </h2>
              <div className="space-y-5 text-brand-gray font-light leading-relaxed text-lg">
                <p>
                  Thread Theory began in a small studio in Bangalore with a single crochet hook and a conviction: that clothing 
                  should mean something. Our founder Aanya Sharma started by making pieces for friends — slow, deliberate, 
                  beautiful things that people actually kept.
                </p>
                <p>
                  What started as a passion became a movement. Today we work with a collective of 12 master artisans across 
                  India, all of whom are fairly paid and work in safe, comfortable environments.
                </p>
                <p>
                  We don&apos;t do seasons. We don&apos;t do fast fashion. We make pieces that last a lifetime and tell a story 
                  with every stitch.
                </p>
              </div>
            </motion.div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl"
              >
                <Image
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1400&auto=format&fit=crop"
                  alt="Artisan at work"
                  fill
                  className="object-cover"
                />
              </motion.div>
              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="absolute -bottom-8 -left-8 bg-brand-charcoal text-white p-8 rounded-2xl shadow-2xl"
              >
                <span className="font-serif text-5xl font-bold block text-brand-gold">2022</span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-white/60 mt-1 block">Founded in Bangalore</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-24 bg-brand-charcoal">
        <div className="container mx-auto px-8 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {STATS.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="px-10 py-12 text-center first:pl-0 last:pr-0"
              >
                <span className="font-serif text-[clamp(2.5rem,5vw,5rem)] text-brand-gold block leading-none mb-3">{stat.value}</span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-white/50 font-bold">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-40 bg-[#F5F0E8]">
        <div className="container mx-auto px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <span className="text-brand-taupe text-[9px] tracking-[0.4em] uppercase font-bold mb-4 block">The Making</span>
            <h2 className="font-serif text-[clamp(2.5rem,6vw,6rem)] text-brand-charcoal leading-none">How it&apos;s made.</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Sourcing",
                desc: "We source only certified organic cotton, linen, and natural fibres from responsible farms across India and Sri Lanka.",
                img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop"
              },
              {
                step: "02",
                title: "Crafting",
                desc: "Each piece is hand-crocheted by our artisans, taking anywhere from 8 to 40 hours. No machines. No shortcuts.",
                img: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=800&auto=format&fit=crop"
              },
              {
                step: "03",
                title: "Finishing",
                desc: "Every piece is hand-blocked, inspected, and thoughtfully packaged in our recycled cotton bags with a handwritten note.",
                img: "https://images.unsplash.com/photo-1512418490979-92798ccc1380?q=80&w=800&auto=format&fit=crop"
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.8 }}
                className="group"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-8 shadow-lg">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <span className="font-serif text-6xl text-brand-gold/20 font-bold block mb-4 group-hover:text-brand-gold/40 transition-colors">{item.step}</span>
                <h3 className="font-serif text-2xl text-brand-charcoal mb-3">{item.title}</h3>
                <p className="text-brand-gray font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="py-40 bg-brand-cream">
        <div className="container mx-auto px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <span className="text-brand-taupe text-[9px] tracking-[0.4em] uppercase font-bold mb-4 block">The People</span>
            <h2 className="font-serif text-[clamp(2.5rem,6vw,6rem)] text-brand-charcoal leading-none">Meet the makers.</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {TEAM.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="group"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-6 shadow-xl">
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-xl text-brand-charcoal mb-1">{member.name}</h3>
                <span className="text-[9px] uppercase tracking-[0.3em] text-brand-taupe font-bold">{member.role}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 bg-brand-taupe text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(196,168,130,0.3)_0%,transparent_70%)] pointer-events-none" />
        <div className="container mx-auto px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-brand-cream/60 text-[9px] tracking-[0.4em] uppercase font-bold mb-6 block">Ready to shop?</span>
            <h2 className="font-serif text-[clamp(2.5rem,6vw,6rem)] text-white leading-[0.95] mb-12">
              Wear the<br />
              <span className="italic font-light">difference.</span>
            </h2>
            <Link href="/shop">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="group px-12 h-16 rounded-full bg-white text-brand-charcoal font-bold text-[11px] uppercase tracking-[0.2em] flex items-center gap-3 mx-auto hover:bg-brand-cream transition-colors shadow-2xl"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
