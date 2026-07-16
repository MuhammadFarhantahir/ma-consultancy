"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

/** Per-monument gentle bob (origin at its base). */
const bob = (dur: number, delay: number): CSSProperties => ({
  transformBox: "fill-box",
  transformOrigin: "50% 100%",
  animation: `monument-float ${dur}s ease-in-out ${delay}s infinite`,
});

function Cloud({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox="0 0 120 44" className={className} style={style} aria-hidden>
      <path
        d="M14 37 a12 12 0 0 1 2 -22 a16 16 0 0 1 30 -7 a14 14 0 0 1 25 4 a12 12 0 0 1 7 22 q-2 3 -8 3 H22 q-6 0 -8 -3 Z"
        fill="#ffffff"
      />
    </svg>
  );
}

function Plane({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden>
      {/* fuselage — light top, dark belly */}
      <path d="M4 21 Q28 15 52 17 L61 20 Q62 22 58 24 L32 27 Q14 27 4 24 Z" fill="#2c4677" />
      <path d="M6 21 Q28 16 52 18 L58 20 L32 22 Q14 22 6 21 Z" fill="#4a659c" />
      {/* wings */}
      <path d="M26 22 L15 35 L21 36 L37 25 Z" fill="#22406e" />
      <path d="M28 19 L21 7 L27 6 L39 17 Z" fill="#3b5688" />
      {/* brand-red tail fin */}
      <path d="M7 21 L1 10 L7 9 L15 19 Z" fill="#c8102e" />
      {/* window strip */}
      <path d="M32 19.5 L52 18.5" stroke="#f7f5f1" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Dimensional, animated landmark scene for the hero:
 * shaded 2.5D monuments (Liberty & Big Ben prominent) floating in two
 * parallax depth layers, plus planes flying along curved offset-paths.
 */
export default function Monuments() {
  const ref = useRef<HTMLDivElement>(null);

  // Pointer parallax — sets --px/--py on the wrapper; layers consume them.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const stage = el.parentElement ?? el;
    const onMove = (e: MouseEvent) => {
      const r = stage.getBoundingClientRect();
      el.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      el.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    stage.addEventListener("mousemove", onMove);
    return () => stage.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{ perspective: "1100px" }}
    >
      {/* ---- Drifting clouds ---- */}
      <div className="absolute inset-x-0 top-0 h-2/3 overflow-hidden">
        <Cloud
          className="cloud w-36 opacity-80 sm:w-44"
          style={{ top: "8%", animationDuration: "95s", animationDelay: "-30s" }}
        />
        <Cloud
          className="cloud w-24 opacity-60 sm:w-28"
          style={{ top: "30%", animationDuration: "70s", animationDelay: "-55s" }}
        />
        <Cloud
          className="cloud w-16 opacity-50"
          style={{ top: "18%", animationDuration: "115s", animationDelay: "-80s" }}
        />
        <Cloud
          className="cloud w-28 opacity-70 sm:w-32"
          style={{ top: "48%", animationDuration: "85s", animationDelay: "-12s" }}
        />
      </div>

      {/* ---- Back depth layer: faded skyline + flight arcs ---- */}
      <div
        className="absolute inset-x-0 bottom-0 h-48 sm:h-64 lg:h-80"
        style={{
          transform:
            "translate3d(calc(var(--px, 0) * -10px), calc(var(--py, 0) * -5px), 0)",
          transition: "transform 0.5s ease-out",
        }}
      >
        <svg
          viewBox="0 0 1200 420"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full opacity-[0.32]"
        >
          {/* dashed flight arcs */}
          <path d="M-20 120 C 280 40, 620 60, 1220 130" fill="none" stroke="#16305e" strokeWidth="1.5" strokeDasharray="5 9" opacity="0.5" />
          <path d="M-20 210 C 350 140, 750 90, 1220 40" fill="none" stroke="#c8102e" strokeWidth="1.5" strokeDasharray="5 9" opacity="0.35" />
          {/* faded far monuments */}
          <g fill="#3b5688">
            <path d="M215 400 V245 L232 205 L249 245 V400 Z" />
            <path d="M465 400 L490 250 L515 400 Z" />
            <rect x="640" y="290" width="26" height="110" rx="3" />
            <rect x="676" y="320" width="20" height="80" rx="3" />
            <path d="M905 400 V270 L918 240 L931 270 V400 Z" />
            <rect x="1105" y="300" width="24" height="100" rx="3" />
          </g>
        </svg>
      </div>

      {/* ---- Front depth layer: shaded monuments ---- */}
      <div
        className="absolute inset-x-0 bottom-0 h-40 sm:h-56 lg:h-72"
        style={{
          transform:
            "rotateY(calc(var(--px, 0) * 3deg)) rotateX(calc(var(--py, 0) * -2deg)) translate3d(calc(var(--px, 0) * 16px), calc(var(--py, 0) * 8px), 0)",
          transformStyle: "preserve-3d",
          transition: "transform 0.5s ease-out",
        }}
      >
        <svg
          viewBox="0 0 1200 420"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
        >
          {/* ground shadows */}
          <g fill="#16305e" opacity="0.08">
            <ellipse cx="122" cy="404" rx="85" ry="9" />
            <ellipse cx="350" cy="404" rx="75" ry="8" />
            <ellipse cx="600" cy="404" rx="105" ry="9" />
            <ellipse cx="805" cy="404" rx="85" ry="8" />
            <ellipse cx="1015" cy="404" rx="75" ry="9" />
          </g>

          {/* ---- Big Ben (UK) ---- */}
          <g style={bob(7, 0)}>
            <rect x="80" y="378" width="84" height="22" fill="#22406e" rx="2" />
            <rect x="96" y="230" width="38" height="150" fill="#3b5688" />
            <rect x="134" y="230" width="14" height="150" fill="#22406e" />
            <path d="M96 230 h52 v-8 h-52 Z" fill="#1b3560" />
            {/* clock housing */}
            <rect x="88" y="152" width="52" height="72" fill="#41598a" rx="2" />
            <rect x="140" y="152" width="16" height="72" fill="#22406e" rx="2" />
            {/* clock face */}
            <circle cx="117" cy="188" r="21" fill="#f7f5f1" stroke="#16305e" strokeWidth="3" />
            <path d="M117 188 V172 M117 188 L128 194" stroke="#c8102e" strokeWidth="3" strokeLinecap="round" />
            <circle cx="117" cy="188" r="2.5" fill="#16305e" />
            {/* spire */}
            <path d="M88 152 L122 84 L156 152 Z" fill="#2c4677" />
            <path d="M122 84 L156 152 L140 152 Z" fill="#1b3560" />
            <rect x="118" y="64" width="8" height="22" fill="#22406e" rx="3" />
            <circle cx="122" cy="60" r="4" fill="#c8102e" />
          </g>

          {/* ---- Statue of Liberty (USA) ---- */}
          <g style={bob(8, -2.4)}>
            {/* pedestal */}
            <path d="M312 400 L322 322 H378 L388 400 Z" fill="#3b5688" />
            <path d="M361 322 H378 L388 400 H368 Z" fill="#22406e" />
            <rect x="304" y="392" width="92" height="10" fill="#22406e" rx="2" />
            {/* robe */}
            <path d="M328 322 Q344 250 348 208 L360 210 Q372 262 372 322 Z" fill="#41598a" />
            <path d="M356 212 Q368 262 372 322 H358 Q356 260 350 212 Z" fill="#2c4677" />
            {/* head */}
            <circle cx="352" cy="196" r="11" fill="#41598a" />
            {/* crown */}
            <path d="M343 190 L338 176 M348 187 L346 172 M354 186 L354 170 M359 188 L362 173 M363 192 L369 179" stroke="#2c4677" strokeWidth="3" strokeLinecap="round" />
            {/* torch arm */}
            <path d="M359 214 L392 158" stroke="#41598a" strokeWidth="8" strokeLinecap="round" />
            <rect x="386" y="142" width="13" height="12" rx="3" fill="#2c4677" />
            <path d="M392 140 C 386 130, 390 122, 393 118 C 395 124, 400 127, 398 134 C 397 138, 395 139, 392 140 Z" fill="#c8102e" />
            {/* tablet arm */}
            <path d="M336 232 L322 252" stroke="#41598a" strokeWidth="7" strokeLinecap="round" />
            <rect x="312" y="248" width="14" height="20" rx="2" fill="#2c4677" transform="rotate(-18 319 258)" />
          </g>

          {/* ---- Sydney Opera House ---- */}
          <g style={bob(7.5, -4.2)}>
            <path d="M505 398 Q540 316 606 322 L580 398 Z" fill="#f1eee6" stroke="#c3cadb" strokeWidth="2" />
            <path d="M560 398 Q596 328 654 338 L632 398 Z" fill="#e6e9f0" stroke="#c3cadb" strokeWidth="2" />
            <path d="M614 398 Q646 344 692 352 L676 398 Z" fill="#f1eee6" stroke="#c3cadb" strokeWidth="2" />
            <rect x="494" y="394" width="212" height="10" rx="3" fill="#22406e" />
          </g>

          {/* ---- Eiffel Tower ---- */}
          <g style={bob(8.5, -1.2)}>
            <path d="M805 96 C 812 200, 838 320, 878 400 H842 C 826 330, 812 330, 805 262 C 798 330, 784 330, 768 400 H732 C 772 320, 798 200, 805 96 Z" fill="#3b5688" />
            <path d="M805 96 C 812 200, 838 320, 878 400 H858 C 830 320, 812 220, 805 130 Z" fill="#22406e" />
            <rect x="768" y="252" width="74" height="10" rx="4" fill="#2c4677" />
            <rect x="748" y="324" width="114" height="11" rx="4" fill="#2c4677" />
            <rect x="800" y="70" width="10" height="30" rx="4" fill="#22406e" />
            <path d="M770 380 Q805 340 840 380" fill="none" stroke="#f7f5f1" strokeWidth="4" />
          </g>

          {/* ---- Burj Khalifa ---- */}
          <g style={bob(9, -5.5)}>
            <path d="M1008 400 V210 L1015 180 L1022 210 V400 Z" fill="#41598a" />
            <path d="M1015 180 L1022 210 V400 H1015 Z" fill="#2c4677" />
            <path d="M986 400 V268 L1000 238 L1008 268 V400 Z" fill="#3b5688" />
            <path d="M1022 400 V268 L1030 238 L1044 268 V400 Z" fill="#2c4677" />
            <path d="M966 400 V318 L978 292 L986 318 V400 Z" fill="#3b5688" />
            <path d="M1044 400 V318 L1052 292 L1064 318 V400 Z" fill="#22406e" />
            <rect x="1012" y="128" width="6" height="54" rx="3" fill="#22406e" />
          </g>
        </svg>
      </div>

      {/* ---- Animated planes on curved flight paths ---- */}
      <div
        className="plane-fly w-12 sm:w-16"
        style={{
          offsetPath: "path('M -120 320 C 300 190, 750 110, 1500 210')",
          animationDuration: "17s",
          filter: "drop-shadow(0 10px 10px rgba(22,48,94,0.25))",
        }}
      >
        <Plane className="w-full" />
      </div>
      <div
        className="plane-fly w-8 opacity-70 sm:w-9"
        style={{
          offsetPath: "path('M -80 150 C 380 70, 850 230, 1460 80')",
          animationDuration: "26s",
          animationDelay: "-13s",
        }}
      >
        <Plane className="w-full" />
      </div>
    </div>
  );
}
