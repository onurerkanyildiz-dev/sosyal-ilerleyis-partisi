import Link from "next/link";
import { FiveQuestions } from "@/components/FiveQuestions";
import { Hero } from "@/components/Hero";
import { LineGrid } from "@/components/LineGrid";
import { PillarTriad } from "@/components/PillarTriad";
import { ProblemCard } from "@/components/ProblemCard";
import { Reveal } from "@/components/Reveal";
import { StatStrip } from "@/components/StatStrip";
import { Callout } from "@/components/Callout";
import { NetworkMark, TalentMark } from "@/components/illustrations/BrandMarks";
import { eksikler, featuredEksikSlugs, sabitler } from "@/lib/content";

export default function HomePage() {
  const featured = featuredEksikSlugs
    .map((slug) => eksikler.find((item) => item.slug === slug))
    .filter(Boolean);

  return (
    <>
      <Hero />
      <FiveQuestions />

      <section className="container-site py-6 sm:py-8">
        <Reveal>
          <div className="grid items-center gap-8 overflow-hidden rounded-card bg-ink px-6 py-10 text-cream sm:px-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">
                Manifesto
              </p>
              <h2 className="mt-4 max-w-3xl text-2xl font-extrabold tracking-tight sm:text-4xl">
                {sabitler.manifesto.baslik}
              </h2>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream/80 sm:text-lg">
                {sabitler.manifesto.govde}
              </p>
              <p className="mt-6 text-sm text-cream/60">
                {sabitler.acilissorusuAlt}
              </p>
            </div>
            <TalentMark className="mx-auto w-48 sm:w-56" />
          </div>
        </Reveal>
      </section>

      <StatStrip />
      <PillarTriad />

      <section className="container-site py-14 sm:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow">Üret Türkiye</p>
            <h2 className="section-title mt-3">
              Fikrin var mı? Gerisini devlet yürür.
            </h2>
            <p className="section-lead">
              Bir fikri olan genç ile ihracat yapan bir üretici arasındaki yolun
              tamamı ücretsiz. Sermaye, kefil, diploma istenmez. Karşılığında tek
              şey: iki yeni gence mentorluk.
            </p>
            <Callout tone="info" title="Neden böyle?">
              Gençlere iş vaat etmek yetmez. Onları üretici yapan bir kamu
              altyapısı gerekir: eğitim, alan, mentor, pazar. Bu program iktidarda
              uygulanacak bir devlet önerisidir.
            </Callout>
            <div className="mt-6">
              <Link href="/uret-turkiye" className="btn-secondary">
                7 adımı ve 10 hattı incele
              </Link>
            </div>
          </div>
          <Reveal delay={100}>
            <NetworkMark className="w-full" />
            <div className="mt-6">
              <LineGrid compact />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white/50 py-16 sm:py-20">
        <div className="container-site">
          <div className="max-w-3xl">
            <p className="eyebrow">11 eksik</p>
            <h2 className="section-title mt-3">Sorun → çözüm → ölçüm</h2>
            <p className="section-lead">
              Her eksik sayfasında sorunu, gençler için önemini, çözüm adımlarını
              ve ölçülebilir hedefi bulursunuz.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {featured.map(
              (item) =>
                item && (
                  <Reveal key={item.slug}>
                    <ProblemCard item={item} featured />
                  </Reveal>
                ),
            )}
          </div>
          <div className="mt-8">
            <Link href="/eksikler" className="btn-secondary">
              Tüm eksikleri ve çözümleri gör
            </Link>
          </div>
        </div>
      </section>

      <section className="container-site py-16 sm:py-20">
        <div className="max-w-3xl">
          <p className="eyebrow">Hayal edin</p>
          <h2 className="section-title mt-3">2035&apos;te sıradan bir sabah</h2>
          <p className="section-lead">
            Hedefimiz soyut bir ütopya değil; ölçülebilir bir sabah. Aşağıdaki
            her cümle bir göstergeye bağlanır.
          </p>
        </div>
        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {sabitler.vizyon2035.map((line, index) => (
            <Reveal key={line} delay={index * 60}>
              <li className="card-surface flex gap-4 p-5 text-sm leading-relaxed text-text sm:text-base">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                {line}
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="container-site pb-20">
        <div className="ink-panel px-6 py-12 sm:px-12 sm:py-16">
          <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-coral">
            Davet
          </p>
          <h2 className="relative mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            {sabitler.cta}
          </h2>
          <p className="relative mt-4 max-w-2xl text-base text-cream/75 sm:text-lg">
            Para değil, yetenek. Sıra sende. Gönüllü ol, fikrini yaz veya Gölge
            Kabine’ye başvur — formlar kuruluş aşamasında stub’dır; kişisel veri
            saklanmaz.
          </p>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <Link href="/katil" className="btn-primary">
              Gönüllü ol
            </Link>
            <Link
              href="/katil#fikir-borsasi"
              className="btn-secondary border-white/20 bg-white/10 text-cream hover:bg-white/20"
            >
              Fikrini yaz
            </Link>
            <Link
              href="/katil#golge-kabine"
              className="btn-secondary border-white/20 bg-white/10 text-cream hover:bg-white/20"
            >
              Aday ol
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
