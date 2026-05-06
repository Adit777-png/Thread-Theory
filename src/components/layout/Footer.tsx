"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-charcoal text-brand-cream overflow-hidden relative">
      {/* Top CTA strip */}
      <div className="border-b border-white/10 py-20 relative">
        <div className="container mx-auto px-8 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8">
          <h2 className="font-serif text-[clamp(2rem,5vw,4.5rem)] leading-none">
            Let&apos;s stay <span className="italic font-light text-brand-gold">connected.</span>
          </h2>
          <form className="flex w-full max-w-md">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 h-16 bg-white/5 border border-white/10 text-brand-cream placeholder:text-white/30 px-6 text-sm focus:outline-none focus:border-brand-gold transition-colors rounded-l-full"
            />
            <button
              type="submit"
              className="h-16 px-8 bg-brand-gold text-brand-charcoal font-bold text-[10px] uppercase tracking-[0.2em] rounded-r-full hover:bg-white transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="container mx-auto px-8 max-w-7xl py-20 grid grid-cols-2 md:grid-cols-4 gap-12">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="block mb-6">
            <span className="font-serif text-3xl tracking-[0.05em] font-bold block leading-none">THREAD</span>
            <span className="font-sans text-[10px] tracking-[0.5em] text-brand-gold uppercase">Theory</span>
          </Link>
          <p className="text-white/50 text-sm font-light leading-relaxed">
            Premium handmade crochet for the modern aesthetic.
          </p>
        </div>

        {[
          {
            title: "Shop",
            links: [
              { label: "All Products", href: "/shop" },
              { label: "New Arrivals", href: "/shop?sort=new" },
              { label: "Tops", href: "/shop?cat=tops" },
              { label: "Bags", href: "/shop?cat=bags" },
              { label: "Home Decor", href: "/shop?cat=home" },
            ],
          },
          {
            title: "Brand",
            links: [
              { label: "Our Story", href: "/about" },
              { label: "Sustainability", href: "/sustainability" },
              { label: "The Makers", href: "/makers" },
              { label: "Press", href: "/press" },
            ],
          },
          {
            title: "Help",
            links: [
              { label: "Shipping Policy", href: "/shipping" },
              { label: "Returns", href: "/returns" },
              { label: "Size Guide", href: "/size-guide" },
              { label: "Contact Us", href: "/contact" },
            ],
          },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="text-[9px] uppercase tracking-[0.4em] text-brand-gold font-bold mb-6">{col.title}</h4>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/50 text-sm font-light hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-8">
        <div className="container mx-auto px-8 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4 text-white/30 text-[10px] uppercase tracking-[0.15em]">
          <p>&copy; {new Date().getFullYear()} Thread Theory. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-white/60 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white/60 transition-colors">Terms</Link>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white/60 transition-colors flex items-center gap-1">
              <Mail className="w-3 h-3" />
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
