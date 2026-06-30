"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { content } from "@/content";
import Reveal from "./Reveal";

export default function Testimonials() {
  const items = content.testimonials;
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % items.length), 5200);
    return () => clearInterval(t);
  }, [items.length]);

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6 md:px-8 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold mb-10">
            What people say
          </p>
        </Reveal>

        <div className="min-h-[220px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-display text-xl md:text-2xl italic leading-relaxed text-ink">
                “{items[i].quote}”
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted mt-8">
                {items[i].name} — {items[i].org}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-10">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Show testimonial ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === i ? "w-6 bg-gold" : "w-1.5 bg-line"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
