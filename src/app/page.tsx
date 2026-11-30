import Link from "next/link";
import { Hero } from "@/components/Hero";
import { LineGrid } from "@/components/LineGrid";
import { PillarTriad } from "@/components/PillarTriad";
import { ProblemCard } from "@/components/ProblemCard";
import { StatStrip } from "@/components/StatStrip";
import { eksikler, featuredEksikSlugs } from "@/lib/content";

export default function HomePage() {
  const featured = featuredEksikSlugs
    .map((slug) => eksikler.find((item) => item.slug === slug))
    .filter(Boolean);

  return (
    <>
      <Hero />
      <StatStrip />
      <PillarTriad />

      <section className="container-site py-16 sm:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-info">
            Üret Türkiye
          </p>
          <h2 className="section-title mt-3">
            Fikrin var mı? Gerisini devlet yürür.
          </h2>
          <p className="section-lead">
            Başvurudan ihracata kadar 7 adım. Ücretsiz eğitim, alan, ekipman, 3
            yıl teknik destek ve pazar desteği. Karşılığında tek bir şey
            isteniyor: iki yeni gence mentorluk.
          </p>
        </div>
        <div className="mt-10">
          <LineGrid compact />
        </div>
        <div className="mt-8">
          <Link href="/uret-turkiye" className="btn-secondary">
            Programı incele
          </Link>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white/40 py-16 sm:py-20">
        <div className="container-site">
          <div className="max-w-3xl">
            <h2 className="section-title">Eksikler ve çözümler</h2>
            <p className="section-lead">
              11 eksikten üçü. Her birinin yanında veri, her çözümün yanında
              ölçülebilir bir hedef.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {featured.map(
              (item) => item && <ProblemCard key={item.slug} item={item} featured />,
            )}
          </div>
          <div className="mt-8">
            <Link href="/eksikler" className="btn-secondary">
              Tüm eksikleri ve çözümleri gör
            </Link>
          </div>
        </div>
      </section>

      <section className="container-site py-20">
        <div className="relative overflow-hidden rounded-card bg-ink px-6 py-12 text-cream sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-coral/20 blur-3xl"
          />
          <h2 className="relative max-w-3xl text-2xl font-extrabold tracking-tight sm:text-4xl">
            Herkes gençlere iş vaat ediyor. Biz gençleri işveren yapmayı vaat
            ediyoruz.
          </h2>
          <Link href="/katil" className="btn-primary relative mt-8">
            Gönüllü ol
          </Link>
        </div>
      </section>
    </>
  );
}
