import { content } from "@/content";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section className="py-24 md:py-32 bg-surface/40">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl text-ink mb-12">
            Education
          </h2>
        </Reveal>

        <div className="space-y-0">
          {content.education.map((ed, i) => (
            <Reveal key={ed.degree} delay={i * 0.1}>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-7 border-t border-line last:border-b">
                <div>
                  <h3 className="font-display text-xl text-ink">{ed.degree}</h3>
                  <p className="text-muted text-sm mt-1">{ed.school}</p>
                </div>
                <div className="flex items-center gap-6 shrink-0">
                  <span className="font-mono text-xs text-muted">{ed.period}</span>
                  <span className="font-mono text-xs text-gold">{ed.score}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
