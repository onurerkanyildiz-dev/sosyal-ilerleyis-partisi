import type { Metadata } from "next";
import { CompareTable } from "@/components/CompareTable";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "SİP, sağ-sol ekseninin dışında duran bir üretim ve liyakat hareketidir.",
};

export default function HakkimizdaPage() {
  return (
    <>
      <PageHero
        eyebrow="Biz kimiz"
        title="Üretim ve liyakat hareketi"
        lead='SİP, sağ-sol ekseninin dışında duran bir üretim ve liyakat hareketidir. Sorduğumuz soru "kimden alalım?" değil, "kimi üretici yapalım?".'
      />

      <section className="container-site py-14 sm:py-16">
        <h2 className="section-title">Biz / Biz değiliz</h2>
        <div className="mt-8">
          <CompareTable />
        </div>
      </section>

      <section className="container-site pb-14 sm:pb-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-card border border-ink/10 bg-white/80 p-6 shadow-soft sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-info">
              Kurucu
            </p>
            <h2 className="mt-3 text-2xl font-extrabold text-ink">
              [Kurucu adı], ekonomist
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Kısa biyografi ve &quot;Neden bu hareketi başlattım?&quot; metni
              burada yer alacak. Bu bölüm kurucu tarafından yazılacaktır.
            </p>
            <p className="mt-4 rounded-card bg-cream px-4 py-3 text-sm text-info">
              Placeholder: kurucu biyografisi bekleniyor.
            </p>
          </article>

          <article className="rounded-card bg-ink p-6 text-cream sm:p-8">
            <h2 className="text-2xl font-extrabold">İletişim ilkelerimiz</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-cream/85">
              <li>Politikaya eleştiri, kişiye hakaret yok.</li>
              <li>Her vaat bir rakam ve tarihle.</li>
              <li>
                Üç dakika testi: 18 yaşındaki biri üç dakikada anlayıp
                anlatamıyorsa paylaşım hazır değildir.
              </li>
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}
