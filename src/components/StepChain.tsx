const steps = [
  {
    title: "Başvuru",
    text: "e-Devlet'ten. Sermaye, kefil, diploma istenmez.",
  },
  {
    title: "Üretim kampı",
    text: "6 hafta, konaklamalı, harcırahlı.",
  },
  {
    title: "Araç ve alan",
    text: "Arazi, atölye, ekipman. Bedelsiz kullanım hakkı.",
  },
  {
    title: "Teknik destek",
    text: "3 yıl mentor ve uzman hattı.",
  },
  {
    title: "Üretim",
    text: "İlk sezonun girdisi ve sigortası kamudan.",
  },
  {
    title: "Pazar ve ihracat",
    text: "Ortak marka, lojistik, alıcı eşleştirme.",
  },
  {
    title: "İyiliği devret",
    text: "Ücret yok. İki yeni gence mentorluk.",
  },
];

export function StepChain() {
  return (
    <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="relative rounded-card border border-ink/10 bg-white/80 p-5 shadow-soft"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-coral">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-2 text-lg font-bold text-ink">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
