import Link from "next/link";
import { hatlar, type Hat } from "@/lib/content";

export function LineGrid({
  items = hatlar,
  compact = false,
}: {
  items?: Hat[];
  compact?: boolean;
}) {
  return (
    <div
      className={`grid gap-3 ${
        compact
          ? "sm:grid-cols-2 lg:grid-cols-5"
          : "sm:grid-cols-2 lg:grid-cols-3"
      }`}
    >
      {items.map((hat) => (
        <Link
          key={hat.slug}
          href={`/uret-turkiye/hatlar/${hat.slug}`}
          className="group rounded-card border border-ink/10 bg-white/80 p-4 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-info/30 hover:shadow-lift"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-xs font-bold text-cream">
              {hat.no}
            </span>
            <span className="text-coral opacity-0 transition group-hover:opacity-100">
              →
            </span>
          </div>
          <h3 className="mt-3 text-base font-bold tracking-tight text-ink">
            {hat.ad}
          </h3>
          {!compact && (
            <p className="mt-2 text-sm leading-relaxed text-muted">{hat.ozet}</p>
          )}
        </Link>
      ))}
    </div>
  );
}
