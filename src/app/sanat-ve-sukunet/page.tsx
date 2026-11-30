import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Sanat ve sükûnet",
};

const party = [
  "Hakaret ve nefret dili disiplin konusudur",
  "Mitingler konser, sergi ve açık hava tiyatrosuyla birlikte",
  "Süreli toplantılar ve yazılı gerekçeli kararlar",
];

const state = [
  "Her ilçede gençlere ücretsiz sanat evi",
  "Yeni kamu binalarında genç sanatçılara pay",
  "Bekleme süresine üst sınır, sade resmi dil",
  "30 yaş altına ücretsiz psikolojik destek",
  'Her düzenlemeye "stres testi"',
];

export default function SanatVeSukunetPage() {
  return (
    <>
      <PageHero
        eyebrow="Nasıl yöneteceğiz"
        title="Bağırmadan yöneten Türkiye."
        lead="Sanat temelli yönetim, devletin gençlerle bağırarak değil, estetikle ve saygıyla konuşması demektir."
      />
      <section className="container-site grid gap-6 py-14 sm:py-16 lg:grid-cols-2">
        <article className="rounded-card border border-ink/10 bg-white/80 p-6 shadow-soft sm:p-8">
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
        <article className="rounded-card bg-ink p-6 text-cream sm:p-8">
          <h2 className="text-xl font-extrabold">Devlette</h2>
          <ul className="mt-5 space-y-3">
            {state.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-cream/85">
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
