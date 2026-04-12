"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="max-w-[1440px] mx-auto min-h-screen flex flex-col lg:flex-row items-stretch border-b border-border pt-16 md:pt-[88px]">
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-5 sm:px-8 lg:px-20 py-16 lg:py-0 relative z-10 bg-background">
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-16 h-1 bg-primary mb-8 origin-left"
        />
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display font-bold text-4xl sm:text-5xl lg:text-[72px] leading-[1.1] tracking-tight text-foreground mb-6 md:mb-8"
        >
          Shaping Spaces.<br />Defining Lifestyles.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-base md:text-lg text-muted-foreground font-medium max-w-[480px] mb-10 md:mb-12 leading-relaxed"
        >
          Award-winning interior architecture for discerning residential and commercial clients worldwide.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
        >
          <Link
            href="/portfolio"
            className="flex items-center justify-center h-13 px-8 md:px-10 py-4 bg-primary hover:bg-foreground hover:text-background transition-colors duration-300 text-primary-foreground text-sm font-bold uppercase tracking-widest"
          >
            Explore Portfolio
          </Link>
          <Link
            href="/contact"
            className="text-sm font-bold uppercase tracking-widest text-foreground hover:text-primary transition-colors flex items-center gap-2 group"
          >
            Get In Touch
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="text-lg"
            >
              →
            </motion.span>
          </Link>
        </motion.div>
      </div>

      <div className="w-full lg:w-1/2 min-h-[60vw] sm:min-h-[400px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-border relative overflow-hidden group">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[2s] group-hover:scale-105"
          style={{
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAHb-0Q83za4FAGEWXd9wguc8uL2vKR5ipBTgonsAbPsn8-H9F3CR9PeoVFhlfUjFslIrfucWeqcMnJ9BEATl_1cwMtN_1l-eERkJ-YH0JbrpG6wIGpZiwNFThz4lELlcnXswPjdxCLX8aQKBVGVq57kNQ9houoSefwVSx9u3aYFYI6SjgwP6CZfsLb0HNyhjo_kSAF0kG9XxPg7xWs_UIS8M6gcE1ey_3-uub3h1LBw1QKC_a-XFG-XOZR7WJ81g-0PxbYITxBpqk')"
          }}
        />
      </div>
    </section>
  );
}
