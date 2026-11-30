import type { ReactNode } from "react";

export function Callout({
  children,
  tone = "info",
  title,
}: {
  children: ReactNode;
  tone?: "info" | "coral" | "ink";
  title?: string;
}) {
  const tones = {
    info: "border-info/20 bg-info/5 text-info",
    coral: "border-coral/25 bg-coral/5 text-ink",
    ink: "border-ink/15 bg-ink text-cream",
  } as const;

  return (
    <aside className={`rounded-card border px-5 py-4 text-sm leading-relaxed ${tones[tone]}`}>
      {title && (
        <p
          className={`mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${
            tone === "ink" ? "text-coral" : "opacity-80"
          }`}
        >
          {title}
        </p>
      )}
      {children}
    </aside>
  );
}
