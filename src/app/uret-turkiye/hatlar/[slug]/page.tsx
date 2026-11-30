import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LineInterestForm } from "@/components/LineInterestForm";
import { ShareBar } from "@/components/ShareBar";
import { getHat, hatlar } from "@/lib/content";

export function generateStaticParams() {
  return hatlar.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const hat = getHat(slug);
  if (!hat) return { title: "Hat bulunamadı" };
  return { title: hat.ad, description: hat.ozet };
}

export default async function HatDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hat = getHat(slug);
  if (!hat) notFound();

  return (
    <div className="container-site py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-info">
        Hat {hat.no}
      </p>
      <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
        {hat.ad}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        {hat.ozet}
      </p>

      <div className="mt-8 flex flex-wrap gap-3 text-sm">
        <span className="rounded-card bg-ink px-3 py-2 text-cream">
          Çözdüğü eksik: {hat.eksik}
        </span>
        {hat.eksikSlug && (
          <Link
            href={`/eksikler/${hat.eksikSlug}`}
            className="rounded-card border border-ink/15 bg-white px-3 py-2 text-ink"
          >
            İlgili eksik sayfası →
          </Link>
        )}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="rounded-card border border-ink/10 bg-white/80 p-6 shadow-soft">
          <h2 className="text-lg font-bold text-ink">Bu hatta ne üretilebilir?</h2>
          <ul className="mt-4 space-y-2">
            {hat.ornekler.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">
            Liste dijital ekip tarafından zenginleştirilecek.
          </p>
        </section>

        <section className="rounded-card bg-ink p-6 text-cream">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-coral">
            Temsili örnek
          </p>
          <p className="mt-4 text-sm leading-relaxed text-cream/90">
            {hat.hikaye}
          </p>
        </section>
      </div>

      <LineInterestForm hatAd={hat.ad} />

      <div className="mt-8">
        <ShareBar title={hat.ad} path={`/uret-turkiye/hatlar/${hat.slug}`} />
      </div>
    </div>
  );
}
