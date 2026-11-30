const pillars = [
  {
    title: "Üret",
    text: "Devletin işi gençlerden vergi toplamak değil, onları üretici yapmak.",
  },
  {
    title: "Özgürleş",
    text: "Hayatına, yoluna ve fikrine devlet karışmaz.",
  },
  {
    title: "Yönet",
    text: "Parası olan değil, kabiliyeti olan yönetir.",
  },
];

export function PillarTriad() {
  return (
    <section className="container-site py-8 sm:py-12">
      <div className="grid gap-4 md:grid-cols-3">
        {pillars.map((pillar) => (
          <article
            key={pillar.title}
            className="rounded-card border border-ink/10 bg-ink p-6 text-cream transition duration-300 hover:bg-[#143447]"
          >
            <h3 className="text-xl font-extrabold tracking-tight text-coral">
              {pillar.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-cream/80">
              {pillar.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
