#!/bin/bash
set -euo pipefail
SRC=/Users/muhammadfarhantahir/Documents/MAcounsultancy
SCRATCH=/private/tmp/claude-501/-Users-muhammadfarhantahir-Documents-MAcounsultancy/1cba36bb-ba2b-4482-b1d3-dc48ecd02551/scratchpad

clone() { # $1 = dir name
  rm -rf "$SCRATCH/$1"
  cp -Rc "$SRC" "$SCRATCH/$1"   # APFS clone — instant, no extra disk
  rm -rf "$SCRATCH/$1/out" "$SCRATCH/$1/.next"
}

sed_all() { # $1 = dir, rest = sed -e args
  local dir="$1"; shift
  find "$dir/src" -type f \( -name '*.tsx' -o -name '*.ts' -o -name '*.css' -o -name '*.svg' \) \
    -exec sed -i '' "$@" {} +
}

# ============ VARIANT 1: gold (premium dark + gold) ============
clone ma-gold
D="$SCRATCH/ma-gold"

sed_all "$D" \
  -e 's/#3b82f6/#c9a24b/g' -e 's/#8b5cf6/#d4af5e/g' -e 's/#d946ef/#e3c477/g' \
  -e 's/#60a5fa/#e8cf94/g' -e 's/#a78bfa/#e3c477/g' -e 's/#e879f9/#f2e3b6/g' \
  -e 's/139,92,246/201,162,75/g' \
  -e 's/59 130 246/201 162 75/g' -e 's/139 92 246/212 175 94/g' -e 's/217 70 239/227 196 119/g' \
  -e 's/#05050f/#090e1c/g' \
  -e 's/Space_Grotesk/Playfair_Display/g'

sed -i '' 's|url: "https://maconsultancy.uk"|url: "https://gold.maconsultancy.uk"|' "$D/src/lib/site.ts"
sed -i '' 's|  description: SITE.description,|  description: SITE.description,\n  robots: { index: false, follow: false },|' "$D/src/app/layout.tsx"

cat >> "$D/src/app/globals.css" <<'EOF'

/* ===== Premium dark + gold variant ===== */
@theme {
  --color-ink-950: #090e1c;
  --color-ink-900: #0e1628;
  --color-ink-800: #182342;
  --color-blue-400: #e8cf94;
  --color-blue-500: #d4af5e;
  --color-blue-600: #c9a24b;
  --color-blue-700: #a8873c;
  --color-indigo-500: #c9a24b;
  --color-indigo-600: #b8923f;
  --color-indigo-700: #9c7b34;
  --color-violet-300: #eedcab;
  --color-violet-400: #e3c477;
  --color-violet-500: #cfa952;
  --color-violet-600: #b08c38;
  --color-violet-700: #92722c;
  --color-fuchsia-400: #f0e0b0;
  --color-fuchsia-500: #e3c477;
  --color-fuchsia-600: #d4af5e;
}
EOF

( cd "$D" && npm run build > /tmp/build-gold.log 2>&1 && echo "GOLD BUILD OK" || { echo "GOLD BUILD FAILED"; tail -20 /tmp/build-gold.log; exit 1; } )

# ============ VARIANT 2: editorial (light, serif) ============
clone ma-editorial
D="$SCRATCH/ma-editorial"

sed_all "$D" \
  -e 's/#3b82f6/#17150e/g' -e 's/#8b5cf6/#403d33/g' -e 's/#d946ef/#6f6b5c/g' \
  -e 's/#60a5fa/#17150e/g' -e 's/#a78bfa/#403d33/g' -e 's/#e879f9/#57544a/g' \
  -e 's/139,92,246/23,21,14/g' -e 's/59,130,246/226,219,198/g' -e 's/217,70,239/240,234,217/g' \
  -e 's/59 130 246/23 21 14/g' -e 's/139 92 246/64 61 51/g' -e 's/217 70 239/111 107 92/g' \
  -e 's/#05050f/#fdfcf9/g' \
  -e 's/Space_Grotesk/Fraunces/g'

sed -i '' 's|url: "https://maconsultancy.uk"|url: "https://editorial.maconsultancy.uk"|' "$D/src/lib/site.ts"
sed -i '' 's|  description: SITE.description,|  description: SITE.description,\n  robots: { index: false, follow: false },|' "$D/src/app/layout.tsx"
sed -i '' -e 's/"#ffffff"/"#17150e"/g' -e 's/rgba(228,228,231,0.75)/rgba(64,61,51,0.8)/g' "$D/src/app/opengraph-image.tsx"

cat >> "$D/src/app/globals.css" <<'EOF'

/* ===== Light editorial variant ===== */
@theme {
  --color-ink-950: #fdfcf9;
  --color-ink-900: #f6f4ee;
  --color-ink-800: #edeae0;
  --color-white: #17150e;
  --color-zinc-200: #403d33;
  --color-zinc-300: #575345;
  --color-zinc-400: #6f6b5c;
  --color-zinc-500: #8c8878;
  --color-zinc-600: #a5a192;
  --color-blue-400: #57544a;
  --color-blue-500: #eae4d3;
  --color-blue-600: #e2dbc6;
  --color-blue-700: #d8d0b8;
  --color-indigo-500: #e6dfcc;
  --color-indigo-600: #ddd5bf;
  --color-indigo-700: #d3cab2;
  --color-violet-300: #6f6b5c;
  --color-violet-400: #57544a;
  --color-violet-500: #e6dfcc;
  --color-violet-600: #ded6c1;
  --color-violet-700: #d4cbb3;
  --color-fuchsia-400: #57544a;
  --color-fuchsia-500: #f0ead9;
  --color-fuchsia-600: #e8e1cd;
}

body {
  background: #fdfcf9;
  color: #403d33;
}

.glass {
  background: rgb(23 21 14 / 0.035);
  border-color: rgb(23 21 14 / 0.1);
}

.glass-strong {
  background: rgb(253 252 249 / 0.85);
  border-color: rgb(23 21 14 / 0.12);
}

.bg-grid {
  background-image: linear-gradient(rgb(23 21 14 / 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgb(23 21 14 / 0.05) 1px, transparent 1px);
}

* {
  scrollbar-color: rgb(23 21 14 / 0.25) transparent;
}

.text-gradient {
  font-style: italic;
}
EOF

( cd "$D" && npm run build > /tmp/build-editorial.log 2>&1 && echo "EDITORIAL BUILD OK" || { echo "EDITORIAL BUILD FAILED"; tail -20 /tmp/build-editorial.log; exit 1; } )

echo "=== both variants built ==="
ls "$SCRATCH/ma-gold/out/index.html" "$SCRATCH/ma-editorial/out/index.html"
