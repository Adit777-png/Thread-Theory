"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ProductCard } from "@/components/ui/ProductCard";
import { Testimonials } from "@/components/sections/Testimonials";
import { Lookbook } from "@/components/sections/Lookbook";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { ArrowRight, Sparkles } from "lucide-react";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas").then(m => m.HeroCanvas), {
  ssr: false,
  loading: () => null,
});

const PRODUCTS = [
  { id: "p_1", name: "Sage Dream Crop Top", price: 2499, category: "Tops", imageUrl: "https://images.unsplash.com/photo-1615886753866-979e04c3fd35?q=80&w=800&auto=format&fit=crop", isNew: true },
  { id: "p_2", name: "Artisan Linen Tote", price: 3200, category: "Bags", imageUrl: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop" },
  { id: "p_3", name: "Chunky Knit Blanket", price: 5999, category: "Home", imageUrl: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?q=80&w=800&auto=format&fit=crop" },
  { id: "p_4", name: "Boho Bucket Hat", price: 1800, category: "Accessories", imageUrl: "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=800&auto=format&fit=crop", isNew: true },
];

const VALUES = [
  { num: "01", title: "Heirloom Quality", desc: "Every piece is designed to be passed down. No seasons — just timeless craft.", icon: "✦" },
  { num: "02", title: "Zero Textile Waste", desc: "Crochet technique is inherently zero-waste. We use every last yard of yarn.", icon: "♻" },
  { num: "03", title: "Artisan Partnerships", desc: "We work directly with makers, ensuring fair wages and ethical working conditions.", icon: "❤" },
];

// Animated counter
function AnimatedCounter({ target, suffix = "" }: { target: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!isInView) return;
    const num = parseFloat(target.replace(/[^0-9.]/g, ""));
    if (isNaN(num)) {
      setDisplay(target);
      return;
    }

    let startTime: number;
    let rafId: number;
    const duration = 1500; // 1.5 seconds

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const current = Math.floor(progress * num);
      
      setDisplay(current + (target.includes("+") ? "+" : target.includes("%") ? "%" : ""));

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return <span ref={ref}>{display}{suffix}</span>;
}

// Magnetic button hook
function useMagnetic() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { damping: 15, stiffness: 150 });
  const sy = useSpring(y, { damping: 15, stiffness: 150 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
      y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
    };
    const leave = () => { x.set(0); y.set(0); };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); };
  }, [x, y]);

  return { ref, sx, sy };
}

