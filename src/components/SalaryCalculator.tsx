"use client";

import { useMemo, useState } from "react";
import { SourceNote } from "@/components/SourceNote";
import { sabitler } from "@/lib/content";

function formatTRY(value: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(value);
}

export function SalaryCalculator() {
  const [income, setIncome] = useState("28075");
  const monthly = Number(income.replace(",", ".")) || 0;

  const months = useMemo(() => {
    if (monthly <= 0) return null;
    return sabitler.vekilMaasi / monthly;
  }, [monthly]);

  return (
    <section className="rounded-card border border-coral/20 bg-gradient-to-br from-white to-[#FBF7F1] p-6 shadow-soft sm:p-8">
      <h3 className="text-xl font-extrabold tracking-tight text-ink">
        Maaş hesaplayıcı
      </h3>
      <p className="mt-2 text-sm text-muted">
        Aylık gelirini gir. Bir milletvekilinin maaşını senin kaç aylık
        gelirine denk geldiğini gör.
      </p>

      <label className="mt-6 block text-sm font-medium text-ink">
        Aylık net gelirin (TL)
        <input
          type="number"
          min={1}
          inputMode="decimal"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          className="mt-2 w-full rounded-card border border-ink/15 bg-white px-4 py-3 text-base text-text outline-none ring-coral/30 transition focus:border-coral focus:ring-2"
        />
      </label>

      <div className="mt-6 rounded-card bg-ink px-5 py-5 text-cream">
        {months === null ? (
          <p className="text-sm text-cream/80">Geçerli bir gelir gir.</p>
        ) : (
          <p className="text-lg font-semibold leading-snug sm:text-xl">
            Bir milletvekili senin{" "}
            <span className="text-coral">
              {months.toLocaleString("tr-TR", {
                maximumFractionDigits: 1,
              })}{" "}
              aylık
            </span>{" "}
            gelirini bir ayda kazanıyor.
          </p>
        )}
        <p className="mt-3 text-sm text-cream/70">
          Vekil maaşı: {formatTRY(sabitler.vekilMaasi)} · Asgari ücret:{" "}
          {formatTRY(sabitler.asgariUcret)} ({sabitler.tarih})
        </p>
      </div>
      <SourceNote>{sabitler.kaynak}</SourceNote>
    </section>
  );
}
