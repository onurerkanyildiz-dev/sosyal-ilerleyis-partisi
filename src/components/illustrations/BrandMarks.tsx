export function TalentMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role="img"
      aria-label="Yetenek sembolü"
    >
      <defs>
        <linearGradient id="tg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#12506B" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E2553B" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <circle cx="120" cy="120" r="108" fill="url(#tg)" />
      <circle
        cx="120"
        cy="120"
        r="78"
        fill="none"
        stroke="#0F2A3A"
        strokeWidth="2"
        opacity="0.35"
      />
      <path
        d="M120 48c18 28 42 48 42 78a42 42 0 1 1-84 0c0-30 24-50 42-78z"
        fill="#0F2A3A"
        opacity="0.9"
      />
      <circle cx="120" cy="126" r="14" fill="#F7F4EE" />
    </svg>
  );
}

export function NetworkMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 180"
      className={className}
      role="img"
      aria-label="Üretim ağı diyagramı"
    >
      <rect width="320" height="180" rx="14" fill="#0F2A3A" />
      <g stroke="#E2553B" strokeWidth="1.5" opacity="0.7">
        <line x1="60" y1="90" x2="160" y2="50" />
        <line x1="60" y1="90" x2="160" y2="130" />
        <line x1="160" y1="50" x2="260" y2="90" />
        <line x1="160" y1="130" x2="260" y2="90" />
      </g>
      <circle cx="60" cy="90" r="16" fill="#E2553B" />
      <circle cx="160" cy="50" r="14" fill="#F7F4EE" />
      <circle cx="160" cy="130" r="14" fill="#F7F4EE" />
      <circle cx="260" cy="90" r="18" fill="#12506B" />
      <text x="52" y="94" fontSize="10" fill="#F7F4EE" fontFamily="sans-serif">
        fikir
      </text>
      <text
        x="244"
        y="94"
        fontSize="10"
        fill="#F7F4EE"
        fontFamily="sans-serif"
      >
        ihracat
      </text>
    </svg>
  );
}

export function BalanceMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 160"
      className={className}
      role="img"
      aria-label="Liyakat dengesi"
    >
      <rect width="280" height="160" rx="14" fill="#F7F4EE" />
      <line
        x1="140"
        y1="36"
        x2="140"
        y2="120"
        stroke="#0F2A3A"
        strokeWidth="4"
      />
      <line
        x1="60"
        y1="56"
        x2="220"
        y2="56"
        stroke="#0F2A3A"
        strokeWidth="4"
      />
      <path d="M60 56 L40 100 H80 Z" fill="#E2553B" opacity="0.85" />
      <path d="M220 56 L200 100 H240 Z" fill="#12506B" opacity="0.85" />
      <circle cx="140" cy="36" r="8" fill="#0F2A3A" />
      <text x="34" y="124" fontSize="11" fill="#4A5660" fontFamily="sans-serif">
        torpil
      </text>
      <text
        x="196"
        y="124"
        fontSize="11"
        fill="#4A5660"
        fontFamily="sans-serif"
      >
        liyakat
      </text>
    </svg>
  );
}

export function FreedomMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 160"
      className={className}
      role="img"
      aria-label="Üç serbestlik"
    >
      <rect width="280" height="160" rx="14" fill="#0F2A3A" />
      {[
        [70, "Hayat"],
        [140, "Yol"],
        [210, "Fikir"],
      ].map(([x, label], i) => (
        <g key={label as string}>
          <circle
            cx={x as number}
            cy="72"
            r="28"
            fill={i === 1 ? "#E2553B" : "#12506B"}
            opacity="0.95"
          />
          <text
            x={(x as number) - 18}
            y="76"
            fontSize="11"
            fill="#F7F4EE"
            fontFamily="sans-serif"
          >
            {label as string}
          </text>
        </g>
      ))}
      <text
        x="58"
        y="130"
        fontSize="12"
        fill="#F7F4EE"
        opacity="0.7"
        fontFamily="sans-serif"
      >
        Devlet karışmaz — genç karar verir
      </text>
    </svg>
  );
}

export function RoadmapMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 120"
      className={className}
      role="img"
      aria-label="Beş soruluk yol haritası"
    >
      <rect width="360" height="120" rx="14" fill="#F7F4EE" />
      <line
        x1="36"
        y1="60"
        x2="324"
        y2="60"
        stroke="#0F2A3A"
        strokeWidth="3"
        opacity="0.25"
      />
      {[36, 108, 180, 252, 324].map((x, i) => (
        <g key={x}>
          <circle
            cx={x}
            cy="60"
            r="14"
            fill={i === 0 ? "#E2553B" : "#0F2A3A"}
          />
          <text
            x={x - 3}
            y="64"
            fontSize="11"
            fill="#F7F4EE"
            fontFamily="sans-serif"
          >
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}
