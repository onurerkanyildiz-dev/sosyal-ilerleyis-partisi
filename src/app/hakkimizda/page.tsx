import type { Metadata } from "next";
import Link from "next/link";
import { CompareTable } from "@/components/CompareTable";
import { PageHero } from "@/components/PageHero";
import { sabitler } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Sağ ya da sol değil: üretim ve liyakat. Sosyal İlerleyiş Partisi.",
};

export default function HakkimizdaPage() {
  return (
    <>
      <PageHero
        eyebrow="Biz kimiz"
        title="Sağ ya da sol değil: üretim ve liyakat"
        lead='SİP, sağ-sol ekseninin dışında duran bir üretim ve liyakat hareketidir. Sorduğumuz soru "kimden alalım?" değil, "kimi üretici yapalım?".'
      />

      <section className="container-site py-10">
        <div className="ink-panel px-6 py-10 sm:px-10">
          <p className="relative eyebrow !text-coral">Manifesto</p>
          <h2 className="relative mt-4 max-w-3xl text-2xl font-extrabold sm:text-3xl">
            {sabitler.manifesto.baslik}
          </h2>
          <p className="relative mt-4 max-w-3xl text-base leading-relaxed text-cream/80">
            {sabitler.manifesto.govde}
          </p>
        </div>
      </section>

      <section className="container-site py-10 sm:py-14">
        <h2 className="section-title">Biz / Biz değiliz</h2>
        <p className="section-lead">Konumumuz net: üretim ve liyakat.</p>
        <div className="mt-8">
          <CompareTable />
        </div>
        <p className="mt-8 text-lg font-semibold text-ink">{sabitler.cta}</p>
      </section>

      <section className="container-site pb-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="card-surface p-6 sm:p-8">
            <p className="eyebrow">Kurucu</p>
            <h2 className="mt-3 text-2xl font-extrabold text-ink">
              [Kurucu adı], ekonomist
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Kısa biyografi, akademik geçmiş ve “Neden bu hareketi başlattım?”
              cümlesi burada yer alacak. Bu bölüm kurucu tarafından yazılacaktır.
            </p>
            <p className="mt-4 rounded-card bg-cream px-4 py-3 text-sm text-info">
              Placeholder: kurucu biyografisi ve fotoğraf bekleniyor.
            </p>
          </article>

          <article className="ink-panel p-6 sm:p-8">
            <h2 className="relative text-2xl font-extrabold">
              İletişim ilkelerimiz
            </h2>
            <ul className="relative mt-5 space-y-3 text-sm leading-relaxed text-cream/85">
              <li>Politikaya eleştiri, kişiye hakaret yok.</li>
              <li>Her vaat bir rakam ve tarihle.</li>
              <li>
                Üç dakika testi: 18 yaşındaki biri üç dakikada anlayıp
                anlatamıyorsa paylaşım hazır değildir.
              </li>
            </ul>
            <Link href="/ilkeler" className="btn-primary relative mt-8">
              Sekiz temel ilke
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
