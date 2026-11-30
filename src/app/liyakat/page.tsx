import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Liyakat",
};

const party = [
  "Her görev için kriter tablosu ve ilan edilen ağırlıklar",
  "Bağış adaylık getirmez, adaydan ücret alınmaz",
  "Kör ön eleme",
  "Kurucu dahil herkese en fazla 2 dönem",
  "İl ve ilçe başkanlarına yıllık açık performans karnesi",
];

const state = [
  "Açık atama kaydı",
  "Kayıtlı mülakat ve itiraz hakkı",
  "Bağımsız Liyakat Kurulu",
  "Yetenek Kapısı",
  "Siyasetçi maaşı en fazla 4 asgari ücret",
];

export default function LiyakatPage() {
  return (
    <>
      <PageHero
        eyebrow="Nasıl yöneteceğiz"
        title="Liyakat partide başlar."
        lead="Parası olan değil, kabiliyeti olan yönetir. Önce partide, sonra devlette."
      />
      <section className="container-site grid gap-6 py-14 sm:py-16 lg:grid-cols-2">
        <article className="rounded-card border border-ink/10 bg-white/80 p-6 shadow-soft sm:p-8">
          <h2 className="text-xl font-extrabold text-ink">Partide (ilk günden)</h2>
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
          <h2 className="text-xl font-extrabold">Devlette (program vaadi)</h2>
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
