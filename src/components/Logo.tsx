type Props = {
  /** Mark height in px. */
  size?: number;
  withWordmark?: boolean;
  onDark?: boolean;
  className?: string;
};

/**
 * Brand mark recreated from the official logo (flag shield removed on request):
 * red orbit arc + dotted trail + star, climbing airliner, red contrail
 * sweeping through the serif MA monogram.
 */
export default function Logo({
  size = 40,
  withWordmark = true,
  onDark = false,
  className = "",
}: Props) {
  const ink = onDark ? "#ffffff" : "#16305e";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Solid red orbit — strongest on the left, opening upper-right */}
        <path
          d="M 100 14 A 86 86 0 1 0 186 100"
          fill="none"
          stroke="#c8102e"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Dotted continuation of the orbit */}
        <path
          d="M 186 100 A 86 86 0 0 0 155 37"
          fill="none"
          stroke={ink}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="0.1 11"
        />
        {/* Red star */}
        <path
          d="M166 22 l3 6.4 7 .7 -5.3 4.7 1.6 6.8 -6.3 -3.6 -6.3 3.6 1.6 -6.8 -5.3 -4.7 7 -.7 Z"
          fill="#c8102e"
        />

        {/* Contrail sweeping up through the A */}
        <path
          d="M 92 146 C 114 120, 130 98, 154 72"
          fill="none"
          stroke="#c8102e"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* Serif monogram */}
        <text
          x="97"
          y="140"
          textAnchor="middle"
          fontFamily="var(--font-playfair), Georgia, serif"
          fontWeight="700"
          fontSize="92"
          fill={ink}
        >
          MA
        </text>

        {/* Contrail tip re-drawn over the A */}
        <path
          d="M 124 108 C 134 96, 142 86, 152 74"
          fill="none"
          stroke="#c8102e"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Climbing airliner */}
        <g transform="translate(120 84) rotate(-33)">
          {/* fuselage */}
          <path
            d="M0 10 Q5 6 16 5 L46 4 Q56 4 60 7 L63 9 Q64 10.5 61 11.5 L46 13.5 L16 14.5 Q5 14 0 10 Z"
            fill={ink}
          />
          {/* red belly stripe */}
          <path d="M6 12.5 L46 12 L58 10.5 L46 13.5 L16 14.5 Q9 14 6 12.5 Z" fill="#c8102e" />
          {/* tail fin */}
          <path d="M7 8 L1 -4 L8 -4 L16 7 Z" fill="#c8102e" />
          {/* upper wing */}
          <path d="M30 7 L24 -6 L30 -5 L40 6 Z" fill={ink} />
          {/* lower wing */}
          <path d="M26 10 L14 26 L21 27 L36 12 Z" fill={ink} />
          {/* cockpit window */}
          <path d="M52 6.5 L58 8.5" stroke={onDark ? "#16305e" : "#ffffff"} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </svg>
      {withWordmark && (
        <span className="leading-tight">
          <span
            className={`block font-display text-lg font-bold tracking-wide ${
              onDark ? "text-white" : "text-navy-900"
            }`}
          >
            MA CONSULTANT
          </span>
          <span className="block text-[9px] font-semibold uppercase tracking-[0.28em] text-red-600">
            Visa &amp; Immigration Services
          </span>
        </span>
      )}
    </span>
  );
}
