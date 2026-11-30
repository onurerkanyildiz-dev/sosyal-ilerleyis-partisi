import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProblemDetail } from "@/components/ProblemDetail";
import { eksikler, getEksik } from "@/lib/content";

export function generateStaticParams() {
  return eksikler.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getEksik(slug);
  if (!item) return { title: "Eksik bulunamadı" };
  return {
    title: item.baslik,
    description: item.sorun.slice(0, 140),
  };
}

export default async function EksikDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getEksik(slug);
  if (!item) notFound();
  return <ProblemDetail item={item} />;
}
