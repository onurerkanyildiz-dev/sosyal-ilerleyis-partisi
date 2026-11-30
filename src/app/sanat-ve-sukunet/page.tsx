import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Sanat ve sükûnet",
};

const party = [
  "Hakaret ve nefret dili disiplin konusudur",
  "Mitingler konser, sergi ve açık hava tiyatrosuyla birlikte",
  "Süreli toplantılar, yazılı gerekçeli kararlar",
];

const state = [
  "Her ilçede gençlere ücretsiz sanat evi",
  "Kamu dairelerinde bekleme süresine üst sınır, sade dil",
  "30 yaş altına ücretsiz psikolojik destek",
];

export default function SanatVeSukunetPage() {
  return (
    <>
      <PageHero
        eyebrow="Nasıl yöneteceğiz"
        title="Bağırmadan yöneten Türkiye"
        lead="Sanat yönetimin süsü değil, yöntemi. Devlet gençlerle bağırarak değil, saygıyla ve estetikle konuşur."
      />
      <section className="container-site grid gap-6 py-14 sm:py-16 lg:grid-cols-2">
        <article className="card-surface p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-ink">Partide</h2>
          <ul className="mt-5 space-y-3">
            {party.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                {item}
              </li>
            ))}
          </ul>
        </article>
        <article className="ink-panel p-6 sm:p-8">
          <h2 className="relative text-xl font-extrabold">Devlette</h2>
          <ul className="relative mt-5 space-y-3">
            {state.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-relaxed text-cream/85"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                {item}
              </li>
            ))}
          </ul>
        </article>
      </section>
    </>
  );
}
