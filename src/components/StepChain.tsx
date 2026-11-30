const steps = [
  {
    title: "Başvuru",
    text: "e-Devlet’ten. Sermaye, kefil, diploma yok.",
  },
  {
    title: "Kamp",
    text: "6 hafta, konaklamalı, harcırahlı eğitim.",
  },
  {
    title: "Alan",
    text: "Arazi, atölye, ekipman. Bedelsiz kullanım.",
  },
  {
    title: "Destek",
    text: "3 yıl mentor ve uzman hattı.",
  },
  {
    title: "Üretim",
    text: "İlk sezonun girdisi ve sigortası kamudan.",
  },
  {
    title: "Pazar",
    text: "Ortak marka, lojistik, alıcı eşleştirme.",
  },
  {
    title: "Devret",
    text: "Ücret yok. İki gence mentorluk.",
  },
];

export function StepChain() {
  return (
    <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="card-surface relative p-5">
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
