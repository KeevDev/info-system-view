// Bus intermunicipal ilustrado (vista lateral) en la paleta de SystemView.
export function Bus({ className = "", tono = "claro" }: { className?: string; tono?: "claro" | "azul" }) {
  const cuerpo = tono === "claro" ? "#ffffff" : "#1e88c8"
  const franja = tono === "claro" ? "#1e88c8" : "#ffffff"
  return (
    <svg viewBox="0 0 340 120" className={className} aria-hidden="true">
      <ellipse cx="170" cy="112" rx="160" ry="6" fill="#000" opacity=".25" />
      <path d="M18 22 Q18 10 32 10 H300 Q318 10 324 26 L332 58 Q334 66 334 74 V92 Q334 100 326 100 H22 Q14 100 14 92 V30 Q14 22 18 22Z" fill={cuerpo} />
      <path d="M14 70 H334 V80 H14Z" fill={franja} />
      <path d="M14 82 H334 V86 H14Z" fill="#764ba2" opacity=".85" />
      <g fill="#0a2f5c">
        <rect x="30" y="22" width="42" height="34" rx="5" />
        <rect x="78" y="22" width="42" height="34" rx="5" />
        <rect x="126" y="22" width="42" height="34" rx="5" />
        <rect x="174" y="22" width="42" height="34" rx="5" />
        <rect x="222" y="22" width="42" height="34" rx="5" />
        <path d="M272 22 H306 Q314 22 318 30 L326 58 H272Z" />
      </g>
      <g fill="#4facfe" opacity=".35">
        <path d="M34 26 H52 L40 52 H34Z" /><path d="M82 26 H100 L88 52 H82Z" /><path d="M130 26 H148 L136 52 H130Z" />
        <path d="M178 26 H196 L184 52 H178Z" /><path d="M226 26 H244 L232 52 H226Z" /><path d="M276 26 H300 L286 54 H276Z" />
      </g>
      <rect x="280" y="62" width="10" height="34" rx="2" fill="#0a2f5c" opacity=".25" />
      <circle cx="328" cy="88" r="4" fill="#ffd166" />
      <rect x="16" y="84" width="6" height="6" rx="1" fill="#ef4444" />
      <g>
        <circle cx="78" cy="100" r="16" fill="#0b1626" />
        <g className="rueda"><circle cx="78" cy="100" r="8" fill="#9aa8b8" /><path d="M78 92 V108 M70 100 H86" stroke="#4b5a6b" strokeWidth="2" /></g>
        <circle cx="272" cy="100" r="16" fill="#0b1626" />
        <g className="rueda"><circle cx="272" cy="100" r="8" fill="#9aa8b8" /><path d="M272 92 V108 M264 100 H280" stroke="#4b5a6b" strokeWidth="2" /></g>
      </g>
    </svg>
  )
}

// Carretera con montañas (paisaje cafetero) y buses que pasan.
export function Carretera() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-10 h-28 w-full">
        <path d="M0 120 C120 60 220 70 320 95 C430 122 520 40 660 60 C800 80 860 120 980 90 C1100 60 1200 30 1320 70 C1380 90 1420 100 1440 96 V160 H0Z" fill="#0a2f5c" opacity=".55" />
        <path d="M0 140 C160 100 300 120 420 130 C560 142 700 96 860 112 C1020 128 1180 98 1440 120 V160 H0Z" fill="#012144" opacity=".9" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-12 bg-[#06172e]">
        <svg className="absolute inset-x-0 top-1/2 h-1 w-full -translate-y-1/2" preserveAspectRatio="none" viewBox="0 0 1440 4">
          <line className="rayas" x1="0" y1="2" x2="1440" y2="2" stroke="#ffd166" strokeWidth="3" strokeDasharray="40 40" opacity=".6" />
        </svg>
      </div>
      <div className="bus-recorre absolute bottom-3 left-0"><Bus className="h-16 w-auto md:h-20" /></div>
      <div className="bus-recorre-lento absolute bottom-5 left-0 opacity-80"><Bus className="h-10 w-auto md:h-12" tono="azul" /></div>
    </div>
  )
}
