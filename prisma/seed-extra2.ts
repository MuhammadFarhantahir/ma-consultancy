// Batch 2 — remaining sovereign countries with nominal GDP per capita > ~$25k
// that a Pakistani consultancy would realistically serve. Baseline content —
// VERIFY BEFORE LAUNCH. Excludes microstates (Monaco, Liechtenstein, San
// Marino, Andorra), territories/SARs (Hong Kong, Macau, Taiwan) and Israel
// (Pakistani passports are not valid for travel to Israel).

import type { SeedCountry, SeedVisa } from "./seed-extra";

const passport = "Valid passport (6+ months validity)";
const bank6 = "6-month personal bank statement";
const ties = "Evidence of ties to Pakistan (job, business, property, family)";
const police = "Police clearance certificate";

// The Schengen Type-C visit visa is standardised — share one definition.
const schengenVisit: SeedVisa = {
  name: "Schengen Visit Visa (Type C)",
  category: "tourist",
  icon: "Plane",
  description:
    "Tourism, business or family visits up to 90 days across the whole Schengen area.",
  processingTime: "2–6 weeks",
  fee: "€90",
  requirements: [
    passport,
    bank6,
    "Travel medical insurance (€30,000 cover)",
    "Cover letter, itinerary & accommodation",
  ],
};

// Helper to build the common study/work/family trio for EU/Schengen countries.
const euStudy = (funds: string): SeedVisa => ({
  name: "Student Visa (Long-stay)",
  category: "study",
  icon: "GraduationCap",
  description: "Long-stay national visa to study at a recognised university.",
  processingTime: "4–10 weeks",
  fee: "€75–120",
  requirements: [
    "University admission letter",
    `Proof of funds (${funds})`,
    "IELTS / language proficiency as required",
    "Accommodation & health insurance",
  ],
});

const euWork = (name: string, desc: string): SeedVisa => ({
  name,
  category: "work",
  icon: "Briefcase",
  description: desc,
  processingTime: "6–12 weeks",
  fee: "Varies",
  requirements: [
    "Qualifying job offer / contract",
    "Salary meeting the national threshold",
    "Recognised qualifications",
    police,
  ],
});

const euFamily: SeedVisa = {
  name: "Family Reunification",
  category: "family",
  icon: "Users",
  description: "Join a spouse or family member legally resident in the country.",
  processingTime: "8–16 weeks",
  fee: "Varies",
  requirements: [
    "Marriage / birth certificates (legalised)",
    "Sponsor's residence, income & housing",
    "Relationship evidence",
    passport,
  ],
};

const stats = (rate: string, proc: string, extra: { label: string; value: string }) => [
  { label: "Success rate", value: rate },
  { label: "Typical processing", value: proc },
  extra,
];

function eu(
  o: {
    slug: string;
    name: string;
    shortName: string;
    flag: string;
    tagline: string;
    meta: string;
    procStat: { label: string; value: string };
    highlights: { icon: string; title: string; description: string }[];
    faqs: { q: string; a: string }[];
    studyFunds: string;
    work: { name: string; desc: string };
  },
): SeedCountry {
  return {
    slug: o.slug,
    name: o.name,
    shortName: o.shortName,
    flag: o.flag,
    region: "Europe",
    tagline: o.tagline,
    metaDescription: o.meta,
    stats: stats("90%", "2–8 wks", o.procStat),
    highlights: o.highlights,
    faqs: o.faqs,
    visas: [schengenVisit, euStudy(o.studyFunds), euWork(o.work.name, o.work.desc), euFamily],
  };
}

