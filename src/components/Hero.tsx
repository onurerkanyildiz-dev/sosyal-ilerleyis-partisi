import Link from "next/link";
import { TalentMark } from "@/components/illustrations/BrandMarks";
import { sabitler } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10 atmosphere" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-28 top-8 -z-10 h-[28rem] w-[28rem] animate-drift rounded-full bg-info/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-[32rem] w-[32rem] animate-drift rounded-full bg-coral/15 blur-3xl [animation-delay:5s]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-cream to-transparent"
      />

      <div className="container-site grid min-h-[calc(100svh-4.5rem)] items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="max-w-4xl">
          <p className="animate-fade-up eyebrow">{sabitler.partiAdi}</p>
          <p className="animate-fade-up mt-6 max-w-2xl text-lg font-medium leading-snug text-info sm:text-xl">
            {sabitler.acilissorusu}
          </p>
          <h1 className="animate-fade-up-delay mt-5 text-5xl font-extrabold leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-8xl">
            {sabitler.slogan}
          </h1>
          <p className="animate-fade-up-delay-2 mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-xl">
            {sabitler.tagline}
          </p>
          <div className="animate-fade-up-delay-2 mt-10 flex flex-wrap gap-3">
            <Link href="/katil" className="btn-primary">
              Gönüllü ol
            </Link>
            <Link href="/uret-turkiye" className="btn-secondary">
              Üret Türkiye&apos;yi keşfet
            </Link>
          </div>
        </div>
        <div className="animate-fade-in hidden justify-center lg:flex">
          <TalentMark className="w-64 animate-drift xl:w-72" />
        </div>
      </div>
    </section>
  );
}
