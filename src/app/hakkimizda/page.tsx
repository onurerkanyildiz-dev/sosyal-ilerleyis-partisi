import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/Callout";
import { CompareTable } from "@/components/CompareTable";
import { ExplainFlow } from "@/components/ExplainFlow";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { TalentMark } from "@/components/illustrations/BrandMarks";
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

      <ExplainFlow
        title="Bizi nasıl okuyun?"
        steps={[
          {
            label: "Sorun",
            title: "Yanlış eksen",
            text: "Gençler “sağ mı sol mu?” diye sorulunca asıl meseleyi kaçırır: üretim, liyakat, özgürlük.",
          },
          {
            label: "Neden önemli",
            title: "Konum netliği",
            text: "Belirsiz konum, belirsiz vaat üretir. Gençler kiminle yürüyeceğini bilmek ister.",
          },
          {
            label: "Çözüm",
            title: "Biz / Biz değiliz",
            text: "Altı satırlık konum tablosu. Manifesto ve iletişim ilkeleriyle desteklenir.",
          },
          {
            label: "Sonuç",
            title: "Ölçülebilir söz",
            text: "Herkes iş vaat eder; biz gençleri işveren yapmayı vaat ederiz — ve bunu rakamla ölçeriz.",
          },
        ]}
      />

      <section className="container-site py-8">
        <Reveal>
          <div className="grid items-center gap-8 overflow-hidden rounded-card bg-ink px-6 py-10 text-cream sm:px-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">
                Manifesto
              </p>
              <h2 className="mt-4 max-w-3xl text-2xl font-extrabold sm:text-3xl">
                {sabitler.manifesto.baslik}
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-cream/80">
                {sabitler.manifesto.govde}
              </p>
            </div>
            <TalentMark className="mx-auto w-44" />
          </div>
        </Reveal>
      </section>

      <section className="container-site py-10 sm:py-14">
        <h2 className="section-title">Biz / Biz değiliz</h2>
        <p className="section-lead">
          Konumumuz net: üretimi büyüten, kabiliyeti yöneten, özgürlüğü
          genişleten, sakin ve ölçülebilir bir siyaset.
        </p>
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
            <Callout tone="info" title="Placeholder">
              Kurucu biyografisi ve fotoğraf bekleniyor. Siyasi figür fotoğrafı
              ana sayfada yer almaz; odak gençlerdedir.
            </Callout>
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
