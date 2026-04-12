"use client";

import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useEffect, useState, useRef } from "react";

const stats = [
  { label: "Years Experience", value: 15, suffix: "+" },
  { label: "Projects Completed", value: 120, suffix: "+" },
  { label: "Awards Won", value: 24, suffix: "" },
  { label: "Client Satisfaction", value: 100, suffix: "%" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  
  const springValue = useSpring(0, {
    stiffness: 60,
    damping: 25,
    restDelta: 0.001
  });

  const displayValue = useTransform(springValue, (latest) => Math.floor(latest));
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (isInView) {
      springValue.set(value);
    }
  }, [isInView, value, springValue]);

  useEffect(() => {
    return displayValue.on("change", (latest) => {
      setCurrent(latest);
    });
  }, [displayValue]);

  return (
    <motion.span ref={ref}>
      {current}
      {suffix}
    </motion.span>
  );
}

export function StatsSection() {
  return (
    <section className="w-full bg-background border-y border-border">
      <div className="max-w-[1440px] mx-auto px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border">
          {stats.map((stat, index) => (
            <div key={stat.label} className="flex flex-col justify-center py-8 md:py-12 px-4 md:px-8 text-center bg-card hover:bg-background transition-colors duration-500">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="font-display text-[48px] font-bold text-primary leading-none mb-2"
              >
                <Counter value={stat.value} suffix={stat.suffix} />
              </motion.div>
              <p className="font-body text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
