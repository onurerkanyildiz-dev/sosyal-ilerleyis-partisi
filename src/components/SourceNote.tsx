export function SourceNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-2 text-[11px] leading-snug text-muted/80">
      Kaynak: {children}
    </p>
  );
}
