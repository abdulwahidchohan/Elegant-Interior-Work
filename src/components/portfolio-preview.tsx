"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { portfolioProjects } from "@/lib/portfolio-data";

export function PortfolioPreview() {
  const featured = portfolioProjects.slice(0, 3);

  return (
    <section className="w-full bg-background pt-16 md:pt-32 pb-16 md:pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs font-bold tracking-[2px] text-primary uppercase mb-4">
              Selected Works
            </p>
            <h2 className="font-display text-4xl lg:text-[48px] font-bold text-foreground">
              Recent Projects
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Link
              href="/portfolio"
              className="font-body text-sm font-semibold uppercase tracking-widest text-foreground hover:text-primary transition-colors flex items-center gap-2 group"
            >
              View Portfolio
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
      </div>

      <div className="max-w-[1440px] mx-auto overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {featured.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="relative overflow-hidden group aspect-[4/5] w-full"
            >
              <Link href={`/portfolio/${project.id}`} className="relative block w-full h-full">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  placeholder="blur"
                  blurDataURL={project.blurDataURL}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
                  <span className="font-body text-xs font-semibold uppercase tracking-[2px] text-primary mb-2">
                    {project.category}
                  </span>
                  <p className="font-display text-3xl font-bold text-[#FDFCFA]">
                    {project.title}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
