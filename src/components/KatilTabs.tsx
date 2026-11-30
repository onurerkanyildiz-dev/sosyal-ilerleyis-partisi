"use client";

import { useEffect, useState } from "react";
import { IdeaExchange } from "@/components/IdeaExchange";
import { ShadowCabinetForm } from "@/components/ShadowCabinetForm";
import { VolunteerForm } from "@/components/VolunteerForm";

const tabs = [
  { id: "gonullu", label: "Gönüllü ol" },
  { id: "fikir-borsasi", label: "Fikir Borsası" },
  { id: "golge-kabine", label: "Gölge Kabine" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function KatilTabs() {
  const [tab, setTab] = useState<TabId>("gonullu");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "fikir-borsasi" || hash === "golge-kabine" || hash === "gonullu") {
      setTab(hash);
    }
  }, []);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Katılım formları"
        className="flex flex-wrap gap-2 border-b border-ink/10 pb-4"
      >
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={`rounded-card px-4 py-2.5 text-sm font-semibold transition ${
              tab === item.id
                ? "bg-ink text-cream"
                : "bg-white text-muted hover:text-ink"
            }`}
            onClick={() => {
              setTab(item.id);
              window.history.replaceState(null, "", `#${item.id}`);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-8" role="tabpanel">
        {tab === "gonullu" && <VolunteerForm />}
        {tab === "fikir-borsasi" && <IdeaExchange />}
        {tab === "golge-kabine" && <ShadowCabinetForm />}
      </div>
    </div>
  );
}
