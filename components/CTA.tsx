import { content } from "@/content";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section id="contact" className="py-28 md:py-40">
      <div className="max-w-6xl mx-auto px-6 md:px-8 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold mb-6">
            {content.cta.eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-[12vw] leading-[0.95] md:text-7xl text-ink">
            {content.cta.heading.split(",")[0]},
            <br />
            <span className="italic text-moss">together.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-14">
            <a
              href={`mailto:${content.meta.email}`}
              className="font-mono text-xs uppercase tracking-[0.1em] bg-gold text-bg rounded-full px-7 py-4 hover:opacity-90 transition-opacity w-full sm:w-auto text-center"
            >
              Email Me
            </a>
            <a
              href={content.meta.linkedin}
              className="font-mono text-xs uppercase tracking-[0.1em] border border-line rounded-full px-7 py-4 hover:border-gold hover:text-gold transition-colors w-full sm:w-auto text-center"
            >
              Connect on LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
