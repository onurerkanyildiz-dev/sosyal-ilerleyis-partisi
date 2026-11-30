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
      <div aria-hidden className="absolute inset-0 -z-10 atmosphere" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-0 -z-10 h-64 w-64 animate-drift rounded-full bg-coral/10 blur-3xl"
      />
      <div className="container-site py-14 sm:py-16 lg:py-20">
        {eyebrow && <p className="animate-fade-up eyebrow">{eyebrow}</p>}
        <h1 className="animate-fade-up-delay mt-4 max-w-4xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {lead && (
          <p className="animate-fade-up-delay-2 section-lead">{lead}</p>
        )}
      </div>
    </header>
  );
}
