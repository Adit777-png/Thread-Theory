"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

function ConfettiPiece({ i }: { i: number }) {
  const colors = ["#C4A882", "#8B6F61", "#E8C5B5", "#FAF7F2", "#5A7A5A", "#2C2C2C"];
  const color = colors[i % colors.length];
  const angle = (i / 20) * 360;
  const distance = 80 + Math.random() * 120;

  return (
    <motion.div
      initial={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 }}
      animate={{
        opacity: 0,
        scale: 0,
        x: Math.cos((angle * Math.PI) / 180) * distance,
        y: Math.sin((angle * Math.PI) / 180) * distance - 60,
        rotate: angle * 3,
      }}
      transition={{ duration: 1.2, ease: "easeOut", delay: i * 0.02 }}
      style={{
        position: "absolute",
        width: `${4 + Math.random() * 6}px`,
        height: `${4 + Math.random() * 6}px`,
        backgroundColor: color,
        borderRadius: Math.random() > 0.5 ? "50%" : "2px",
        left: "50%",
        top: "50%",
      }}
    />
  );
}

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");
  const [showConfetti, setShowConfetti] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotX = useTransform(mouseY, [-0.5, 0.5], [3, -3]);
  const rotY = useTransform(mouseX, [-0.5, 0.5], [-3, 3]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setState("loading");
    await new Promise((r) => setTimeout(r, 1000));
    setState("success");
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1400);
  };

  return (
    <section className="py-32 bg-[#F5F0E8] overflow-hidden relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-gold/8 blur-3xl" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -right-20 w-64 h-64 border border-brand-gold/10 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-16 -left-16 w-48 h-48 border border-brand-taupe/10 rounded-full"
        />
      </div>

      <div className="container mx-auto px-8 max-w-4xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
            className="w-14 h-14 rounded-full bg-brand-charcoal flex items-center justify-center mx-auto mb-8"
          >
            <Sparkles className="w-6 h-6 text-brand-gold" />
          </motion.div>

          <span className="text-brand-taupe text-[9px] tracking-[0.5em] uppercase font-bold mb-6 block">
            Join the Inner Circle
          </span>

          <h2 className="font-serif text-[clamp(2.5rem,6vw,5rem)] text-brand-charcoal leading-[0.95] mb-6">
            First to know.{" "}
            <br />
            <span className="italic font-light text-brand-taupe">First to own.</span>
          </h2>

          <p className="text-brand-gray font-light text-lg max-w-xl mx-auto mb-12 leading-relaxed">
            Subscribe for early access to new drops, behind-the-scenes stories, and an exclusive{" "}
            <strong className="text-brand-charcoal font-semibold">10% off</strong> your first order.
          </p>

          <AnimatePresence mode="wait">
            {state === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, type: "spring" }}
                className="relative inline-flex flex-col items-center gap-4 py-8"
              >
                {/* Confetti */}
                {showConfetti && (
                  <div className="absolute inset-0 pointer-events-none">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <ConfettiPiece key={i} i={i} />
                    ))}
                  </div>
                )}
                <div className="w-16 h-16 rounded-full bg-brand-charcoal flex items-center justify-center shadow-xl">
                  <Sparkles className="w-7 h-7 text-brand-gold" />
                </div>
                <h3 className="font-serif text-2xl text-brand-charcoal">
                  You&apos;re in! Welcome to Thread Theory.
                </h3>
                <p className="text-brand-gray font-light">
                  Check your inbox for your exclusive discount code. ✨
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d", perspective: 800 }}
                className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
              >
                <motion.div className="flex-1 relative" whileFocus={{ scale: 1.02 }}>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full h-16 bg-white border-2 border-brand-gold/20 text-brand-charcoal placeholder:text-brand-gray/60 px-6 rounded-full focus:outline-none focus:border-brand-taupe transition-all duration-300 text-sm shadow-md"
                  />
                </motion.div>
                <motion.button
                  ref={buttonRef}
                  type="submit"
                  disabled={state === "loading"}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative h-16 px-8 rounded-full bg-brand-charcoal text-white font-bold text-[11px] uppercase tracking-[0.2em] flex items-center gap-3 overflow-hidden shadow-xl disabled:opacity-60 shrink-0"
                >
                  <motion.div
                    className="absolute inset-0 bg-brand-taupe"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.4 }}
                  />
                  <span className="relative z-10 flex items-center gap-3">
                    {state === "loading" ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      />
                    ) : (
                      <>
                        Subscribe
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </span>
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>

          <p className="text-brand-gray/50 text-[10px] uppercase tracking-[0.2em] mt-6">
            No spam, ever. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
