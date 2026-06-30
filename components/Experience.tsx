"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { content } from "@/content";
import Reveal from "./Reveal";

export default function Experience() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="work" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <Reveal>
          <div className="flex items-end justify-between mb-12">
            <h2 className="font-display text-3xl md:text-4xl text-ink">
              Experience
            </h2>
            <p className="font-mono text-xs text-muted hidden sm:block">
              (02) roles
            </p>
          </div>
        </Reveal>

        <div className="divide-y divide-line border-y border-line">
          {content.experience.map((role, i) => {
            const isOpen = open === role.id;
            return (
              <Reveal key={role.id} delay={i * 0.08}>
                <button
                  onClick={() => setOpen(isOpen ? null : role.id)}
                  className="w-full text-left py-8 group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl md:text-2xl text-ink group-hover:text-gold transition-colors">
                        {role.role}
                      </h3>
                      <p className="text-muted text-sm mt-1">{role.org}</p>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-mono text-xs text-muted">
                        {role.period}
                      </span>
                      <span
                        className={`font-mono text-sm text-gold transition-transform ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </div>
                  </div>

                  <p className="text-muted text-sm mt-3 max-w-2xl">
                    {role.summary}
                  </p>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="text-ink/80 text-sm leading-relaxed mt-5 max-w-2xl">
                          {role.detail}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-5">
                          {role.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[11px] uppercase tracking-[0.06em] text-moss border border-line rounded-full px-3 py-1"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
