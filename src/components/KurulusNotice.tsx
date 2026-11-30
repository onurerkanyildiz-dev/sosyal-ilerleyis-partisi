export function KurulusNotice({ className = "" }: { className?: string }) {
  return (
    <div
      role="status"
      className={`rounded-card border border-info/20 bg-info/5 px-4 py-3 text-sm text-info ${className}`}
    >
      <strong className="font-semibold">Kuruluş aşaması:</strong> Bu formlar şu
      an canlıya bağlı değildir. KVKK metinleri ve hukuki onay tamamlanana kadar
      kişisel veri saklanmaz; gönderimler yalnızca arayüz demosudur.
    </div>
  );
}
