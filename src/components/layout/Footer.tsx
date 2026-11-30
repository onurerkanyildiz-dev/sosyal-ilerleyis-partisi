import Link from "next/link";
import { sabitler } from "@/lib/content";

const footerLinks = [
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "Eksikler", href: "/eksikler" },
  { label: "Üret Türkiye", href: "/uret-turkiye" },
  { label: "SSS", href: "/sss" },
  { label: "Medya", href: "/medya" },
  { label: "Şeffaflık", href: "/seffaflik" },
  { label: "KVKK", href: "/kvkk" },
  { label: "Katıl", href: "/katil" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10 bg-ink text-cream">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/60">
            {sabitler.kisaAd}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
            {sabitler.partiAdi}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/75">
            Türkiye&apos;nin her gencine, parasına ya da tanıdığına göre değil,
            yeteneğine göre üretme, yönetme ve özgürce yaşama imkânı.
          </p>
          <p className="mt-6 text-lg font-bold text-coral">{sabitler.slogan}</p>
        </div>

        <div>
          <p className="text-sm font-semibold text-cream/80">Sayfalar</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-cream/70">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3 text-sm text-cream/55">
            <span>X — yakında</span>
            <span>Instagram — yakında</span>
            <span>YouTube — yakında</span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-xs leading-relaxed text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Bu site kuruluş aşamasındaki bir siyasi hareketin tanıtım
            sitesidir.
          </p>
          <p>
            <Link href="/kvkk" className="underline-offset-2 hover:underline">
              KVKK
            </Link>
            {" · "}
            Veriler yayın öncesi birincil kaynaktan doğrulanacaktır.
          </p>
        </div>
      </div>
    </footer>
  );
}