export const EXTRA_COUNTRIES_2: SeedCountry[] = [
  eu({
    slug: "norway",
    name: "Norway",
    shortName: "Norway",
    flag: "🇳🇴",
    tagline: "High wages, safety and a skilled-worker residence route.",
    meta: "Norway visa consultants in Pakistan — Schengen visit, study, skilled-worker and family immigration visas.",
    procStat: { label: "Avg wage", value: "Top 5" },
    highlights: [
      { icon: "TrendingUp", title: "High wages", description: "Some of the world's best pay and living standards." },
      { icon: "Mountain", title: "Nature & safety", description: "Fjords, safety and strong work-life balance." },
    ],
    faqs: [
      { q: "Can I work after studying in Norway?", a: "Graduates can apply for a job-seeker period to find skilled work, which can convert to a work residence permit." },
      { q: "Is tuition free in Norway?", a: "Many public programmes historically had low or no tuition, though fees now apply to some non-EU students. We target funded and low-cost options." },
    ],
    studyFunds: "≈ NOK 137,900/year",
    work: { name: "Skilled Worker Permit", desc: "Residence permit for skilled workers with a concrete job offer." },
  }),
  eu({
    slug: "denmark",
    name: "Denmark",
    shortName: "Denmark",
    flag: "🇩🇰",
    tagline: "The Pay Limit & Positive List schemes and a happy society.",
    meta: "Denmark visa consultants in Pakistan — Schengen visit, study, Pay Limit / Positive List work and family visas.",
    procStat: { label: "Happiness rank", value: "Top 3" },
    highlights: [
      { icon: "Briefcase", title: "Pay Limit scheme", description: "Fast work residence for jobs above a salary threshold." },
      { icon: "ShieldCheck", title: "Work-life balance", description: "Strong benefits and family-friendly policies." },
    ],
    faqs: [
      { q: "What is the Positive List?", a: "It lists professions experiencing shortages — qualifying job offers get a streamlined work-and-residence permit." },
      { q: "Can my family join me?", a: "Yes — spouses and children can accompany work-permit holders, and partners usually gain work rights." },
    ],
    studyFunds: "≈ DKK 6,700/month",
    work: { name: "Pay Limit / Positive List Permit", desc: "Work residence for high-salary or shortage-list jobs." },
  }),
  eu({
    slug: "austria",
    name: "Austria",
    shortName: "Austria",
    flag: "🇦🇹",
    tagline: "The points-based Red-White-Red Card and central-EU living.",
    meta: "Austria visa consultants in Pakistan — Schengen visit, study, Red-White-Red Card work and family visas.",
    procStat: { label: "Quality of life", value: "Top 10" },
    highlights: [
      { icon: "Award", title: "Red-White-Red Card", description: "Points-based work-and-residence for skilled professionals." },
      { icon: "GraduationCap", title: "Affordable study", description: "Public universities with low tuition in a central location." },
    ],
    faqs: [
      { q: "What is the Red-White-Red Card?", a: "A points-based permit for skilled workers, graduates and shortage occupations, scored on qualifications, experience, language and age." },
      { q: "Is German required?", a: "It helps and adds points, but some roles and English-taught study programmes don't require it upfront." },
    ],
    studyFunds: "≈ €7,300/year",
    work: { name: "Red-White-Red Card", desc: "Points-based work-and-residence permit for skilled workers." },
  }),
  eu({
    slug: "belgium",
    name: "Belgium",
    shortName: "Belgium",
    flag: "🇧🇪",
    tagline: "The Single Permit, EU institutions and English-taught masters.",
    meta: "Belgium visa consultants in Pakistan — Schengen visit, study, Single Permit work and family reunification visas.",
    procStat: { label: "EU hub", value: "Brussels" },
    highlights: [
      { icon: "Briefcase", title: "Single Permit", description: "One combined work-and-residence permit for skilled roles." },
      { icon: "Globe2", title: "Heart of the EU", description: "Home to EU institutions and multinational employers." },
    ],
    faqs: [
      { q: "What is the Single Permit?", a: "A combined work-and-residence authorisation your Belgian employer applies for, valid for the region where you'll work." },
      { q: "Can I study in English?", a: "Yes — many master's programmes are English-taught, especially in Flanders and Brussels." },
    ],
    studyFunds: "≈ €700/month",
    work: { name: "Single Permit", desc: "Combined work-and-residence permit sponsored by a Belgian employer." },
  }),
  eu({
    slug: "finland",
    name: "Finland",
    shortName: "Finland",
    flag: "🇫🇮",
    tagline: "Specialist & Blue Card work, top education and clean living.",
    meta: "Finland visa consultants in Pakistan — Schengen visit, study, specialist / EU Blue Card work and family visas.",
    procStat: { label: "Happiness rank", value: "#1" },
    highlights: [
      { icon: "Briefcase", title: "Specialist permit", description: "Fast residence permits for IT and specialist roles." },
      { icon: "GraduationCap", title: "World-class education", description: "Strong universities and a growing tech scene." },
    ],
    faqs: [
      { q: "How fast is the specialist permit?", a: "Finland fast-tracks specialist and EU Blue Card applications, often within a couple of weeks for complete files." },
      { q: "Is Finnish required for work?", a: "Many tech and specialist roles operate in English, though Finnish helps for integration and other sectors." },
    ],
    studyFunds: "≈ €800/month",
    work: { name: "Specialist / EU Blue Card", desc: "Residence permit for specialists and highly-qualified workers." },
  }),
  eu({
    slug: "iceland",
    name: "Iceland",
    shortName: "Iceland",
    flag: "🇮🇸",
    tagline: "Small, safe and high-earning — skilled-worker permits available.",
    meta: "Iceland visa consultants in Pakistan — Schengen visit, study, skilled-worker and family reunification visas.",
    procStat: { label: "Safety rank", value: "Top 3" },
    highlights: [
      { icon: "Mountain", title: "Nature & safety", description: "Dramatic landscapes and one of the world's safest societies." },
      { icon: "Briefcase", title: "Skilled shortages", description: "Work permits where local labour is unavailable." },
    ],
    faqs: [
      { q: "How do Iceland work permits work?", a: "They're employer-driven and issued where a qualified local worker isn't available. We help present strong, in-demand profiles." },
      { q: "Is it expensive to live in Iceland?", a: "Yes, living costs are high — but so are wages. We build a realistic budget into your plan." },
    ],
    studyFunds: "≈ ISK 189,000/month",
    work: { name: "Skilled Worker Permit", desc: "Employer-sponsored permit for qualified professionals." },
  }),
  eu({
    slug: "luxembourg",
    name: "Luxembourg",
    shortName: "Luxembourg",
    flag: "🇱🇺",
    tagline: "Finance hub with the EU Blue Card and the highest GDP per capita.",
    meta: "Luxembourg visa consultants in Pakistan — Schengen visit, study, salaried / EU Blue Card work and family visas.",
    procStat: { label: "GDP/capita", value: "#1" },
    highlights: [
      { icon: "TrendingUp", title: "Finance & funds hub", description: "A wealthy, multilingual economy with strong salaries." },
      { icon: "Award", title: "EU Blue Card", description: "Fast residence for high-earning qualified professionals." },
    ],
    faqs: [
      { q: "What languages are used?", a: "French, German and Luxembourgish officially, with English common in finance and tech workplaces." },
      { q: "Is the EU Blue Card available?", a: "Yes — for graduates with a qualifying salary offer, giving a fast route to residence and family join." },
    ],
    studyFunds: "≈ €14,000/year",
    work: { name: "Salaried Worker / EU Blue Card", desc: "Work-and-residence permit for salaried and highly-qualified staff." },
  }),
  eu({
    slug: "portugal",
    name: "Portugal",
    shortName: "Portugal",
    flag: "🇵🇹",
    tagline: "Affordable study, work and remote-work visas by the Atlantic.",
    meta: "Portugal visa consultants in Pakistan — Schengen visit, study, work / D3 highly-qualified and family reunification visas.",
    procStat: { label: "Cost of living", value: "Low (EU)" },
    highlights: [
      { icon: "Sun", title: "Climate & cost", description: "Mild weather and lower living costs than most of western Europe." },
      { icon: "Briefcase", title: "Work & talent routes", description: "Work visas and the D3 highly-qualified route to residence." },
    ],
    faqs: [
      { q: "Is Portugal good for lower budgets?", a: "Yes — tuition and living costs are among the more affordable in western Europe, with a welcoming environment." },
      { q: "Can I bring my family?", a: "Yes — family reunification is well-established once you hold a residence permit." },
    ],
    studyFunds: "≈ €7,200/year",
    work: { name: "Work Visa / D3 Highly-Qualified", desc: "Work-and-residence route for employed and highly-qualified applicants." },
  }),
  eu({
    slug: "slovenia",
    name: "Slovenia",
    shortName: "Slovenia",
    flag: "🇸🇮",
    tagline: "Green, central-European and affordable — single work permits.",
    meta: "Slovenia visa consultants in Pakistan — Schengen visit, study, single work permit and family reunification visas.",
    procStat: { label: "Location", value: "Central EU" },
    highlights: [
      { icon: "Mountain", title: "Nature & central EU", description: "Alpine and Adriatic landscapes at Europe's crossroads." },
      { icon: "Briefcase", title: "Single work permit", description: "Combined work-and-residence for skilled roles." },
    ],
    faqs: [
      { q: "How affordable is Slovenia?", a: "Study and living costs are moderate for the EU, with a safe, green environment." },
      { q: "Is a single permit available?", a: "Yes — a combined work-and-residence permit that your employer initiates." },
    ],
    studyFunds: "≈ €5,500/year",
    work: { name: "Single Work Permit", desc: "Combined work-and-residence permit for skilled employment." },
  }),
  eu({
    slug: "czech-republic",
    name: "Czech Republic",
    shortName: "Czechia",
    flag: "🇨🇿",
    tagline: "The Employee Card, low costs and central-European study.",
    meta: "Czech Republic visa consultants in Pakistan — Schengen visit, study, Employee Card work and family visas.",
    procStat: { label: "Cost of living", value: "Low (EU)" },
    highlights: [
      { icon: "Briefcase", title: "Employee Card", description: "Combined work-and-residence permit for most jobs." },
      { icon: "GraduationCap", title: "Affordable study", description: "Reasonable tuition and living costs in Prague and beyond." },
    ],
    faqs: [
      { q: "What is the Employee Card?", a: "A dual work-and-residence permit tied to a specific job registered in the vacancy system. We coordinate with your employer." },
      { q: "Can I study in English?", a: "Yes — many English-taught programmes are available, though Czech-taught study can be tuition-free." },
    ],
    studyFunds: "≈ CZK 130,000/year",
    work: { name: "Employee Card", desc: "Combined work-and-residence permit for a registered job." },
  }),
  eu({
    slug: "estonia",
    name: "Estonia",
    shortName: "Estonia",
    flag: "🇪🇪",
    tagline: "Digital-first economy, startups and English-taught study.",
    meta: "Estonia visa consultants in Pakistan — Schengen visit, study, work / startup and family reunification visas.",
    procStat: { label: "Digital gov", value: "#1" },
    highlights: [
      { icon: "Briefcase", title: "Startup & IT friendly", description: "A digital society with strong demand for tech talent." },
      { icon: "GraduationCap", title: "English-taught degrees", description: "Modern universities with English programmes." },
    ],
    faqs: [
      { q: "Is Estonia good for IT professionals?", a: "Very — its digital economy and startup ecosystem actively recruit international tech talent." },
      { q: "Can I study in English?", a: "Yes — a growing range of English-taught bachelor's and master's programmes." },
    ],
    studyFunds: "≈ €7,000/year",
    work: { name: "Work / Startup Visa", desc: "Residence for skilled employment or startup founders." },
  }),
  eu({
    slug: "cyprus",
    name: "Cyprus",
    shortName: "Cyprus",
    flag: "🇨🇾",
    tagline: "English-friendly EU island with study and work routes.",
    meta: "Cyprus visa consultants in Pakistan — visit, study, work permit and family reunification visas.",
    procStat: { label: "Sunshine days", value: "300+" },
    highlights: [
      { icon: "Sun", title: "Mediterranean living", description: "Warm climate and an English-friendly EU environment." },
      { icon: "GraduationCap", title: "English-taught study", description: "Universities teaching in English at moderate cost." },
    ],
    faqs: [
      { q: "Is Cyprus English-friendly?", a: "Yes — English is widely spoken and used across universities and business." },
      { q: "Can I work while studying?", a: "Students may work limited hours in eligible sectors once registered — we confirm the current rules." },
    ],
    studyFunds: "≈ €7,000/year",
    work: { name: "Work Permit", desc: "Employer-sponsored work-and-residence permit." },
  }),
  eu({
    slug: "malta",
    name: "Malta",
    shortName: "Malta",
    flag: "🇲🇹",
    tagline: "English-speaking EU island with the Key Employee route.",
    meta: "Malta visa consultants in Pakistan — Schengen visit, study, Single / Key Employee work and family visas.",
    procStat: { label: "Official language", value: "English" },
    highlights: [
      { icon: "Briefcase", title: "Key Employee Initiative", description: "Fast-track permits for skilled and managerial roles." },
      { icon: "Globe2", title: "English-speaking EU", description: "English is an official language across work and study." },
    ],
    faqs: [
      { q: "What is the Key Employee Initiative?", a: "A fast-track single-permit route for highly-skilled roles above a salary threshold, often decided within days." },
      { q: "Is English enough in Malta?", a: "Yes — English is official and used everywhere, making integration easy." },
    ],
    studyFunds: "≈ €8,000/year",
    work: { name: "Single / Key Employee Permit", desc: "Work-and-residence permit, fast-tracked for skilled roles." },
  }),
  eu({
    slug: "lithuania",
    name: "Lithuania",
    shortName: "Lithuania",
    flag: "🇱🇹",
    tagline: "Fast-growing Baltic economy with shortage-occupation work permits.",
    meta: "Lithuania visa consultants in Pakistan — Schengen visit, study, work / EU Blue Card and family visas.",
    procStat: { label: "Growth", value: "High (EU)" },
    highlights: [
      { icon: "Briefcase", title: "Shortage occupations", description: "Simplified permits for in-demand trades and IT." },
      { icon: "GraduationCap", title: "Affordable study", description: "Low tuition and living costs with English programmes." },
    ],
    faqs: [
      { q: "Are work permits easier for shortage jobs?", a: "Yes — occupations on the shortage list get a simplified, faster work-permit process." },
      { q: "Can I study in English?", a: "Yes — Lithuanian universities offer many affordable English-taught programmes." },
    ],
    studyFunds: "≈ €5,500/year",
    work: { name: "Work Permit / EU Blue Card", desc: "Work-and-residence permit, simplified for shortage occupations." },
  }),
  eu({
    slug: "slovakia",
    name: "Slovakia",
    shortName: "Slovakia",
    flag: "🇸🇰",
    tagline: "Central-European manufacturing hub with single work permits.",
    meta: "Slovakia visa consultants in Pakistan — Schengen visit, study, single work permit and family reunification visas.",
    procStat: { label: "Industry", value: "Auto hub" },
    highlights: [
      { icon: "Briefcase", title: "Single work permit", description: "Combined work-and-residence for shortage roles." },
      { icon: "GraduationCap", title: "Low-cost study", description: "Affordable tuition and living in central Europe." },
    ],
    faqs: [
      { q: "Which sectors need workers?", a: "Manufacturing, automotive, IT and skilled trades feature on shortage lists, easing the permit process." },
      { q: "Is Slovakia affordable?", a: "Yes — among the more affordable EU countries for study and living." },
    ],
    studyFunds: "≈ €5,000/year",
    work: { name: "Single Work Permit", desc: "Combined work-and-residence permit for a registered job." },
  }),

  /* ---------------- Gulf ---------------- */
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    shortName: "KSA",
    flag: "🇸🇦",
    region: "Middle East",
    tagline: "Tax-free income, mega-projects and a huge job market next door.",
    metaDescription:
      "Saudi Arabia visa consultants in Pakistan — visit, study, employment (Iqama) and family sponsorship visas.",
    stats: [
      { label: "Success rate", value: "94%" },
      { label: "Typical processing", value: "1–3 wks" },
      { label: "Income tax", value: "0%" },
    ],
    highlights: [
      { icon: "TrendingUp", title: "Tax-free salaries", description: "Zero income tax and massive Vision 2030 hiring across sectors." },
      { icon: "Plane", title: "Close to home", description: "A short flight from Pakistan with strong community links." },
    ],
    faqs: [
      { q: "How does a Saudi work visa work?", a: "Your employer secures a block visa and authorization; you complete a medical, then receive the work visa and Iqama (residence). We coordinate each step." },
      { q: "Can I bring my family?", a: "Iqama holders above an income threshold can sponsor family — we prepare the attested documents and application." },
    ],
    visas: [
      { name: "Visit / Tourist Visa", category: "tourist", icon: "Plane", description: "Tourism, Umrah-linked or family visits.", processingTime: "3–10 days", fee: "From SAR 300", requirements: [passport, "Confirmed travel & accommodation", "Recent photograph", bank6] },
      { name: "Student Visa", category: "study", icon: "GraduationCap", description: "Study at a Saudi university, sponsored by the institution.", processingTime: "2–4 weeks", fee: "Varies", requirements: ["University admission & sponsorship", "Attested academic records", "Medical fitness test", passport] },
      { name: "Employment Visa (Iqama)", category: "work", icon: "Briefcase", description: "Employer-sponsored work visa leading to Iqama residence.", processingTime: "2–4 weeks", fee: "Employer-sponsored", requirements: ["Job offer & block visa authorization", "Attested degree & experience", "Medical fitness test", police] },
      { name: "Family Sponsorship", category: "family", icon: "Users", description: "Sponsor a spouse and children as an Iqama holder.", processingTime: "1–3 weeks", fee: "Varies", requirements: ["Sponsor's Iqama & income threshold", "Attested marriage / birth certificates", "Medical tests as required", passport] },
    ],
  },
  {
    slug: "qatar",
    name: "Qatar",
    shortName: "Qatar",
    flag: "🇶🇦",
    region: "Middle East",
    tagline: "High tax-free salaries and world-class infrastructure.",
    metaDescription:
      "Qatar visa consultants in Pakistan — visit, study, work (QID) and family residence visas.",
    stats: [
      { label: "Success rate", value: "94%" },
      { label: "Typical processing", value: "1–3 wks" },
      { label: "Income tax", value: "0%" },
    ],
    highlights: [
      { icon: "TrendingUp", title: "Tax-free & high pay", description: "Strong salaries and modern infrastructure in Doha." },
      { icon: "ShieldCheck", title: "Safe & connected", description: "Very safe, with excellent global flight connections." },
    ],
    faqs: [
      { q: "What is the QID?", a: "The Qatar ID is your residence permit after employment. Your employer sponsors the work visa; you complete medicals and biometrics for the QID." },
      { q: "Can families join?", a: "Yes — residents meeting the salary threshold can sponsor family, with attested documents." },
    ],
    visas: [
      { name: "Visit Visa", category: "tourist", icon: "Plane", description: "Tourism or family visits to Qatar.", processingTime: "3–10 days", fee: "From QAR 100", requirements: [passport, "Confirmed return ticket", "Hotel booking or host details", bank6] },
      { name: "Student Visa", category: "study", icon: "GraduationCap", description: "Study at a Qatari university (e.g. Education City).", processingTime: "2–4 weeks", fee: "Varies", requirements: ["University admission & sponsorship", "Attested academic records", "Medical fitness test", passport] },
      { name: "Work Visa (QID)", category: "work", icon: "Briefcase", description: "Employer-sponsored work visa leading to Qatar ID residence.", processingTime: "2–4 weeks", fee: "Employer-sponsored", requirements: ["Job offer & work-visa authorization", "Attested degree & experience", "Medical fitness test", police] },
      { name: "Family Residence", category: "family", icon: "Users", description: "Sponsor a spouse and children as a QID holder.", processingTime: "1–3 weeks", fee: "Varies", requirements: ["Sponsor's QID & income threshold", "Attested marriage / birth certificates", "Tenancy contract", passport] },
    ],
  },
  {
    slug: "kuwait",
    name: "Kuwait",
    shortName: "Kuwait",
    flag: "🇰🇼",
    region: "Middle East",
    tagline: "Tax-free Gulf salaries with strong demand for professionals.",
    metaDescription:
      "Kuwait visa consultants in Pakistan — visit, study, work (Article 18) and family (Article 22) visas.",
    stats: [
      { label: "Success rate", value: "92%" },
      { label: "Typical processing", value: "2–4 wks" },
      { label: "Income tax", value: "0%" },
    ],
    highlights: [
      { icon: "TrendingUp", title: "Tax-free income", description: "Competitive salaries with no personal income tax." },
      { icon: "Plane", title: "Close to Pakistan", description: "Short flights and a large expatriate community." },
    ],
    faqs: [
      { q: "What is an Article 18 visa?", a: "It's the private-sector work visa in Kuwait, sponsored by an employer, leading to residence (Iqama). We coordinate the attestation and medical steps." },
      { q: "Can I sponsor my family?", a: "Article 22 family visas let residents above an income threshold sponsor dependents with attested documents." },
    ],
    visas: [
      { name: "Visit Visa", category: "tourist", icon: "Plane", description: "Family or tourist visit to Kuwait.", processingTime: "1–3 weeks", fee: "Varies", requirements: [passport, "Host/sponsor details or bookings", bank6, "Recent photograph"] },
      { name: "Student Visa", category: "study", icon: "GraduationCap", description: "Study at a Kuwaiti institution, sponsored by the university.", processingTime: "2–4 weeks", fee: "Varies", requirements: ["University admission & sponsorship", "Attested academic records", "Medical fitness test", passport] },
      { name: "Work Visa (Article 18)", category: "work", icon: "Briefcase", description: "Private-sector employer-sponsored work visa and Iqama.", processingTime: "2–4 weeks", fee: "Employer-sponsored", requirements: ["Job offer & work-permit authorization", "Attested degree & experience", "Medical fitness test", police] },
      { name: "Family Visa (Article 22)", category: "family", icon: "Users", description: "Sponsor a spouse and children as a resident.", processingTime: "2–4 weeks", fee: "Varies", requirements: ["Sponsor's Iqama & salary threshold", "Attested marriage / birth certificates", "Medical tests as required", passport] },
    ],
  },
  {
    slug: "bahrain",
    name: "Bahrain",
    shortName: "Bahrain",
    flag: "🇧🇭",
    region: "Middle East",
    tagline: "Business-friendly Gulf hub with straightforward work permits.",
    metaDescription:
      "Bahrain visa consultants in Pakistan — visit, study, LMRA work permit and family dependent visas.",
    stats: [
      { label: "Success rate", value: "93%" },
      { label: "Typical processing", value: "1–3 wks" },
      { label: "Income tax", value: "0%" },
    ],
    highlights: [
      { icon: "Briefcase", title: "Easy work permits", description: "The LMRA system makes employer-sponsored permits efficient." },
      { icon: "TrendingUp", title: "Tax-free & liberal", description: "A relatively open, business-friendly Gulf economy." },
    ],
    faqs: [
      { q: "What is the LMRA?", a: "Bahrain's Labour Market Regulatory Authority issues work permits your employer applies for, followed by a residence permit (CPR)." },
      { q: "Can I bring dependents?", a: "Yes — residents meeting income requirements can sponsor family on dependent visas." },
    ],
    visas: [
      { name: "Visit / eVisa", category: "tourist", icon: "Plane", description: "Tourism or family visit to Bahrain.", processingTime: "3–10 days", fee: "From BHD 9", requirements: [passport, "Confirmed onward travel", "Accommodation or host details", bank6] },
      { name: "Student Visa", category: "study", icon: "GraduationCap", description: "Study at a Bahraini university, institution-sponsored.", processingTime: "2–4 weeks", fee: "Varies", requirements: ["University admission & sponsorship", "Attested academic records", "Medical fitness test", passport] },
      { name: "Work Permit (LMRA)", category: "work", icon: "Briefcase", description: "Employer-sponsored work permit leading to CPR residence.", processingTime: "1–3 weeks", fee: "Employer-sponsored", requirements: ["Job offer & LMRA work permit", "Attested degree & experience", "Medical fitness test", police] },
      { name: "Family Dependent Visa", category: "family", icon: "Users", description: "Sponsor a spouse and children as a resident.", processingTime: "1–3 weeks", fee: "Varies", requirements: ["Sponsor's CPR & income threshold", "Attested marriage / birth certificates", "Tenancy contract", passport] },
    ],
  },
  {
    slug: "oman",
    name: "Oman",
    shortName: "Oman",
    flag: "🇴🇲",
    region: "Middle East",
    tagline: "Stable, safe Gulf economy with tax-free employment.",
    metaDescription:
      "Oman visa consultants in Pakistan — visit eVisa, study, employment and family joining visas.",
    stats: [
      { label: "Success rate", value: "92%" },
      { label: "Typical processing", value: "1–3 wks" },
      { label: "Income tax", value: "0%" },
    ],
    highlights: [
      { icon: "ShieldCheck", title: "Safe & stable", description: "One of the calmest, safest Gulf states with tax-free pay." },
      { icon: "Plane", title: "Regional hub", description: "Well-connected, with demand across oil, construction and services." },
    ],
    faqs: [
      { q: "How does an Oman work visa work?", a: "Your employer obtains a labour clearance and employment visa; you complete a medical and receive a resident card. We coordinate the steps." },
      { q: "Can families join in Oman?", a: "Yes — residents meeting income requirements can sponsor family on joining visas with attested documents." },
    ],
    visas: [
      { name: "Tourist eVisa", category: "tourist", icon: "Plane", description: "Tourism or family visit to Oman.", processingTime: "3–7 days", fee: "From OMR 5", requirements: [passport, "Confirmed return ticket", "Hotel booking or host details", bank6] },
      { name: "Student Visa", category: "study", icon: "GraduationCap", description: "Study at an Omani university, institution-sponsored.", processingTime: "2–4 weeks", fee: "Varies", requirements: ["University admission & sponsorship", "Attested academic records", "Medical fitness test", passport] },
      { name: "Employment Visa", category: "work", icon: "Briefcase", description: "Employer-sponsored work visa and resident card.", processingTime: "1–3 weeks", fee: "Employer-sponsored", requirements: ["Job offer & labour clearance", "Attested degree & experience", "Medical fitness test", police] },
      { name: "Family Joining Visa", category: "family", icon: "Users", description: "Sponsor a spouse and children as a resident.", processingTime: "1–3 weeks", fee: "Varies", requirements: ["Sponsor's resident card & income threshold", "Attested marriage / birth certificates", "Tenancy contract", passport] },
    ],
  },
];
