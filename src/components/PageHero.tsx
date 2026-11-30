export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <header className="relative isolate overflow-hidden border-b border-ink/10">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_0%_0%,rgba(18,80,107,0.12),transparent_55%),radial-gradient(70%_60%_at_100%_0%,rgba(226,85,59,0.1),transparent_50%),linear-gradient(180deg,#F7F4EE,#EFE9DF)]"
      />
      <div className="container-site py-12 sm:py-16">
        {eyebrow && (
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.18em] text-info">
            {eyebrow}
          </p>
        )}
        <h1 className="animate-fade-up-delay mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        {lead && (
          <p className="animate-fade-up-delay-2 section-lead">{lead}</p>
        )}
      </div>
    </header>
  );
}
