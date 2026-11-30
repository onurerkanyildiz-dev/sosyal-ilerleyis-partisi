const rows = [
  ["Üretimi büyüterek geliri büyüten parti", "Vergiyi artırarak gelir arayan parti"],
  ["Kabiliyetin yönettiği parti", "Paranın ve torpilin yönettiği parti"],
  ["Özgürlüğü genişleten parti", "Gençlerin hayatına karışan parti"],
  ["Sakin, saygılı, estetik siyaset", "Bağıran, kutuplaştıran siyaset"],
  ["Ölçülebilir söz veren parti", "Sloganla yetinen parti"],
  ["Gençlerle birlikte yazan parti", "Gençler adına konuşan parti"],
];

export function CompareTable() {
  return (
    <div className="overflow-hidden rounded-card border border-ink/10 bg-white shadow-soft">
      <div className="grid grid-cols-2 border-b border-ink/10 bg-ink text-sm font-semibold text-cream">
        <div className="px-4 py-3 sm:px-6">Biz</div>
        <div className="border-l border-white/10 px-4 py-3 sm:px-6">
          Biz değiliz
        </div>
      </div>
      {rows.map(([biz, degiliz]) => (
        <div
          key={biz}
          className="grid grid-cols-2 border-b border-ink/5 text-sm last:border-b-0"
        >
          <div className="px-4 py-4 text-text sm:px-6">{biz}</div>
          <div className="border-l border-ink/5 px-4 py-4 text-muted sm:px-6">
            {degiliz}
          </div>
        </div>
      ))}
    </div>
  );
}
