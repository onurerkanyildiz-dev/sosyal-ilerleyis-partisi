import Link from "next/link";
import { ShareBar } from "@/components/ShareBar";
import { SourceNote } from "@/components/SourceNote";
import { SalaryCalculator } from "@/components/SalaryCalculator";
import type { Eksik } from "@/lib/content";

export function ProblemDetail({ item }: { item: Eksik }) {
  return (
    <div className="container-site py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-info">
        Eksik {item.no}
      </p>
      <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
        {item.baslik}
      </h1>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <article className="rounded-card bg-ink p-6 text-cream sm:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-coral">
            Sorun
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream/90">
            {item.sorun}
          </p>
          <div className="mt-6 border-t border-white/10 pt-4 text-cream/70">
            <SourceNote>{item.kaynak}</SourceNote>
          </div>
        </article>

        <article className="card-surface border border-ink/10 p-6 sm:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-info">
            Çözümümüz
          </h2>
          <ul className="mt-4 space-y-3">
            {item.cozumler.map((cozum) => (
              <li
                key={cozum}
                className="flex gap-3 text-sm leading-relaxed text-text"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                <span>{cozum}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      {"etkilesim" in item && item.etkilesim === "maas-hesaplayici" && (
        <div className="mt-10">
          <SalaryCalculator />
        </div>
      )}

      <div className="mt-10 flex flex-col gap-6 border-t border-ink/10 pt-8">
        <Link href="/katil#fikir-borsasi" className="btn-primary w-fit">
          Bu konuda fikrin var mı? Fikir Borsası&apos;na yaz
        </Link>
        <ShareBar title={item.baslik} path={`/eksikler/${item.slug}`} />
      </div>
    </div>
  );
}
