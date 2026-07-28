// Approximate nominal GDP per capita in USD (IMF-style estimates, 2025).
// Used only to rank destinations high → low on the site; not a precise figure,
// and deliberately not a DB column — it's reference data, not admin content.
// ponytail: refresh these yearly; a stale rank is cosmetic, not a bug.

export const GDP_PER_CAPITA: Record<string, number> = {
  luxembourg: 141_000,
  ireland: 108_000,
  switzerland: 106_000,
  singapore: 92_000,
  norway: 90_000,
  usa: 89_000,
  iceland: 88_000,
  denmark: 78_000,
  netherlands: 72_000,
  qatar: 71_000,
  australia: 65_000,
  austria: 61_000,
  sweden: 61_000,
  belgium: 58_000,
  germany: 56_000,
  finland: 56_000,
  canada: 55_000,
  uk: 54_000,
  uae: 52_000,
  "new-zealand": 49_000,
  france: 48_000,
  malta: 44_000,
  europe: 44_000, // Schengen bloc entry — EU-average placeholder for ranking
  italy: 41_000,
  cyprus: 39_000,
  "south-korea": 37_000,
  spain: 36_000,
  japan: 35_000,
  brunei: 35_000,
  bahamas: 34_700,
  slovenia: 34_000,
  kuwait: 33_000,
  estonia: 32_000,
  "czech-republic": 32_000,
  "saudi-arabia": 32_000,
  bahrain: 30_000,
  portugal: 30_000,
  lithuania: 30_000,
  slovakia: 26_000,
  guyana: 26_000,
  oman: 25_000,
  poland: 25_000,
  greece: 24_300,
  latvia: 24_000,
  hungary: 23_300,
  uruguay: 23_000,
  croatia: 22_500,
  "saint-kitts-and-nevis": 22_500,
  barbados: 22_000,
  "antigua-and-barbuda": 21_500,
  seychelles: 21_000,
  "trinidad-and-tobago": 20_500,
  romania: 20_100,
  panama: 20_000,
  "costa-rica": 18_000,
  chile: 17_100,
  bulgaria: 16_900,
  palau: 16_000,
  turkey: 15_200,
  russia: 14_900,
  mexico: 14_500,
  argentina: 14_200,
  kazakhstan: 14_000,
  "saint-lucia": 13_500,
  china: 13_300,
  malaysia: 13_100,
  serbia: 13_000,
  maldives: 12_500,
  nauru: 12_500,
  montenegro: 12_500,
  mauritius: 12_000,
  "dominican-republic": 11_500,
  grenada: 11_000,
  "saint-vincent-and-the-grenadines": 11_000,
  brazil: 10_300,
  dominica: 10_000,
};

/** Slugs ordered richest → poorest. Unknown slugs sort last, alphabetically. */
export const rankedSlugs = (slugs: string[]): string[] =>
  [...slugs].sort((a, b) => {
    const ga = GDP_PER_CAPITA[a];
    const gb = GDP_PER_CAPITA[b];
    if (ga == null && gb == null) return a.localeCompare(b);
    if (ga == null) return 1;
    if (gb == null) return -1;
    return gb - ga;
  });

/** "$89,000" — compact display for the destinations index. */
export const formatGdp = (slug: string): string | null => {
  const v = GDP_PER_CAPITA[slug];
  return v == null ? null : `$${v.toLocaleString("en-US")}`;
};
