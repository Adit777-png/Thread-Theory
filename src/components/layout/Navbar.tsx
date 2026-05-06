"use client";

import Link from "next/link";
import { ShoppingBag, Menu, Search, X, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { useEffect, useState } from "react";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const MOBILE_LINKS = [
  { label: "Shop", href: "/shop", sub: "Explore all products" },
  { label: "Collections", href: "/collections", sub: "Curated drops" },
  { label: "Our Story", href: "/about", sub: "Meet the makers" },
  { label: "Contact", href: "/contact", sub: "Get in touch" },
];

export function Navbar() {
  const { openCart, items } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile/search open
  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen, searchOpen]);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const isHomepage = pathname === "/";

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`sticky top-0 z-40 w-full transition-all duration-500 ${
          isScrolled
            ? "bg-brand-cream/95 backdrop-blur-xl border-b border-brand-gold/15 py-3 shadow-sm"
            : isHomepage
            ? "bg-transparent py-7"
            : "bg-brand-cream/90 backdrop-blur-md py-5 border-b border-brand-gold/10"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between max-w-7xl">
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 -ml-2 text-brand-charcoal hover:text-brand-taupe transition-colors"
          >
            <Menu className="w-6 h-6 stroke-[1.5]" />
          </button>

          {/* Left Navigation (Desktop) */}
          <nav className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] text-brand-charcoal font-semibold">
            {NAV_LINKS.slice(0, 2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative py-1"
              >
                {link.label}
                <motion.span
                  className="absolute -bottom-0.5 left-0 h-[1px] bg-brand-taupe"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center group"
          >
            <motion.span
              whileHover={{ letterSpacing: "0.15em" }}
              transition={{ duration: 0.4 }}
              className="font-serif text-2xl md:text-[1.7rem] tracking-[0.1em] text-brand-charcoal font-bold leading-none"
            >
              THREAD
            </motion.span>
            <span className="font-sans text-[10px] tracking-[0.5em] text-brand-taupe -mt-0.5 ml-1 uppercase group-hover:text-brand-gold transition-colors duration-300">
              Theory
            </span>
          </Link>

          {/* Right Side */}
          <div className="flex items-center gap-5 text-brand-charcoal">
            {/* Right nav links (desktop) */}
            <nav className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] text-brand-charcoal font-semibold mr-2">
              {NAV_LINKS.slice(2).map((link) => (
                <Link key={link.href} href={link.href} className="group relative py-1">
                  {link.label}
                  <motion.span
                    className="absolute -bottom-0.5 left-0 h-[1px] bg-brand-taupe"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              ))}
            </nav>

            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-1 hover:text-brand-taupe transition-colors hidden sm:block"
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>

            {/* Cart */}
            <button
              onClick={openCart}
              className="p-1 hover:text-brand-taupe transition-colors relative"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              <AnimatePresence>
                {mounted && totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1.5 -right-1.5 w-[18px] h-[18px] bg-brand-taupe text-white text-[8px] flex items-center justify-center font-black rounded-full shadow-sm"
                  >
                    {totalItems > 9 ? "9+" : totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      <CartDrawer />

      {/* ─── MOBILE MENU ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-brand-charcoal/60 backdrop-blur-sm z-[45]"
            />
            <motion.div
              key="mobile-menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
              className="fixed top-0 left-0 h-full w-[85vw] max-w-sm bg-brand-cream z-[46] flex flex-col shadow-2xl overflow-y-auto"
            >
              {/* Menu header */}
              <div className="flex items-center justify-between px-7 py-7 border-b border-brand-gold/10">
                <div>
                  <span className="font-serif text-2xl font-bold tracking-wider text-brand-charcoal">THREAD</span>
                  <span className="text-brand-gold text-[10px] tracking-[0.5em] font-bold ml-1">Theory</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 rounded-full border border-brand-charcoal/20 flex items-center justify-center hover:bg-brand-charcoal hover:text-white transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Links */}
              <nav className="flex-1 px-7 py-8">
                <div className="space-y-1">
                  {MOBILE_LINKS.map((link, i) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.07 }}
                    >
                      <Link
                        href={link.href}
                        className="group flex items-center justify-between py-5 border-b border-brand-gold/10 last:border-0"
                      >
                        <div>
                          <p className="font-serif text-2xl text-brand-charcoal group-hover:text-brand-taupe transition-colors">
                            {link.label}
                          </p>
                          <p className="text-brand-gray text-[10px] uppercase tracking-[0.25em] mt-0.5">
                            {link.sub}
                          </p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-brand-gold opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </nav>

              {/* Footer */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="px-7 py-8 border-t border-brand-gold/10 bg-white/40"
              >
                <p className="text-brand-gray text-xs font-light mb-4">Connect with us</p>
                <div className="flex gap-4">
                  {["Instagram", "Pinterest", "WhatsApp"].map((s) => (
                    <span key={s} className="text-[9px] uppercase tracking-[0.25em] text-brand-taupe font-bold">{s}</span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ─── SEARCH OVERLAY ─── */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            key="search-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-brand-charcoal/85 backdrop-blur-xl z-[50] flex flex-col items-center justify-start pt-28 px-6"
          >
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setSearchOpen(false)}
              className="absolute top-8 right-8 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </motion.button>

            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="w-full max-w-2xl"
            >
              <p className="text-brand-gold text-[9px] uppercase tracking-[0.5em] font-bold mb-6 text-center">Search</p>
              <div className="relative">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, collections..."
                  className="w-full h-16 bg-white/10 border border-white/20 text-white placeholder:text-white/40 pl-14 pr-6 rounded-full text-base focus:outline-none focus:border-brand-gold transition-colors"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && searchQuery.trim()) {
                      setSearchOpen(false);
                      window.location.href = `/shop?q=${encodeURIComponent(searchQuery)}`;
                    }
                  }}
                />
              </div>
              <div className="flex flex-wrap gap-3 mt-8 justify-center">
                {["Crochet Tops", "Bags", "Home Decor", "New Arrivals", "Gifts"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      setSearchOpen(false);
                      window.location.href = `/shop?q=${encodeURIComponent(tag)}`;
                    }}
                    className="px-5 h-9 rounded-full border border-white/20 text-white/60 text-[10px] uppercase tracking-[0.2em] font-bold hover:border-brand-gold hover:text-brand-gold transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
