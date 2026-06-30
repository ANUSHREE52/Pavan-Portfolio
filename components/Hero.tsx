"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { content } from "@/content";
import Counter from "./Counter";

export default function Hero() {
  const words = content.hero.rotatingWords;
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words.length]);

  return (
    <section className="relative pt-32 pb-24 md:pt-44 md:pb-32 overflow-hidden">
      {/* signature: ledger growth-line backdrop */}
      <svg
        className="absolute inset-x-0 bottom-0 w-full h-[40%] opacity-[0.18]"
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
        aria-hidden
      >
        <motion.path
          d="M0,260 L120,230 L240,245 L360,180 L480,200 L600,130 L720,150 L840,90 L960,110 L1080,40 L1200,55"
          fill="none"
          stroke="#e2b15a"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
      </svg>

      <div className="relative max-w-6xl mx-auto px-6 md:px-8">
        <div className="overflow-hidden mb-6">
          <motion.p
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="font-mono text-xs uppercase tracking-[0.18em] text-gold"
          >
             {content.hero.eyebrow}
          </motion.p>
        </div>

        <h1 className="font-display text-[13vw] leading-[0.95] md:text-[5.4rem] md:leading-[0.95] tracking-tight text-ink">
          <span className="block">
            <AnimatePresence mode="wait">
              <motion.span
                key={words[i]}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="italic text-moss inline-block"
              >
                {words[i]}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="block">{content.hero.headlineSuffix}</span>
        </h1>

        <Sub />

        <div className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl">
          {content.hero.stats.map((s, idx) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + idx * 0.1 }}
            >
              <p className="font-display text-4xl text-ink">
                <Counter value={s.value} decimals={s.value % 1 !== 0 ? 2 : 0} />
                {s.suffix}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted mt-2">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-14 font-mono text-xs uppercase tracking-[0.14em] text-muted"
        >
          {content.hero.tagline}
        </motion.p>
      </div>
    </section>
  );
}

function Sub() {
  return (
    <motion.p
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.35 }}
      className="mt-8 max-w-lg text-base md:text-lg text-muted"
    >
      {content.hero.sub}
    </motion.p>
  );
}
