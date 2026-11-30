"use client";

import { useMemo } from "react";

type ShareBarProps = {
  title: string;
  path: string;
};

export function ShareBar({ title, path }: ShareBarProps) {
  const url = useMemo(() => {
    if (typeof window === "undefined") return path;
    return `${window.location.origin}${path}`;
  }, [path]);

  const encoded = encodeURIComponent(url);
  const text = encodeURIComponent(title);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium text-muted">Paylaş:</span>
      <a
        className="btn-secondary px-3 py-2 text-xs"
        href={`https://twitter.com/intent/tweet?url=${encoded}&text=${text}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        X
      </a>
      <a
        className="btn-secondary px-3 py-2 text-xs"
        href={`https://wa.me/?text=${text}%20${encoded}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp
      </a>
      <button
        type="button"
        className="btn-secondary px-3 py-2 text-xs"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(
              typeof window !== "undefined"
                ? `${window.location.origin}${path}`
                : path,
            );
          } catch {
            /* stub */
          }
        }}
      >
        Bağlantıyı kopyala
      </button>
      <span className="text-xs text-muted">
        Instagram story görseli: OG stub (1080×1350)
      </span>
    </div>
  );
}
