import { SourceNote } from "@/components/SourceNote";
import { stats } from "@/lib/content";

export function StatStrip({
  title = stats.baslik,
  showHighlight = true,
}: {
  title?: string;
  showHighlight?: boolean;
}) {
  return (
    <section className="container-site py-16 sm:py-20">
      <div className="max-w-3xl">
        <p className="eyebrow">Neden şimdi?</p>
        <h2 className="section-title mt-3">{title}</h2>
        {"altBaslik" in stats && stats.altBaslik && (
          <p className="section-lead">{stats.altBaslik}</p>
        )}
      </div>

      {showHighlight && "vurgu" in stats && stats.vurgu && (
        <div className="mt-8 ink-panel px-6 py-7 sm:px-8">
          <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-coral">
            Bekleyen gençler
          </p>
          <h3 className="relative mt-3 max-w-3xl text-2xl font-extrabold tracking-tight sm:text-3xl">
            {stats.vurgu.baslik}
          </h3>
          <p className="relative mt-3 max-w-2xl text-sm leading-relaxed text-cream/80 sm:text-base">
            {stats.vurgu.metin}
          </p>
          <div className="relative mt-4 text-cream/55">
            <SourceNote>{stats.vurgu.kaynak}</SourceNote>
          </div>
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.items.map((item) => (
          <article
            key={item.rakam}
            className="card-surface p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <p className="text-3xl font-extrabold tracking-tight text-coral sm:text-4xl">
              {item.rakam}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-text">
              {item.aciklama}
            </p>
            <SourceNote>{item.kaynak}</SourceNote>
          </article>
        ))}
      </div>
    </section>
  );
}
