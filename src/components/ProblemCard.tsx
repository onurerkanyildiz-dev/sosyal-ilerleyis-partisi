import Link from "next/link";
import type { Eksik } from "@/lib/content";

export function ProblemCard({
  item,
  featured = false,
}: {
  item: Eksik;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/eksikler/${item.slug}`}
      className={`group block rounded-card border border-ink/10 bg-white/80 p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-coral/30 hover:shadow-lift ${
        featured ? "sm:p-6" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-info">
          Eksik {item.no}
        </span>
        <span
          aria-hidden
          className="text-coral transition group-hover:translate-x-1"
        >
          →
        </span>
      </div>
      <h3 className="mt-3 text-lg font-bold tracking-tight text-ink">
        {item.baslik}
      </h3>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
        {item.sorun}
      </p>
    </Link>
  );
}
