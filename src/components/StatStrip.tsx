import { SourceNote } from "@/components/SourceNote";
import { stats } from "@/lib/content";

export function StatStrip({
  title = stats.baslik,
}: {
  title?: string;
}) {
  return (
    <section className="container-site py-16 sm:py-20">
      <h2 className="section-title max-w-3xl">{title}</h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.items.map((item, index) => (
          <article
            key={item.rakam}
            className="card-surface border border-ink/5 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
            style={{ animationDelay: `${index * 80}ms` }}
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
