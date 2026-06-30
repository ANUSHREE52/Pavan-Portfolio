import { content } from "@/content";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="ledger-rule mb-16" />

        <div className="grid md:grid-cols-[1fr_1.4fr] gap-10 md:gap-20">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold mb-4">
              About
            </p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight text-ink">
              {content.about.heading}
            </h2>
          </Reveal>

          <div className="space-y-6">
            {content.about.body.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.08}>
                <p className="text-muted text-base md:text-lg leading-relaxed">
                  {p}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.4}>
              <a
                href={content.meta.resumeUrl}
                className="inline-flex items-center gap-2 mt-4 font-mono text-xs uppercase tracking-[0.1em] border border-line rounded-full px-5 py-3 hover:border-gold hover:text-gold transition-colors"
              >
                Download My Resume ↓
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
