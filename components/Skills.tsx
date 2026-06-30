import { content } from "@/content";
import Reveal from "./Reveal";

export default function Skills() {
  const groups = Object.entries(content.skills);

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl text-ink mb-12">
            Skills
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {groups.map(([group, items], i) => (
            <Reveal key={group} delay={i * 0.08}>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-gold mb-5">
                {group}
              </p>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-ink/85 border-b border-line pb-3"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
