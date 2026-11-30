import Link from "next/link";
import { sabitler } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_10%_0%,rgba(18,80,107,0.18),transparent_55%),radial-gradient(90%_70%_at_90%_10%,rgba(226,85,59,0.16),transparent_50%),linear-gradient(180deg,#F7F4EE_0%,#EDE7DC_48%,#F7F4EE_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-10 -z-10 h-72 w-72 animate-drift rounded-full bg-info/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 -z-10 h-80 w-80 animate-drift rounded-full bg-coral/10 blur-3xl [animation-delay:4s]"
      />

      <div className="container-site flex min-h-[calc(100vh-4.5rem)] flex-col justify-center py-16 sm:py-20">
        <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.22em] text-info sm:text-sm">
          {sabitler.partiAdi}
        </p>
        <h1 className="animate-fade-up-delay mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-7xl">
          {sabitler.slogan}
        </h1>
        <p className="animate-fade-up-delay-2 mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-xl">
          Türkiye&apos;nin her gencine, parasına ya da tanıdığına göre değil,
          yeteneğine göre üretme, yönetme ve özgürce yaşama imkânı.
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
    </section>
  );
}
