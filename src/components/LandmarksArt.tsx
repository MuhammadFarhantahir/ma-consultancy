/** Faded line-art world landmarks + flight paths for the hero. Pure SVG, no assets. */
export default function LandmarksArt({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden>
      <svg
        viewBox="0 0 1000 300"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full"
        style={{
          maskImage: "linear-gradient(180deg, transparent 0%, black 45%)",
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, black 45%)",
        }}
      >
        {/* Flight paths */}
        <path
          d="M-20 90 C 220 30, 520 40, 1020 90"
          strokeDasharray="5 9"
          strokeWidth="1.5"
        />
        <path
          d="M-20 150 C 300 110, 700 80, 1020 30"
          strokeDasharray="5 9"
          strokeWidth="1.5"
        />
        <path d="M330 51 l30 -8 -20 8 20 8 z" fill="currentColor" stroke="none" />
        <path d="M760 76 l30 -8 -20 8 20 8 z" fill="currentColor" stroke="none" />

        {/* Eiffel Tower */}
        <path d="M110 95 L82 290 M110 95 L138 290 M110 95 V72 M95 205 Q110 192 125 205 M100 160 Q110 152 120 160 M64 290 Q110 246 156 290" />

        {/* Big Ben */}
        <path d="M248 290 V125 H296 V290 M248 148 H296 M248 125 L272 88 L296 125 M272 88 V70" />
        <circle cx="272" cy="176" r="17" />
        <path d="M272 176 V163 M272 176 L282 181" />

        {/* Statue of Liberty */}
        <path d="M448 290 H508 M456 290 V246 H500 V290" />
        <circle cx="478" cy="192" r="10" />
        <path d="M478 202 V246 M478 212 L456 184 M456 184 L451 166 M449 163 l8 -7 M478 212 L497 204" />
        <path d="M469 185 l-6 -9 M475 182 l-3 -10 M482 182 l3 -10 M488 186 l6 -9" />

        {/* Burj Khalifa */}
        <path d="M650 290 V58 M650 58 V36 M637 290 V112 L650 92 M663 290 V112 L650 92 M624 290 V172 L637 150 M676 290 V172 L663 150 M611 290 V225 L624 205 M689 290 V225 L676 205" />

        {/* Sydney Opera House */}
        <path d="M795 290 Q826 218 880 228 L858 290 Z M858 290 Q884 234 928 244 L908 290 Z M772 290 H950" />
      </svg>
    </div>
  );
}
