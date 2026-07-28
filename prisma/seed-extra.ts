// Additional high-GDP destinations (baseline content — VERIFY BEFORE LAUNCH;
// government fees & rules change often). Icons are lucide names (src/lib/icons.ts).

export type SeedVisa = {
  name: string;
  category: "tourist" | "study" | "work" | "family";
  icon: string;
  description: string;
  processingTime: string;
  fee: string;
  requirements: string[];
};

export type SeedCountry = {
  slug: string;
  name: string;
  shortName: string;
  flag: string;
  region: string;
  image?: string;
  tagline: string;
  metaDescription: string;
  stats: { label: string; value: string }[];
  highlights: { icon: string; title: string; description: string }[];
  faqs: { q: string; a: string }[];
  visas: SeedVisa[];
};

const passport = "Valid passport (6+ months validity)";
const bank6 = "6-month personal bank statement";
const photos = "Recent passport-size photographs";
const insurance = "Travel medical insurance";
const ties = "Evidence of ties to Pakistan (job, business, property, family)";

export const EXTRA_COUNTRIES: SeedCountry[] = [
  {
    slug: "uk",
    name: "United Kingdom",
    shortName: "UK",
    flag: "🇬🇧",
    region: "Europe",
    image: "/images/uk.jpg",
    tagline: "World-class universities, the Skilled Worker route and family reunion.",
    metaDescription:
      "UK visa consultants in Pakistan — Standard Visitor, Student, Skilled Worker and Spouse/Family visas. Expert file preparation from Faisalabad.",
    stats: [
      { label: "Success rate", value: "92%" },
      { label: "Typical processing", value: "3–8 wks" },
      { label: "Universities", value: "160+" },
    ],
    highlights: [
      { icon: "GraduationCap", title: "Top universities", description: "Russell Group and world-top-100 institutions with a 2-year Graduate Route after study." },
      { icon: "Briefcase", title: "Skilled Worker route", description: "Employer-sponsored work visas across health, IT, engineering and hospitality." },
      { icon: "Users", title: "Family reunion", description: "Spouse and dependent routes with a clear path to settlement (ILR)." },
    ],
    faqs: [
      { q: "How much maintenance money do I need for a UK student visa?", a: "You typically show tuition for the first year plus living costs (around £1,023/month in London, £820 elsewhere) held for 28 consecutive days. We structure your financial file so it meets the exact rules." },
      { q: "What English test does the UK accept?", a: "For most visas an approved Secure English Language Test (IELTS for UKVI) is required; some universities accept alternatives. We confirm the right test for your route." },
    ],
    visas: [
      { name: "Standard Visitor Visa", category: "tourist", icon: "Plane", description: "Tourism, family visits and business meetings for up to 6 months.", processingTime: "3 weeks (standard)", fee: "£127 (6 months)", requirements: [passport, bank6, ties, "Cover letter & travel itinerary"] },
      { name: "Student Visa", category: "study", icon: "GraduationCap", description: "Study at a licensed UK university or college with a Graduate Route after completion.", processingTime: "3 weeks", fee: "£524 + IHS", requirements: ["CAS from a licensed sponsor", "Proof of funds (tuition + maintenance)", "IELTS for UKVI / approved English", "Tuberculosis (TB) test certificate"] },
      { name: "Skilled Worker Visa", category: "work", icon: "Briefcase", description: "Employer-sponsored work visa with an eligible job and salary — a route to settlement.", processingTime: "3–8 weeks", fee: "From £719 + IHS", requirements: ["Certificate of Sponsorship from a licensed employer", "Job at or above the required salary", "Approved English language ability", "Personal savings or employer certification"] },
      { name: "Spouse / Family Visa", category: "family", icon: "Users", description: "Join a British citizen or settled partner, with a 5-year route to settlement.", processingTime: "8–12 weeks", fee: "£1,938 + IHS", requirements: ["Valid relationship / marriage evidence", "Sponsor meets the minimum income requirement", "Approved English (A1) test", "Accommodation evidence"] },
    ],
  },
  {
    slug: "germany",
    name: "Germany",
    shortName: "Germany",
    flag: "🇩🇪",
    region: "Europe",
    image: "/images/europe.jpg",
    tagline: "Near-zero tuition, the Opportunity Card and Europe's strongest job market.",
    metaDescription:
      "Germany visa consultants in Pakistan — Schengen visit, low-tuition study, Opportunity Card & EU Blue Card, and family reunion visas.",
    stats: [
      { label: "Success rate", value: "90%" },
      { label: "Typical processing", value: "4–12 wks" },
      { label: "Public tuition", value: "€0–350" },
    ],
    highlights: [
      { icon: "Euro", title: "Near-zero tuition", description: "Public universities charge only a small semester fee — world-class engineering and sciences." },
      { icon: "Award", title: "Opportunity Card", description: "Points-based job-seeker visa — move first, find skilled work within a year." },
      { icon: "Briefcase", title: "EU Blue Card", description: "Fast-track work and residence for graduates with a qualifying salary offer." },
    ],
    faqs: [
      { q: "What is a blocked account and how much is required?", a: "A Sperrkonto proves you can support yourself — around €11,904/year (≈ €992/month). We help you open one and prepare the financing plan." },
      { q: "Do I need German language for the Opportunity Card?", a: "You need at least German A1 or English B2 plus points for qualifications, experience and age. Many Pakistani engineers and IT professionals qualify — ask for a free points check." },
    ],
    visas: [
      { name: "Schengen Visit Visa", category: "tourist", icon: "Plane", description: "Tourism, business or family visits up to 90 days across the Schengen area.", processingTime: "2–6 weeks", fee: "€90", requirements: [passport, bank6, insurance + " (€30,000 cover)", "Cover letter & itinerary"] },
      { name: "Student Visa", category: "study", icon: "GraduationCap", description: "Study at a German public or private university, often with minimal tuition.", processingTime: "6–12 weeks", fee: "€75", requirements: ["University admission letter", "Blocked account (≈ €11,904)", "IELTS 6.0+ or German proficiency", "Recognised prior qualifications"] },
      { name: "Opportunity Card / EU Blue Card", category: "work", icon: "Award", description: "Job-seeker or qualifying-salary work route to residence in Germany.", processingTime: "6–12 weeks", fee: "€75", requirements: ["Recognised degree or vocational qualification", "Points (age, experience, language) or a qualifying job offer", "German A1 / English B2", "Proof of funds"] },
      { name: "Family Reunion Visa", category: "family", icon: "Users", description: "Join a spouse or parent legally resident in Germany.", processingTime: "8–12 weeks", fee: "€75", requirements: ["Marriage / relationship certificate", "Sponsor's residence permit & income", "Basic German (A1) for spouses", "Accommodation evidence"] },
    ],
  },
  {
    slug: "france",
    name: "France",
    shortName: "France",
    flag: "🇫🇷",
    region: "Europe",
    tagline: "Affordable study, the Talent Passport and a gateway to the EU.",
    metaDescription:
      "France visa consultants in Pakistan — Schengen visit, student (Campus France), Talent Passport work and family visas.",
    stats: [
      { label: "Success rate", value: "89%" },
      { label: "Typical processing", value: "2–8 wks" },
      { label: "Universities", value: "3,500+" },
    ],
    highlights: [
      { icon: "GraduationCap", title: "Low public tuition", description: "Public universities with modest fees and scholarships like Eiffel for talented students." },
      { icon: "Award", title: "Talent Passport", description: "Multi-year residence for skilled professionals, researchers and founders." },
      { icon: "Globe2", title: "Schengen access", description: "Live in France and travel across 27 Schengen countries." },
    ],
    faqs: [
      { q: "What is Campus France and is it mandatory?", a: "Campus France is the pre-registration procedure for most student applicants from Pakistan. It's a required step before the visa — we manage the account, interview and documents." },
      { q: "How much money must I show for a French student visa?", a: "Around €615/month for the year, usually via a bank statement or scholarship proof. We prepare a financial file consistent with your admission." },
    ],
    visas: [
      { name: "Schengen Visit Visa", category: "tourist", icon: "Plane", description: "Tourism or family visits up to 90 days across the Schengen area.", processingTime: "2–4 weeks", fee: "€90", requirements: [passport, bank6, insurance + " (€30,000 cover)", "Accommodation & itinerary"] },
      { name: "Student Visa (VLS-TS)", category: "study", icon: "GraduationCap", description: "Long-stay student visa for study at a French institution.", processingTime: "3–6 weeks", fee: "€99", requirements: ["Campus France acceptance", "Proof of funds (≈ €615/month)", "French B2 or English-taught admission", "Accommodation proof"] },
      { name: "Talent Passport (Work)", category: "work", icon: "Award", description: "Multi-year work and residence permit for skilled professionals and founders.", processingTime: "6–10 weeks", fee: "€99", requirements: ["Qualifying job offer or project", "Salary above the required threshold", "Recognised qualifications", "Clean police record"] },
      { name: "Family Visa", category: "family", icon: "Users", description: "Join a spouse or family member resident in France.", processingTime: "8–12 weeks", fee: "€99", requirements: ["Marriage / relationship evidence", "Sponsor's residence & resources", "Accommodation evidence", "Civil documents (translated)"] },
    ],
  },
  {
    slug: "italy",
    name: "Italy",
    shortName: "Italy",
    flag: "🇮🇹",
    region: "Europe",
    tagline: "Income-scaled tuition, work-permit quotas and Mediterranean living.",
    metaDescription:
      "Italy visa consultants in Pakistan — Schengen visit, study (Universitaly), Decreto Flussi work permits and family visas.",
    stats: [
      { label: "Success rate", value: "88%" },
      { label: "Typical processing", value: "3–10 wks" },
      { label: "Tuition/yr", value: "€0–3k" },
    ],
    highlights: [
      { icon: "Euro", title: "Income-scaled tuition", description: "Public universities scale fees to family income, often under €1,000/year with scholarships." },
      { icon: "Briefcase", title: "Work-permit quotas", description: "The Decreto Flussi opens seasonal and non-seasonal work permits each year." },
      { icon: "Sun", title: "Quality of life", description: "History, food and Mediterranean lifestyle at a lower cost than northern Europe." },
    ],
    faqs: [
      { q: "What is the Decreto Flussi?", a: "It's Italy's annual quota decree for work permits (nulla osta). Timing is critical — applications open in specific windows. We track the dates and prepare your file to submit the moment it opens." },
      { q: "Can I study in Italy in English?", a: "Yes — many bachelor's and master's programmes are taught fully in English, especially in engineering, economics and design. We match you to English-taught courses that fit your profile." },
    ],
    visas: [
      { name: "Schengen Visit Visa", category: "tourist", icon: "Plane", description: "Tourism or family visits up to 90 days across the Schengen area.", processingTime: "3–6 weeks", fee: "€90", requirements: [passport, bank6, insurance + " (€30,000 cover)", "Accommodation & itinerary"] },
      { name: "Student Visa", category: "study", icon: "GraduationCap", description: "Study at an Italian university, pre-enrolled via Universitaly.", processingTime: "4–8 weeks", fee: "€50", requirements: ["Universitaly pre-enrolment & admission", "Proof of funds (≈ €6,000/year)", "IELTS 6.0+ or Italian proficiency", "Accommodation proof"] },
      { name: "Work Permit (Decreto Flussi)", category: "work", icon: "Briefcase", description: "Employer-sponsored work permit under Italy's annual quota system.", processingTime: "3–6 months", fee: "€116", requirements: ["Nulla osta (work authorization) from employer", "Signed employment contract", "Attested qualifications", "Clean police record"] },
      { name: "Family Cohesion Visa", category: "family", icon: "Users", description: "Join a family member legally resident in Italy.", processingTime: "8–12 weeks", fee: "€116", requirements: ["Nulla osta for family reunion", "Marriage / birth certificates (legalised)", "Sponsor's income & housing (idoneità)", passport] },
    ],
  },
  {
    slug: "spain",
    name: "Spain",
    shortName: "Spain",
    flag: "🇪🇸",
    region: "Europe",
    tagline: "Digital-nomad and non-lucrative routes, plus affordable study.",
    metaDescription:
      "Spain visa consultants in Pakistan — Schengen visit, student, work and digital-nomad, and family visas.",
    stats: [
      { label: "Success rate", value: "88%" },
      { label: "Typical processing", value: "3–8 wks" },
      { label: "Sunshine days", value: "300+" },
    ],
    highlights: [
      { icon: "Briefcase", title: "Digital Nomad Visa", description: "Remote workers and freelancers can live in Spain with a qualifying income." },
      { icon: "GraduationCap", title: "Affordable study", description: "Public universities with reasonable tuition and a rich student life." },
      { icon: "Sun", title: "Lifestyle & climate", description: "Warm weather, safety and a relaxed pace across vibrant cities." },
    ],
    faqs: [
      { q: "What income is needed for Spain's Digital Nomad Visa?", a: "Roughly 200% of the national minimum wage (about €2,650/month), with proof of remote employment or freelance clients outside Spain. We assemble the contracts and financial evidence." },
      { q: "Is the non-lucrative visa an option?", a: "Yes, if you can show sufficient passive income/savings and won't work locally. We advise which residence route best fits your situation." },
    ],
    visas: [
      { name: "Schengen Visit Visa", category: "tourist", icon: "Plane", description: "Tourism or family visits up to 90 days across the Schengen area.", processingTime: "3–6 weeks", fee: "€90", requirements: [passport, bank6, insurance + " (€30,000 cover)", "Accommodation & itinerary"] },
      { name: "Student Visa", category: "study", icon: "GraduationCap", description: "Study at a Spanish university or accredited institution.", processingTime: "4–8 weeks", fee: "€80", requirements: ["University admission letter", "Proof of funds (≈ €600/month)", "Private medical insurance", "Clean criminal record certificate"] },
      { name: "Work / Digital Nomad Visa", category: "work", icon: "Briefcase", description: "Employer-sponsored work or remote-work residence for qualifying earners.", processingTime: "4–10 weeks", fee: "€80", requirements: ["Job offer or remote-work contracts", "Qualifying income evidence", "Attested qualifications", "Private health insurance"] },
      { name: "Family Reunification", category: "family", icon: "Users", description: "Join a family member legally resident in Spain.", processingTime: "8–12 weeks", fee: "€80", requirements: ["Sponsor's residence & income", "Marriage / birth certificates (legalised)", "Housing suitability report", passport] },
    ],
  },
  {
    slug: "netherlands",
    name: "Netherlands",
    shortName: "Netherlands",
    flag: "🇳🇱",
    region: "Europe",
    tagline: "English-taught degrees, the highly-skilled migrant route and orientation year.",
    metaDescription:
      "Netherlands visa consultants in Pakistan — Schengen visit, English-taught study, highly-skilled migrant work and family visas.",
    stats: [
      { label: "Success rate", value: "90%" },
      { label: "Typical processing", value: "2–8 wks" },
      { label: "English-taught", value: "2,000+" },
    ],
    highlights: [
      { icon: "GraduationCap", title: "English-taught degrees", description: "One of Europe's largest ranges of English-taught programmes, plus an orientation year to find work." },
      { icon: "Briefcase", title: "Highly-skilled migrant", description: "Fast, salary-based work permits favoured by tech and engineering employers." },
      { icon: "Globe2", title: "Schengen & connectivity", description: "Central EU location with excellent transport and an English-friendly society." },
    ],
    faqs: [
      { q: "What salary is needed for the highly-skilled migrant permit?", a: "A recognised sponsor must offer at or above the annual salary threshold (higher for over-30s, lower for recent graduates). We confirm the current figure for your case." },
      { q: "Can I stay to find work after graduating?", a: "Yes — the orientation year (zoekjaar) gives graduates 12 months of open work rights to find a job or start a business." },
    ],
    visas: [
      { name: "Schengen Visit Visa", category: "tourist", icon: "Plane", description: "Tourism or family visits up to 90 days across the Schengen area.", processingTime: "2–4 weeks", fee: "€90", requirements: [passport, bank6, insurance + " (€30,000 cover)", "Accommodation & itinerary"] },
      { name: "Student Visa (MVV)", category: "study", icon: "GraduationCap", description: "Study at a Dutch university, mostly in English, with an orientation year after.", processingTime: "2–6 weeks", fee: "€228", requirements: ["Admission from a recognised institution", "Proof of funds (≈ €13,800/year)", "IELTS 6.0–6.5+", passport] },
      { name: "Highly-Skilled Migrant Visa", category: "work", icon: "Briefcase", description: "Salary-based work permit sponsored by a recognised Dutch employer.", processingTime: "2–6 weeks", fee: "€380", requirements: ["Job offer from a recognised sponsor", "Salary above the required threshold", "Recognised qualifications", passport] },
      { name: "Family / Partner Visa", category: "family", icon: "Users", description: "Join a partner or family member resident in the Netherlands.", processingTime: "8–12 weeks", fee: "€380", requirements: ["Relationship / marriage evidence", "Sponsor's income & residence", "Civic integration basics where required", passport] },
    ],
  },
  {
    slug: "ireland",
    name: "Ireland",
    shortName: "Ireland",
    flag: "🇮🇪",
    region: "Europe",
    tagline: "English-speaking EU, the Critical Skills permit and post-study work.",
    metaDescription:
      "Ireland visa consultants in Pakistan — visit, study with post-study work, Critical Skills employment and family visas.",
    stats: [
      { label: "Success rate", value: "89%" },
      { label: "Typical processing", value: "4–8 wks" },
      { label: "Tech HQs", value: "1,000+" },
    ],
    highlights: [
      { icon: "Briefcase", title: "Critical Skills permit", description: "Fast-track work permits for in-demand roles, with a direct route to residence." },
      { icon: "GraduationCap", title: "Post-study work", description: "The Third Level Graduate scheme gives up to 2 years to work after your degree." },
      { icon: "Globe2", title: "English-speaking EU", description: "Study and work in English inside the European Union." },
    ],
    faqs: [
      { q: "How much money must a student show for Ireland?", a: "Typically around €10,000 in living costs for the year, plus tuition paid. We prepare a financial file that meets INIS requirements." },
      { q: "What is the Critical Skills Employment Permit?", a: "It's for high-demand occupations (IT, engineering, healthcare) above a salary threshold, offering immediate family join rights and a fast path to long-term residence." },
    ],
    visas: [
      { name: "Visit Visa", category: "tourist", icon: "Plane", description: "Tourism or family visits to Ireland (not part of Schengen).", processingTime: "4–8 weeks", fee: "€60", requirements: [passport, bank6, ties, "Invitation / itinerary"] },
      { name: "Student Visa", category: "study", icon: "GraduationCap", description: "Study at an Irish institution with post-study work rights.", processingTime: "4–8 weeks", fee: "€60", requirements: ["Letter of acceptance & fees paid", "Proof of funds (≈ €10,000)", "IELTS 6.0+", "Private medical insurance"] },
      { name: "Critical Skills / Work Permit", category: "work", icon: "Briefcase", description: "Employer-sponsored permit for in-demand occupations.", processingTime: "6–10 weeks", fee: "€1,000 permit", requirements: ["Job offer above the salary threshold", "Relevant qualifications / experience", "Employment permit issued", passport] },
      { name: "Family / Join Family Visa", category: "family", icon: "Users", description: "Join a spouse or family member legally resident in Ireland.", processingTime: "8–12 weeks", fee: "€60", requirements: ["Relationship / marriage evidence", "Sponsor's residence & income", "Accommodation evidence", passport] },
    ],
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    shortName: "Switzerland",
    flag: "🇨🇭",
    region: "Europe",
    tagline: "World-leading salaries, top universities and Alpine quality of life.",
    metaDescription:
      "Switzerland visa consultants in Pakistan — Schengen visit, study, work permits and family reunion visas.",
    stats: [
      { label: "Success rate", value: "87%" },
      { label: "Typical processing", value: "4–12 wks" },
      { label: "Avg salary", value: "Top 3" },
    ],
    highlights: [
      { icon: "TrendingUp", title: "Highest salaries", description: "Among the world's best pay and living standards, especially in finance, pharma and tech." },
      { icon: "GraduationCap", title: "Elite universities", description: "ETH Zurich, EPFL and top hospitality schools with strong global reputations." },
      { icon: "Mountain", title: "Quality of life", description: "Safety, efficiency and stunning Alpine surroundings." },
    ],
    faqs: [
      { q: "Is it hard to get a Swiss work permit?", a: "Non-EU permits are quota-limited and employer-driven — the employer must justify the hire. We help position strong, in-demand profiles and prepare a complete file." },
      { q: "Can I study in Switzerland affordably?", a: "Public university tuition is relatively low, though living costs are high. We build a realistic financial plan and target scholarships where available." },
    ],
    visas: [
      { name: "Schengen Visit Visa", category: "tourist", icon: "Plane", description: "Tourism or family visits up to 90 days (Switzerland is in Schengen).", processingTime: "2–6 weeks", fee: "€90", requirements: [passport, bank6, insurance + " (€30,000 cover)", "Accommodation & itinerary"] },
      { name: "Student Visa", category: "study", icon: "GraduationCap", description: "Study at a Swiss university or higher institution.", processingTime: "6–12 weeks", fee: "CHF 88", requirements: ["University admission letter", "Proof of funds (≈ CHF 21,000/year)", "Language proficiency (as required)", "Commitment to leave after study"] },
      { name: "Work Permit", category: "work", icon: "Briefcase", description: "Employer-sponsored, quota-based work permit for skilled roles.", processingTime: "8–12 weeks", fee: "Varies by canton", requirements: ["Job offer from a Swiss employer", "Employer labour-market justification", "Recognised qualifications", passport] },
      { name: "Family Reunion", category: "family", icon: "Users", description: "Join a family member legally resident in Switzerland.", processingTime: "8–12 weeks", fee: "Varies by canton", requirements: ["Marriage / relationship evidence", "Sponsor's permit, income & housing", "Civil documents (legalised)", passport] },
    ],
  },
  {
    slug: "sweden",
    name: "Sweden",
    shortName: "Sweden",
    flag: "🇸🇪",
    region: "Europe",
    tagline: "Innovation, English-taught masters and a strong work-permit system.",
    metaDescription:
      "Sweden visa consultants in Pakistan — Schengen visit, study, work permits and family reunion visas.",
    stats: [
      { label: "Success rate", value: "90%" },
      { label: "Typical processing", value: "4–12 wks" },
      { label: "English-taught", value: "1,000+" },
    ],
    highlights: [
      { icon: "Briefcase", title: "Clear work permits", description: "A transparent, employer-driven work-permit system with family included." },
      { icon: "GraduationCap", title: "English masters", description: "Many English-taught master's programmes and generous scholarships." },
      { icon: "ShieldCheck", title: "Work-life balance", description: "Strong social benefits, safety and family-friendly policies." },
    ],
    faqs: [
      { q: "Does a Swedish work permit include my family?", a: "Yes — spouses and children can usually be included, and partners typically receive work rights. We prepare the family applications together." },
      { q: "Is study in Sweden free?", a: "Tuition applies to non-EU students, but scholarships (including the Swedish Institute) are available. We identify funded options that match your field." },
    ],
    visas: [
      { name: "Schengen Visit Visa", category: "tourist", icon: "Plane", description: "Tourism or family visits up to 90 days across the Schengen area.", processingTime: "2–6 weeks", fee: "€90", requirements: [passport, bank6, insurance + " (€30,000 cover)", "Accommodation & itinerary"] },
      { name: "Student Visa (Residence Permit)", category: "study", icon: "GraduationCap", description: "Study at a Swedish university, mostly in English.", processingTime: "4–10 weeks", fee: "SEK 1,500", requirements: ["Admission & tuition first instalment", "Proof of funds (≈ SEK 10,314/month)", "IELTS 6.0–6.5+", "Comprehensive health insurance"] },
      { name: "Work Permit", category: "work", icon: "Briefcase", description: "Employer-sponsored work permit with family included.", processingTime: "4–12 weeks", fee: "SEK 2,200", requirements: ["Job offer meeting salary & insurance terms", "Advertised position (EU rules)", "Recognised qualifications", passport] },
      { name: "Family Reunion", category: "family", icon: "Users", description: "Join a family member legally resident in Sweden.", processingTime: "8–16 weeks", fee: "SEK 1,500", requirements: ["Relationship / marriage evidence", "Sponsor's residence & maintenance", "Housing of sufficient size", passport] },
    ],
  },
  {
    slug: "japan",
    name: "Japan",
    shortName: "Japan",
    flag: "🇯🇵",
    region: "Asia",
    tagline: "The Highly-Skilled Professional visa and a demand for global talent.",
    metaDescription:
      "Japan visa consultants in Pakistan — tourist, student, engineer/specialist and highly-skilled work, and dependent visas.",
    stats: [
      { label: "Success rate", value: "88%" },
      { label: "Typical processing", value: "4–10 wks" },
      { label: "Job openings", value: "High" },
    ],
    highlights: [
      { icon: "Award", title: "Highly-Skilled Professional", description: "A points-based visa with fast-track permanent residence for top talent." },
      { icon: "Briefcase", title: "Engineer / Specialist", description: "Strong demand for IT, engineering and specialist roles via the CoE system." },
      { icon: "ShieldCheck", title: "Safety & precision", description: "One of the world's safest, most orderly societies with excellent infrastructure." },
    ],
    faqs: [
      { q: "What is a Certificate of Eligibility (CoE)?", a: "For most long-stay visas, your Japanese employer or school first obtains a CoE from immigration; the visa is then issued at the embassy. We coordinate the CoE and embassy steps." },
      { q: "Do I need Japanese language?", a: "For engineer/specialist roles many employers work in English, but Japanese (JLPT) strengthens applications and daily life. We advise based on your target role." },
    ],
    visas: [
      { name: "Tourist Visa", category: "tourist", icon: "Plane", description: "Short-stay tourism or family visits to Japan.", processingTime: "1–3 weeks", fee: "Approx PKR equivalent", requirements: [passport, bank6, "Detailed itinerary & flight/hotel bookings", ties] },
      { name: "Student Visa", category: "study", icon: "GraduationCap", description: "Study at a Japanese university or language school (CoE-based).", processingTime: "6–10 weeks", fee: "Low (post-CoE)", requirements: ["Certificate of Eligibility (school-sponsored)", "Proof of funds / sponsor", "Academic records", passport] },
      { name: "Engineer / Highly-Skilled Visa", category: "work", icon: "Award", description: "Work visa for engineers, specialists and highly-skilled professionals.", processingTime: "4–10 weeks", fee: "Low (post-CoE)", requirements: ["Job offer & Certificate of Eligibility", "Relevant degree or experience", "Employment contract", passport] },
      { name: "Dependent Visa", category: "family", icon: "Users", description: "Join a spouse or parent working or studying in Japan.", processingTime: "4–8 weeks", fee: "Low (post-CoE)", requirements: ["Certificate of Eligibility (dependent)", "Marriage / birth certificate", "Sponsor's residence & income", passport] },
    ],
  },
  {
    slug: "south-korea",
    name: "South Korea",
    shortName: "S. Korea",
    flag: "🇰🇷",
    region: "Asia",
    tagline: "Tech, scholarships and the points-based skilled worker route.",
    metaDescription:
      "South Korea visa consultants in Pakistan — tourist, student (D-2), skilled worker (E-7) and family visas.",
    stats: [
      { label: "Success rate", value: "87%" },
      { label: "Typical processing", value: "3–8 wks" },
      { label: "Scholarships", value: "GKS+" },
    ],
    highlights: [
      { icon: "GraduationCap", title: "Global Korea Scholarship", description: "Generous government scholarships covering tuition and living for strong students." },
      { icon: "Briefcase", title: "E-7 skilled worker", description: "Employer-sponsored visa for professionals in tech, engineering and more." },
      { icon: "TrendingUp", title: "Tech economy", description: "Home to global leaders in electronics, IT and manufacturing." },
    ],
    faqs: [
      { q: "What is the D-2 student visa?", a: "It's the degree-study visa for universities. You'll need admission, proof of funds and often basic Korean or an English-taught programme. We manage the CoE-style process end to end." },
      { q: "How does the E-7 work visa work?", a: "A Korean employer sponsors you for a designated skilled occupation. We help confirm eligibility, prepare the file and coordinate with the employer." },
    ],
    visas: [
      { name: "Tourist Visa (C-3)", category: "tourist", icon: "Plane", description: "Short-stay tourism or family visits to South Korea.", processingTime: "2–4 weeks", fee: "Approx PKR equivalent", requirements: [passport, bank6, "Itinerary & bookings", ties] },
      { name: "Student Visa (D-2)", category: "study", icon: "GraduationCap", description: "Degree study at a Korean university.", processingTime: "3–6 weeks", fee: "Low", requirements: ["University admission / CoE", "Proof of funds (≈ USD 10,000)", "Academic transcripts", "Korean/English proficiency as required"] },
      { name: "Skilled Worker (E-7)", category: "work", icon: "Briefcase", description: "Employer-sponsored visa for designated skilled occupations.", processingTime: "4–8 weeks", fee: "Low", requirements: ["Job offer in a designated occupation", "Relevant degree or experience", "Employment contract & CoE", passport] },
      { name: "Family / Dependent Visa", category: "family", icon: "Users", description: "Join a spouse or parent residing in South Korea.", processingTime: "4–8 weeks", fee: "Low", requirements: ["Marriage / birth certificate", "Sponsor's residence & income", "Invitation & CoE", passport] },
    ],
  },
  {
    slug: "uae",
    name: "United Arab Emirates",
    shortName: "UAE",
    flag: "🇦🇪",
    region: "Middle East",
    tagline: "Tax-free income, the Golden Visa and a hub two hours from home.",
    metaDescription:
      "UAE visa consultants in Pakistan — visit, study, employment and Golden Visa, and family sponsorship.",
    stats: [
      { label: "Success rate", value: "95%" },
      { label: "Typical processing", value: "3–10 days" },
      { label: "Income tax", value: "0%" },
    ],
    highlights: [
      { icon: "TrendingUp", title: "Tax-free salaries", description: "Zero personal income tax and a huge Pakistani community across the Emirates." },
      { icon: "Award", title: "Golden Visa", description: "Long-term 5–10 year residence for investors, skilled talent and top graduates." },
      { icon: "Plane", title: "Close to home", description: "A short flight from Pakistan with frequent, affordable connections." },
    ],
    faqs: [
      { q: "Who qualifies for the UAE Golden Visa?", a: "Investors, entrepreneurs, highly-skilled professionals, outstanding students and certain specialists. We assess your eligibility and prepare the nomination and documents." },
      { q: "How fast is a UAE employment visa?", a: "Once you have an offer and entry permit, the process is often just days to a couple of weeks. We coordinate the entry permit, medical, Emirates ID and stamping." },
    ],
    visas: [
      { name: "Visit / Tourist Visa", category: "tourist", icon: "Plane", description: "Tourism or family visits, typically 30–90 days.", processingTime: "3–7 days", fee: "From AED 350", requirements: [passport, "Confirmed return ticket", "Hotel booking or host details", "Recent photograph"] },
      { name: "Student Visa", category: "study", icon: "GraduationCap", description: "Study at a UAE university, sponsored by the institution.", processingTime: "1–3 weeks", fee: "Varies", requirements: ["University admission & sponsorship", "Proof of fees / funds", "Medical fitness test", passport] },
      { name: "Employment / Golden Visa", category: "work", icon: "Award", description: "Employer-sponsored work visa or long-term Golden Visa residence.", processingTime: "1–3 weeks", fee: "Varies", requirements: ["Job offer / entry permit (or Golden Visa nomination)", "Attested qualifications", "Medical fitness test & Emirates ID", passport] },
      { name: "Family Sponsorship", category: "family", icon: "Users", description: "Sponsor a spouse, children or parents as a UAE resident.", processingTime: "1–3 weeks", fee: "Varies", requirements: ["Sponsor's residence visa & salary threshold", "Attested marriage / birth certificates", "Ejari tenancy contract", "Medical test for dependents 18+"] },
    ],
  },
  {
    slug: "singapore",
    name: "Singapore",
    shortName: "Singapore",
    flag: "🇸🇬",
    region: "Asia",
    tagline: "A global business hub with the Employment Pass and top universities.",
    metaDescription:
      "Singapore visa consultants in Pakistan — visit, study, Employment Pass / S Pass work, and dependant passes.",
    stats: [
      { label: "Success rate", value: "90%" },
      { label: "Typical processing", value: "1–4 wks" },
      { label: "Ease of business", value: "Top 5" },
    ],
    highlights: [
      { icon: "Briefcase", title: "Employment Pass", description: "Salary-based work pass for professionals, with dependant options." },
      { icon: "GraduationCap", title: "World-top universities", description: "NUS and NTU rank among the best in the world, with strong industry links." },
      { icon: "ShieldCheck", title: "Safe & efficient", description: "A safe, English-speaking hub connecting all of Asia." },
    ],
    faqs: [
      { q: "What salary is needed for an Employment Pass?", a: "A qualifying monthly salary (higher for older/experienced candidates) plus the points-based COMPASS assessment. We check your eligibility and strengthen the profile before applying." },
      { q: "Can my family join me in Singapore?", a: "Employment Pass holders above a salary threshold can sponsor a Dependant's Pass for spouse and children. We prepare the linked applications." },
    ],
    visas: [
      { name: "Visit Visa", category: "tourist", icon: "Plane", description: "Short-stay tourism or family visits to Singapore.", processingTime: "1–2 weeks", fee: "SGD 30", requirements: [passport, "Confirmed onward travel", "Proof of funds", "Local contact / itinerary"] },
      { name: "Student Pass", category: "study", icon: "GraduationCap", description: "Study at a Singapore university or approved institution.", processingTime: "2–4 weeks", fee: "SGD 90", requirements: ["Institution admission & IPA", "Proof of funds / tuition", "Medical examination", passport] },
      { name: "Employment Pass / S Pass", category: "work", icon: "Briefcase", description: "Salary-based work pass for professionals and skilled staff.", processingTime: "1–3 weeks", fee: "SGD 105+", requirements: ["Job offer meeting salary & COMPASS criteria", "Relevant qualifications", "Employer application (MOM)", passport] },
      { name: "Dependant's Pass", category: "family", icon: "Users", description: "Join a spouse or parent holding an eligible work pass.", processingTime: "1–3 weeks", fee: "SGD 105", requirements: ["Sponsor's eligible pass & salary", "Marriage / birth certificate", "Employer/sponsor application", passport] },
    ],
  },
];
