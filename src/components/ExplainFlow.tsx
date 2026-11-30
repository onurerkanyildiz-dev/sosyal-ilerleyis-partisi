import { Reveal } from "@/components/Reveal";

type Step = {
  label: string;
  title: string;
  text: string;
};

export function ExplainFlow({
  eyebrow = "Nasıl okuyun",
  title,
  steps,
}: {
  eyebrow?: string;
  title?: string;
  steps: Step[];
}) {
  return (
    <section className="container-site py-10 sm:py-12">
      {(eyebrow || title) && (
        <div className="mb-8 max-w-3xl">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          {title && <h2 className="section-title mt-3">{title}</h2>}
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {steps.map((step, index) => (
          <Reveal key={step.label} delay={index * 80}>
            <article className="relative h-full rounded-card border border-ink/10 bg-white/85 p-5 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-xs font-bold text-cream">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-coral">
                  {step.label}
                </p>
              </div>
              <h3 className="mt-4 text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.text}
              </p>
              {index < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -right-2 top-1/2 hidden text-coral xl:block"
                >
                  →
                </span>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