// Marquee
function Marquee({ text }: { text: string }) {
  return (
    <div className="overflow-hidden whitespace-nowrap py-5 bg-brand-charcoal border-y border-brand-gold/20">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="inline-flex gap-0"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="text-brand-gold text-[9px] uppercase tracking-[0.4em] font-bold mx-10">
            {text} <span className="text-brand-gray mx-6">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// Tilt card
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const sX = useSpring(rotX, { damping: 20, stiffness: 200 });
  const sY = useSpring(rotY, { damping: 20, stiffness: 200 });

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    rotX.set(((e.clientY - (r.top + r.height / 2)) / r.height) * -15);
    rotY.set(((e.clientX - (r.left + r.width / 2)) / r.width) * 15);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => { rotX.set(0); rotY.set(0); }}
      style={{ rotateX: sX, rotateY: sY, transformStyle: "preserve-3d", perspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  // Use MotionValues instead of useState to prevent full re-renders on every mouse move
  const rawMouseX = useMotionValue(0.5);
  const rawMouseY = useMotionValue(0.5);
  const smoothMouseX = useSpring(rawMouseX, { damping: 35, stiffness: 80, mass: 0.5 });
  const smoothMouseY = useSpring(rawMouseY, { damping: 35, stiffness: 80, mass: 0.5 });
  const parallaxX = useTransform(smoothMouseX, [0, 1], [20, -20]);
  const parallaxY = useTransform(smoothMouseY, [0, 1], [20, -20]);

  const { ref: ctaRef, sx: ctaSx, sy: ctaSy } = useMagnetic();

  useEffect(() => {
    const h = (e: MouseEvent) => {
      rawMouseX.set(e.clientX / window.innerWidth);
      rawMouseY.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", h, { passive: true });
    return () => window.removeEventListener("mousemove", h);
  }, [rawMouseX, rawMouseY]);

  return (
    <div className="bg-brand-cream overflow-x-hidden">

      {/* ═══════════ HERO ═══════════ */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-charcoal">
        <motion.div style={{ x: parallaxX, y: parallaxY, willChange: "transform" }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(139,111,97,0.35)_0%,transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(196,168,130,0.2)_0%,transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,rgba(90,122,90,0.1)_0%,transparent_50%)]" />
        </motion.div>

        <motion.div style={{ opacity: heroOpacity }} className="absolute inset-0 z-10">
          <HeroCanvas />
        </motion.div>

        <motion.div style={{ y: heroY }} className="absolute inset-0 z-[5] scale-110">
          <Image
            src="https://images.unsplash.com/photo-1610444391694-a2123f15c7e4?q=80&w=2070&auto=format&fit=crop"
            alt="hero"
            fill
            priority
            className="object-cover opacity-15 mix-blend-luminosity"
          />
        </motion.div>

        {/* Hero text */}
        <motion.div style={{ y: textY }} className="relative z-20 text-center px-6 select-none">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.05em" }}
              animate={{ opacity: 1, letterSpacing: "0.5em" }}
              transition={{ delay: 0.8, duration: 1.5 }}
              className="text-brand-gold text-[9px] uppercase font-bold mb-8 flex items-center justify-center gap-3"
            >
              <Sparkles className="w-3 h-3" /> The Modern Handmade Movement <Sparkles className="w-3 h-3" />
            </motion.p>

            <h1 className="font-serif text-white leading-none mb-4">
              {["Thread", "Theory"].map((word, wi) => (
                <span key={wi} className="block overflow-hidden">
                  <motion.span
                    className={`block text-[clamp(5rem,14vw,14rem)] ${wi === 1 ? "italic font-light text-brand-gold/90 -mt-4" : ""}`}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.5 + wi * 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div ref={ctaRef} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, duration: 0.6 }} className="mt-14 flex items-center justify-center gap-6">
              <motion.div style={{ x: ctaSx, y: ctaSy }}>
                <Link href="/shop">
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.96 }}
                    className="group relative px-12 h-16 rounded-full bg-brand-cream text-brand-charcoal font-bold uppercase tracking-[0.2em] text-[11px] overflow-hidden shadow-2xl"
                  >
                    <span className="relative z-10 flex items-center gap-3">Explore Collection <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span>
                    <motion.div className="absolute inset-0 bg-brand-gold" initial={{ x: "-100%" }} whileHover={{ x: 0 }} transition={{ duration: 0.4, ease: "easeInOut" }} />
                  </motion.button>
                </Link>
              </motion.div>
              <Link href="/about" className="text-brand-cream/60 text-[11px] uppercase tracking-[0.2em] hover:text-brand-gold transition-colors">Our Story</Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
          <span className="text-brand-cream/40 text-[9px] uppercase tracking-[0.3em]">Scroll</span>
          <motion.div animate={{ scaleY: [0, 1, 0], y: [0, 10, 20] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }} className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent origin-top" />
        </motion.div>
      </section>

      {/* ═══════════ MARQUEE ═══════════ */}
      <Marquee text="Handcrafted with love · Premium Crochet · Slow Fashion · Zero Waste · Made in India" />

      {/* ═══════════ PHILOSOPHY ═══════════ */}
      <section className="relative py-40 bg-brand-cream overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-brand-gold/5 blur-3xl -translate-y-1/4 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-taupe/5 blur-3xl translate-y-1/4 -translate-x-1/4 pointer-events-none" />
        <div className="container mx-auto px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
              <span className="text-brand-taupe text-[9px] tracking-[0.4em] uppercase font-bold mb-8 block">Who We Are</span>
              <h2 className="font-serif text-[clamp(2.5rem,5vw,5rem)] text-brand-charcoal leading-[1.05] mb-10">
                Fashion that <br /><span className="italic font-light text-brand-taupe">carries a soul.</span>
              </h2>
              <p className="text-brand-gray text-lg font-light leading-relaxed mb-10 max-w-lg">
                Every loop, every knot, every row is a meditation. Thread Theory was born from the belief that
                clothing should be felt — not just worn. We work with master artisans to create pieces that outlast seasons.
              </p>
              <Link href="/about" className="group inline-flex items-center gap-3 text-brand-charcoal font-bold text-[11px] uppercase tracking-[0.2em]">
                <span className="w-12 h-[1px] bg-brand-taupe transition-all group-hover:w-20" />
                Read Our Story
              </Link>
            </motion.div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { img: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=800&auto=format&fit=crop", delay: 0 },
                { img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop", delay: 0.15, className: "mt-12" },
                { img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop", delay: 0.1, className: "-mt-6" },
                { img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop", delay: 0.25, className: "mt-4" },
              ].map((item, i) => (
                <TiltCard key={i} className={item.className}>
                  <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ delay: item.delay, duration: 0.8 }} className="relative overflow-hidden rounded-lg shadow-2xl aspect-[3/4]">
                    <Image
                      src={item.img}
                      alt="craft"
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </motion.div>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ STATS BAR ═══════════ */}
      <section ref={statsRef} className="py-20 bg-brand-gold/10 border-y border-brand-gold/20">
        <div className="container mx-auto px-8 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-brand-gold/20">
            {[
              { value: "8–40", label: "Hours per piece" },
              { value: "100%", label: "Organic materials" },
              { value: "12+", label: "Artisan partners" },
              { value: "0", label: "Textile waste" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="px-8 py-6 text-center"
              >
                <span className="font-serif text-[clamp(2rem,4vw,3.5rem)] text-brand-charcoal block leading-none mb-2">
                  <AnimatedCounter target={stat.value} />
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-brand-gray font-bold">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PRODUCTS ═══════════ */}
      <section className="py-40 bg-[#F5F0E8]">
        <div className="container mx-auto px-8 max-w-7xl">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1 }} className="flex flex-col md:flex-row md:items-end justify-between mb-24">
            <div>
              <span className="text-brand-taupe text-[9px] tracking-[0.4em] uppercase font-bold mb-4 block">The Collection</span>
              <h2 className="font-serif text-[clamp(3rem,6vw,6rem)] text-brand-charcoal leading-none">New Season</h2>
            </div>
            <Link href="/shop" className="group mt-8 md:mt-0 flex items-center gap-4 text-brand-charcoal font-bold text-[11px] uppercase tracking-[0.2em]">
              Browse All
              <span className="w-10 h-10 rounded-full border border-brand-charcoal flex items-center justify-center transition-all group-hover:bg-brand-charcoal group-hover:text-white">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {PRODUCTS.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard {...p} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ IMMERSIVE SPLIT ═══════════ */}
      <section className="relative h-[80vh] overflow-hidden">
        <motion.div initial={{ scale: 1.15 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop"
            alt="craft"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal/85 via-brand-charcoal/40 to-transparent" />
        </motion.div>
        <div className="relative z-10 h-full flex items-center">
          <div className="container mx-auto px-8 max-w-7xl">
            <motion.div initial={{ opacity: 0, x: -80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} className="max-w-2xl">
              <span className="text-brand-gold text-[9px] tracking-[0.4em] uppercase font-bold mb-6 block">Handcrafted Mastery</span>
              <h2 className="font-serif text-[clamp(3rem,6vw,6rem)] text-white leading-[1.05] mb-8">
                8 to 40 hours <br /><span className="italic font-light text-brand-gold/90">per piece.</span>
              </h2>
              <p className="text-white/70 text-lg font-light max-w-xl mb-12 leading-relaxed">
                We don&apos;t do shortcuts. Each Thread Theory piece is entirely hand-stitched,
                taking our artisans days to complete. That&apos;s the luxury we offer.
              </p>
              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-10 h-16 rounded-full border border-white/40 text-white font-bold uppercase tracking-[0.2em] text-[11px] backdrop-blur-md bg-white/10 hover:bg-white/20 transition-colors"
                >
                  Meet Our Makers
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════ VALUES ═══════════ */}
      <section className="py-32 bg-brand-charcoal">
        <div className="container mx-auto px-8 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {VALUES.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.8 }}
                className="p-12 group hover:bg-white/5 transition-colors duration-500 cursor-default"
              >
                <div className="flex items-start gap-4 mb-8">
                  <span className="text-brand-gold/30 font-serif text-6xl font-bold group-hover:text-brand-gold/60 transition-colors duration-500">{item.num}</span>
                  <span className="text-2xl mt-2 opacity-30 group-hover:opacity-70 transition-opacity">{item.icon}</span>
                </div>
                <h3 className="font-serif text-2xl text-white mb-4">{item.title}</h3>
                <p className="text-brand-gray font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <Testimonials />

      {/* ═══════════ LOOKBOOK ═══════════ */}
      <Lookbook />

      {/* ═══════════ NEWSLETTER ═══════════ */}
      <NewsletterSection />

      {/* ═══════════ FINAL CTA ═══════════ */}
      <section className="py-40 bg-brand-cream text-center overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(196,168,130,0.15)_0%,transparent_70%)]" />
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 container mx-auto px-8"
        >
          <h2 className="font-serif text-[clamp(3rem,8vw,8rem)] text-brand-charcoal leading-[0.95] mb-12">
            Start Your <br /><span className="italic font-light text-brand-taupe">Thread Story.</span>
          </h2>
          <Link href="/shop">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="group relative px-16 h-20 rounded-full bg-brand-charcoal text-white font-bold uppercase tracking-[0.2em] text-[11px] overflow-hidden shadow-2xl"
            >
              <span className="relative z-10 flex items-center gap-4">
                Shop The Collection
                <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.span>
              </span>
              <motion.div className="absolute inset-0 bg-brand-taupe" initial={{ x: "-100%" }} whileHover={{ x: 0 }} transition={{ duration: 0.5, ease: "easeInOut" }} />
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
