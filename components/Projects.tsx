import { content } from "@/content";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section className="py-24 md:py-32 bg-surface/40">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl text-ink mb-12">
            Projects
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {content.projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1}>
              <div className="group h-full bg-bg border border-line rounded-2xl p-8 transition-colors hover:border-gold/60">
                <p className="font-mono text-xs text-muted mb-6">
                  0{i + 1}
                </p>
                <h3 className="font-display text-xl md:text-2xl text-ink leading-snug mb-4 group-hover:text-gold transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-6">
                  {p.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] uppercase tracking-[0.06em] text-moss border border-line rounded-full px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
