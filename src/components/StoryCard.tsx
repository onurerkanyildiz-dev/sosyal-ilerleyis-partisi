export function StoryCard({
  title,
  text,
  temsili = true,
}: {
  title: string;
  text: string;
  temsili?: boolean;
}) {
  return (
    <article className="rounded-card border border-ink/10 bg-white/80 p-5 shadow-soft">
      {temsili && (
        <span className="inline-flex rounded-full bg-info/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-info">
          Temsili örnek
        </span>
      )}
      <h3 className="mt-3 text-lg font-bold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
    </article>
  );
}
