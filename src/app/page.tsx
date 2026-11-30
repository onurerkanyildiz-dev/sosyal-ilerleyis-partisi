import Link from "next/link";
import { Hero } from "@/components/Hero";
import { LineGrid } from "@/components/LineGrid";
import { PillarTriad } from "@/components/PillarTriad";
import { ProblemCard } from "@/components/ProblemCard";
import { StatStrip } from "@/components/StatStrip";
import { eksikler, featuredEksikSlugs, sabitler } from "@/lib/content";

export default function HomePage() {
  const featured = featuredEksikSlugs
    .map((slug) => eksikler.find((item) => item.slug === slug))
    .filter(Boolean);

  return (
    <>
      <Hero />

      <section className="container-site py-6 sm:py-8">
        <div className="ink-panel px-6 py-10 sm:px-10 sm:py-12">
          <p className="relative eyebrow !text-coral">Manifesto</p>
          <h2 className="relative mt-4 max-w-3xl text-2xl font-extrabold tracking-tight sm:text-4xl">
            {sabitler.manifesto.baslik}
          </h2>
          <p className="relative mt-5 max-w-3xl text-base leading-relaxed text-cream/80 sm:text-lg">
            {sabitler.manifesto.govde}
          </p>
          <p className="relative mt-6 text-sm text-cream/60">
            {sabitler.acilissorusuAlt}
          </p>
        </div>
      </section>

      <StatStrip />
      <PillarTriad />

      <section className="container-site py-16 sm:py-20">
        <div className="max-w-3xl">
          <p className="eyebrow">Üret Türkiye</p>
          <h2 className="section-title mt-3">
            Fikrin var mı? Gerisini devlet yürür.
          </h2>
          <p className="section-lead">
            Bir fikri olan genç ile ihracat yapan bir üretici arasındaki yolun
            tamamı ücretsiz. Karşılığında tek bir şey istiyoruz: iki yeni gence
            mentorluk.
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

      <section className="border-y border-ink/10 bg-white/50 py-16 sm:py-20">
        <div className="container-site">
          <div className="max-w-3xl">
            <p className="eyebrow">11 eksik</p>
            <h2 className="section-title mt-3">Eksikler ve çözümler</h2>
            <p className="section-lead">
              Her biri için bir veri, ölçülebilir bir çözüm.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {featured.map(
              (item) =>
                item && <ProblemCard key={item.slug} item={item} featured />,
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
        </div>
        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {sabitler.vizyon2035.map((line) => (
            <li
              key={line}
              className="card-surface flex gap-4 p-5 text-sm leading-relaxed text-text sm:text-base"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
              {line}
            </li>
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
          <p className="relative mt-4 text-lg text-cream/75">
            Para değil, yetenek. Sıra sende.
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
