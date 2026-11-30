import { pillars, sabitler } from "@/lib/content";

export function PillarTriad() {
  return (
    <section className="container-site py-10 sm:py-14">
      <div className="max-w-3xl">
        <p className="eyebrow">Misyonumuz</p>
        <h2 className="section-title mt-3">{sabitler.misyon}</h2>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {pillars.map((pillar, index) => (
          <article
            key={pillar.title}
            className="group relative overflow-hidden rounded-card border border-white/10 bg-ink p-6 text-cream transition duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-7"
            style={{ transitionDelay: `${index * 40}ms` }}
          >
            <div
              aria-hidden
              className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-coral/20 blur-2xl transition group-hover:bg-coral/30"
            />
            <p className="relative text-[11px] font-semibold uppercase tracking-[0.18em] text-coral">
              {pillar.eyebrow}
            </p>
            <h3 className="relative mt-3 text-2xl font-extrabold tracking-tight">
              {pillar.title}
            </h3>
            <p className="relative mt-4 text-sm leading-relaxed text-cream/80">
              {pillar.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
