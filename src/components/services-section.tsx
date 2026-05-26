"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { siteImages } from "@/lib/site-images";

const services = [
  {
    title: "Residential Design",
    description:
      "Crafting bespoke living spaces that reflect the unique narratives of those who inhabit them. From urban lofts to sprawling estates.",
    image: siteImages.home.residential,
    imageAlt: "Luxury residential living room with floor-to-ceiling windows",
  },
  {
    title: "Commercial Interiors",
    description:
      "Designing elevated environments for hospitality, retail, and corporate sectors that enhance brand identity and user experience.",
    image: siteImages.home.commercial,
    imageAlt: "Minimalist corporate workspace with open-plan layout",
  },
  {
    title: "Spatial Planning",
    description:
      "The architectural backbone of every project. We optimize flow, light, and utility before the first finish is selected.",
    image: siteImages.home.spatialPlanning,
    imageAlt: "Architectural blueprint and spatial planning detail",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="w-full py-16 md:py-24 px-5 sm:px-8 lg:px-20 bg-background">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs font-bold uppercase tracking-[2px] text-primary mb-4">
              Core Disciplines
            </p>
            <h2 className="font-display text-4xl lg:text-[48px] font-bold text-foreground leading-tight">
              Our Expertise
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Link
              href="/services"
              className="font-body text-sm font-semibold uppercase tracking-widest text-foreground hover:text-primary transition-colors mt-4 md:mt-0 flex items-center gap-2 group"
            >
              All Services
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group border border-border bg-background hover:bg-card transition-colors duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-8">
                <h3 className="font-display text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
