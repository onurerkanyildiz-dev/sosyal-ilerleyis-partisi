import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProblemCard } from "@/components/ProblemCard";
import { eksikler } from "@/lib/content";

export const metadata: Metadata = {
  title: "Eksikler ve çözümler",
};

export default function EksiklerPage() {
  return (
    <>
      <PageHero
        eyebrow="11 eksik"
        title="Eksikler ve çözümler"
        lead="Türkiye'nin 11 eksiği. Her birinin yanında bir veri, her çözümün yanında ölçülebilir bir hedef var."
      />
      <section className="container-site py-14 sm:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {eksikler.map((item) => (
            <ProblemCard key={item.slug} item={item} />
          ))}
        </div>
      </section>
    </>
  );
}
