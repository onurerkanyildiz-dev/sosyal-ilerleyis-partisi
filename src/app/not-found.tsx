import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-site flex min-h-[50vh] flex-col items-start justify-center py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-info">
        404
      </p>
      <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
        Sayfa bulunamadı
      </h1>
      <p className="mt-3 max-w-md text-muted">
        Aradığın adres taşınmış veya henüz yayımlanmamış olabilir.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Ana sayfaya dön
      </Link>
    </div>
  );
}
