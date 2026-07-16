type Props = {
  /** Mark height in px. */
  size?: number;
  withWordmark?: boolean;
  onDark?: boolean;
  className?: string;
};

/** Recreated brand mark: red swoosh arc + plane + serif MA monogram. */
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
        {/* Red swoosh — open arc with the gap at the upper right */}
        <path
          d="M 152 35 A 86 86 0 1 0 184 116"
          fill="none"
          stroke="#c8102e"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Plane flying through the gap, tangent to the arc */}
        <g transform="translate(158 62) rotate(-38)">
          <path d="M0 9 L34 0 L12 9 L34 18 Z" fill={ink} />
        </g>
        {/* Serif monogram */}
        <text
          x="100"
          y="136"
          textAnchor="middle"
          fontFamily="var(--font-playfair), Georgia, serif"
          fontWeight="700"
          fontSize="92"
          fill={ink}
        >
          MA
        </text>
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
