import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ToastContainer } from "@/components/ui/ToastContainer";
import { PageTransition } from "@/components/ui/PageTransition";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thread Theory | Premium Handmade Crochet — Made in India",
  description:
    "Thread Theory is a premium crochet e-commerce platform built for the modern handmade movement. Handcrafted bags, tops, home decor and accessories made with 100% organic materials by Indian artisans.",
  keywords: "crochet bags India, handmade crochet tops, Thread Theory, artisan crochet, sustainable handmade clothing India",
  openGraph: {
    title: "Thread Theory | Premium Handmade Crochet",
    description: "Handcrafted with love. Premium crochet pieces made by Indian artisans.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col cursor-none md:cursor-none">
        <SmoothScroll>
          <CustomCursor />
          <Navbar />
          <main className="flex-1 flex flex-col">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <ToastContainer />
        </SmoothScroll>
      </body>
    </html>
  );
}
