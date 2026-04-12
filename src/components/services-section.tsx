"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const services = [
  {
    icon: "architecture",
    title: "Residential Design",
    description:
      "Crafting bespoke living spaces that reflect the unique narratives of those who inhabit them. From urban lofts to sprawling estates.",
  },
  {
    icon: "domain",
    title: "Commercial Interiors",
    description:
      "Designing elevated environments for hospitality, retail, and corporate sectors that enhance brand identity and user experience.",
  },
  {
    icon: "chair",
    title: "Custom Furniture",
    description:
      "Bespoke furniture design and curation, sourcing rare materials and collaborating with master craftsmen for unique statement pieces.",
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

        <div className="grid grid-cols-1 md:grid-cols-3 border border-border">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`p-10 border-border bg-background hover:bg-card transition-colors duration-300 group ${
                index !== services.length - 1 ? 'border-b md:border-b-0 md:border-r' : ''
              }`}
            >
              <div className="mb-6 h-12 flex items-center justify-start text-primary">
                {/* Fallback svg so we don't rely only on material font if it fails to load */}
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-10 h-10 group-hover:scale-110 transition-transform duration-300">
                  <path d={
                    service.icon === "architecture" 
                    ? "M12 2L2 22h20L12 2zm0 3.83L19.17 20H4.83L12 5.83z" 
                    : service.icon === "domain"
                    ? "M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"
                    : "M20 10V7c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v3c-1.1 0-2 .9-2 2v5h2v3h2v-3h12v3h2v-3h2v-5c0-1.1-.9-2-2-2zm-14-3h12v3H6V7zm14 8H4v-3h16v3z"
                  } />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
