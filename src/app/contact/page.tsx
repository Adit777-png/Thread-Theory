"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputCls = "w-full h-14 bg-white border border-brand-gold/20 px-6 rounded-xl text-sm text-brand-charcoal placeholder:text-brand-gray/50 focus:outline-none focus:border-brand-taupe transition-colors";

  return (
    <div className="bg-brand-cream min-h-screen">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-end pb-20 overflow-hidden bg-brand-charcoal">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=2070&auto=format&fit=crop"
            alt="contact"
            fill
            priority
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-transparent" />
        </div>
        <div className="container mx-auto px-8 max-w-7xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <span className="text-brand-gold text-[9px] tracking-[0.5em] uppercase font-bold mb-4 block">Get In Touch</span>
            <h1 className="font-serif text-[clamp(3rem,8vw,7rem)] text-white leading-none">
              Say <span className="italic font-light text-brand-gold/90">hello.</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-8 max-w-7xl py-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 flex flex-col gap-10"
          >
            <div>
              <h2 className="font-serif text-3xl text-brand-charcoal mb-6">We&apos;d love to<br /><span className="italic font-light text-brand-taupe">hear from you.</span></h2>
              <p className="text-brand-gray font-light leading-relaxed">Whether you have a question about an order, want to collaborate, or just want to chat about crochet — we&apos;re here.</p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Mail, label: "Email", value: "hello@threadtheory.in", href: "mailto:hello@threadtheory.in" },
                { icon: Phone, label: "WhatsApp", value: "+91 98765 43210", href: "https://wa.me/919876543210" },
                { icon: MapPin, label: "Studio", value: "Bangalore, Karnataka, India" },
                { icon: Clock, label: "Response Time", value: "Within 24 hours" },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-5">
                  <div className="w-11 h-11 rounded-xl bg-white border border-brand-gold/20 flex items-center justify-center shrink-0 shadow-sm">
                    <Icon className="w-4 h-4 text-brand-taupe" />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.3em] text-brand-gold font-bold block mb-1">{label}</span>
                    {href ? (
                      <a href={href} className="text-brand-charcoal text-sm font-medium hover:text-brand-taupe transition-colors">{value}</a>
                    ) : (
                      <span className="text-brand-charcoal text-sm font-medium">{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-3xl p-10 shadow-xl border border-brand-gold/10">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-20 gap-6"
                  >
                    <CheckCircle className="w-16 h-16 text-brand-forest" />
                    <h3 className="font-serif text-3xl text-brand-charcoal">Message received!</h3>
                    <p className="text-brand-gray font-light max-w-sm">We&apos;ll get back to you within 24 hours. Thank you for reaching out.</p>
                    <button onClick={() => setSent(false)} className="text-brand-taupe text-[10px] uppercase tracking-[0.2em] font-bold underline underline-offset-4 mt-2">Send another message</button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2 md:col-span-1">
                        <input required type="text" placeholder="Your Name" className={inputCls} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <input required type="email" placeholder="Email Address" className={inputCls} value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                      </div>
                    </div>
                    <input required type="text" placeholder="Subject" className={inputCls} value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
                    <textarea
                      required
                      rows={6}
                      placeholder="Your message..."
                      className="w-full bg-white border border-brand-gold/20 px-6 py-4 rounded-xl text-sm text-brand-charcoal placeholder:text-brand-gray/50 focus:outline-none focus:border-brand-taupe transition-colors resize-none"
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full h-16 rounded-full bg-brand-charcoal text-white font-bold text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-brand-taupe transition-colors shadow-xl"
                    >
                      Send Message
                      <Send className="w-4 h-4" />
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
