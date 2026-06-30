import { content } from "@/content";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div className="font-mono text-xs text-muted space-y-1">
          <p>
            <a href={`mailto:${content.meta.email}`} className="hover:text-gold transition-colors">
              {content.meta.email}
            </a>
            {" · "}
            <a href={`tel:${content.meta.phone.replace(/\s/g, "")}`} className="hover:text-gold transition-colors">
              {content.meta.phone}
            </a>
          </p>
          <p>{content.meta.location}</p>
        </div>

        <div className="flex items-center gap-5">
          <a href={content.meta.linkedin} className="font-mono text-xs uppercase tracking-[0.08em] text-muted hover:text-gold transition-colors">
            LinkedIn
          </a>
        </div>

        <p className="font-mono text-[11px] text-muted">
          {content.footer.note} © {content.footer.year}
        </p>
      </div>
    </footer>
  );
}
