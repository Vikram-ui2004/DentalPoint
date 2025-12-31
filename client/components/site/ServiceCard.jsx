export default function ServiceCard({ icon, title, description, href }) {
  return (
    <a href={href} className="group block rounded-2xl border border-border bg-card p-6 shadow-sm card-raise focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <div className="flex items-start gap-4">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[hsl(var(--lavender))] to-[hsl(var(--teal))] text-white text-xl shadow-inner">
          {icon ? <icon.type {...icon.props} /> : null}
        </span>
        <div className="flex-1">
          <h3 className="font-semibold text-foreground mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
      <div className="mt-4 inline-flex items-center gap-2 text-sm text-foreground/80 group-hover:gap-3">
        Learn more
        <svg className="h-4 w-4 transform transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>
    </a>
  );
}
