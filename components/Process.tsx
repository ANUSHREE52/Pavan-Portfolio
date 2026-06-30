import { content } from "@/content";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section className="py-24 md:py-32 bg-surface/40">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold mb-4">
            My Approach
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line mt-8 rounded-2xl overflow-hidden">
          {content.process.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.08} className="bg-bg p-8">
              <p className="font-mono text-xs text-muted mb-8">{step.n}</p>
              <h3 className="font-display text-2xl italic text-ink mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">{step.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
