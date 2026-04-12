"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/studio", label: "Studio" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-background border-b border-border shadow-sm py-4" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-[1440px] mx-auto px-10 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4 text-foreground hover:opacity-80 transition-opacity">
          <div className="size-16 flex items-center justify-center">
            <Image 
              src="/logo.png" 
              alt="Elegant Interior Works Logo" 
              width={64} 
              height={64} 
              className="w-full h-full object-contain" 
            />
          </div>
          <h2 className="text-foreground text-sm md:text-lg font-display font-bold uppercase tracking-widest hidden md:block">
            Elegant Interior Works
          </h2>
          <h2 className="text-foreground text-lg font-display font-bold uppercase tracking-widest md:hidden">
            EIW
          </h2>
        </Link>

        <div className="hidden md:flex flex-1 justify-end items-center gap-12">
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground text-xs font-semibold uppercase tracking-widest hover:text-primary transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/contact"
            className="flex items-center justify-center h-12 px-8 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors duration-300"
          >
            Inquire
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-0 left-0 right-0 bottom-0 bg-background z-40 flex flex-col pt-24 px-10 border-t border-border"
          >
            <div className="flex flex-col space-y-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-display font-bold uppercase tracking-widest hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-display font-bold uppercase tracking-widest text-primary hover:text-foreground transition-colors"
              >
                Inquire
              </Link>
            </div>
            <div className="mt-auto mb-20">
               <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">hello@elegantinterior.work</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
