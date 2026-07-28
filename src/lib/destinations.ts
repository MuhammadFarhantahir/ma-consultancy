import type { LucideIcon } from "lucide-react";
import {
  Award,
  Briefcase,
  Building2,
  Euro,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Mountain,
  Plane,
  ShieldCheck,
  Sun,
  TrendingUp,
  Users,
  Globe2,
} from "lucide-react";

export type VisaCategory = "tourist" | "work" | "study" | "family";

export type VisaType = {
  name: string;
  icon: LucideIcon;
  category: VisaCategory;
  description: string;
  processingTime: string;
  fee: string; // display string — indicative, disclaimed in UI
  requirements: string[];
};

export type Destination = {
  slug: string;
  name: string;
  shortName: string;
  flag: string;
  tagline: string;
  metaDescription: string;
  /** Real landmark photo (public/images/, Unsplash license). */
  image?: string;
  stats: { label: string; value: string }[];
  highlights: { icon: LucideIcon; title: string; description: string }[];
  visaTypes: VisaType[];
  faqs: { q: string; a: string }[];
};

export type Category = {
  slug: string;
  category: VisaCategory;
  name: string;
  icon: LucideIcon;
  blurb: string;
  metaDescription: string;
};

export const CATEGORIES: Category[] = [
  {
    slug: "tourist-visa",
    category: "tourist",
    name: "Tourist Visa",
    icon: Plane,
    blurb:
      "Travel the world for tourism, family visits and leisure — visit visas for the USA, Canada, Australia, Schengen Europe and New Zealand.",
    metaDescription:
      "Tourist and visit visa services from Pakistan — USA B1/B2, Canada visit & Super Visa, Australia 600, Schengen and New Zealand visitor visas.",
  },
  {
    slug: "work-visa",
    category: "work",
    name: "Work Visa",
    icon: Briefcase,
    blurb:
      "Work opportunities across the globe — skilled migration, employer-sponsored permits and self-petition routes that lead to residence.",
    metaDescription:
      "Work visa and skilled immigration services from Pakistan — USA EB-2 NIW & EB-3, Canada Express Entry & PNP, Australia 189/190/491, Germany Opportunity Card, NZ skilled visas.",
  },
  {
    slug: "study-visa",
    category: "study",
    name: "Study Visa",
    icon: GraduationCap,
    blurb:
      "Study in top universities worldwide — admissions, financial files and interview preparation with post-study work rights in view.",
    metaDescription:
      "Study visa services from Pakistan — USA F-1, Canada study permits, Australia subclass 500, low-tuition Europe and New Zealand student visas.",
  },
  {
    slug: "family-visa",
    category: "family",
    name: "Family Visa",
    icon: Users,
    blurb:
      "Reunite with your loved ones abroad — spouse, children and parent visas with relationship evidence prepared properly.",
    metaDescription:
      "Family, spouse and partner visa services from Pakistan — USA family immigration, Canada spousal sponsorship and Australia partner visas.",
  },
];

export const getCategory = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug);

export const DESTINATIONS: Destination[] = [
  {
    slug: "usa",
    name: "United States",
    shortName: "USA",
    flag: "🇺🇸",
    tagline: "The world's biggest economy — and its most powerful passport stamp.",
    metaDescription:
      "USA visa consultants in Pakistan. F-1 student visas, B1/B2 visit visas, EB-2 NIW and EB-3 work immigration — expert guidance from file to interview.",
    image: "/images/usa.jpg",
    stats: [
      { label: "Success rate", value: "93%" },
      { label: "Typical processing", value: "3–8 wks" },
      { label: "Visas secured", value: "2,400+" },
    ],
    highlights: [
      {
        icon: GraduationCap,
        title: "4,000+ universities",
        description:
          "From Ivy League to affordable state schools — with OPT work rights after graduation.",
      },
      {
        icon: TrendingUp,
        title: "Highest salaries on earth",
        description:
          "Tech, medicine and engineering salaries that repay your investment in a few years.",
      },
      {
        icon: Award,
        title: "Self-petition green cards",
        description:
          "EB-2 NIW lets accomplished professionals immigrate without any employer sponsor.",
      },
      {
        icon: Users,
        title: "Strong Pakistani community",
        description:
          "Over half a million Pakistani-Americans — networks in every major city.",
      },
    ],
    visaTypes: [
      {
        name: "Student Visa (F-1)",
        icon: GraduationCap,
        category: "study",
        description:
          "For full-time study at a US university, college or language school. We handle admissions, I-20, DS-160 and interview prep.",
        processingTime: "3–8 weeks after I-20",
        fee: "From $535 (SEVIS + MRV)",
        requirements: [
          "Valid passport (6+ months)",
          "I-20 from a SEVP-approved institution",
          "Proof of funds for first year (tuition + living)",
          "IELTS / TOEFL / Duolingo score",
          "Strong ties to Pakistan for interview",
        ],
      },
      {
        name: "Visit Visa (B1/B2)",
        icon: Plane,
        category: "tourist",
        description:
          "Tourism, family visits and business trips. We build a convincing file and coach you for the consular interview.",
        processingTime: "Interview wait varies",
        fee: "$185 MRV fee",
        requirements: [
          "Valid passport",
          "DS-160 confirmation",
          "6-month bank statement",
          "Employment / business proof in Pakistan",
          "Travel history helps (not mandatory)",
        ],
      },
      {
        name: "EB-2 NIW (National Interest Waiver)",
        icon: Award,
        category: "work",
        description:
          "A green card for professionals with advanced degrees or exceptional ability — no employer or job offer needed. Ideal for doctors, engineers and researchers.",
        processingTime: "12–24 months",
        fee: "From $2,805 in USCIS fees",
        requirements: [
          "Master's degree or Bachelor's + 5 years experience",
          "Evidence of exceptional ability (publications, awards, leadership)",
          "Work in an area of substantial merit to the US",
          "Well-positioned to advance your field",
        ],
      },
      {
        name: "EB-3 Skilled Worker",
        icon: Briefcase,
        category: "work",
        description:
          "Employment-based green card via a US employer sponsor with an approved labour certification (PERM).",
        processingTime: "18–36 months",
        fee: "Employer-sponsored",
        requirements: [
          "US job offer with PERM labour certification",
          "2+ years experience or relevant degree",
          "Clean criminal & medical record",
        ],
      },
      {
        name: "Family Immigration",
        icon: Users,
        category: "family",
        description:
          "Sponsored by a US-citizen or green-card-holding spouse, parent, child or sibling. We prepare the full I-130 petition package.",
        processingTime: "1–10 years by category",
        fee: "From $675",
        requirements: [
          "Qualifying relative in the US",
          "Sponsor meets income requirements (I-864)",
          "Genuine relationship evidence",
        ],
      },
    ],
    faqs: [
      {
        q: "How long is the US visa interview wait in Pakistan?",
        a: "B1/B2 interview appointments at Islamabad and Karachi fluctuate from weeks to several months. Student (F-1) appointments are prioritised before semester intakes. We monitor slots daily and book the earliest available date for you.",
      },
      {
        q: "How much bank balance do I need for a US visit visa?",
        a: "There is no official figure — consular officers look for funds consistent with your trip plan and income history, typically enough to cover your stay comfortably. A stable 6-month statement matters far more than a sudden large deposit.",
      },
      {
        q: "I was refused under 214(b). Can I reapply?",
        a: "Yes, there is no waiting period. But reapplying with the same profile usually brings the same result. We analyse the refusal, strengthen your ties and documentation, and advise the right time to reapply.",
      },
      {
        q: "Can I get a US green card without a job offer?",
        a: "Yes — the EB-2 National Interest Waiver lets professionals with advanced degrees or exceptional ability self-petition. Pakistani doctors, engineers, academics and entrepreneurs are approved every year. Ask us for a free NIW profile evaluation.",
      },
      {
        q: "Can my spouse and children come with me on an F-1?",
        a: "Yes, as F-2 dependants. Your spouse can't work on F-2, but children can attend school. Many students later move the family to H-1B or green-card status.",
      },
    ],
  },
  {
    slug: "canada",
    name: "Canada",
    shortName: "Canada",
    flag: "🇨🇦",
    tagline: "Immigration-friendly, family-first — the clearest road to a second passport.",
    metaDescription:
      "Canada visa consultants in Pakistan. Study permits, Express Entry, Provincial Nominee Programs, visit visas and spousal sponsorship — end-to-end guidance.",
    image: "/images/canada.jpg",
    stats: [
      { label: "Success rate", value: "96%" },
      { label: "Typical processing", value: "8–16 wks" },
      { label: "Visas secured", value: "3,100+" },
    ],
    highlights: [
      {
        icon: Home,
        title: "Clear path to PR",
        description:
          "Study → work permit → permanent residence → citizenship in as little as 5–6 years.",
      },
      {
        icon: HeartPulse,
        title: "Free healthcare & schooling",
        description:
          "Public healthcare and free schooling for children once you're a resident.",
      },
      {
        icon: Briefcase,
        title: "Skilled workers wanted",
        description:
          "Express Entry and provincial programs actively invite engineers, tradespeople, nurses and IT talent.",
      },
      {
        icon: Users,
        title: "Sponsor your family",
        description:
          "Spouses, children and parents can join you — Canada treats family reunification as a priority.",
      },
    ],
    visaTypes: [
      {
        name: "Study Permit",
        icon: GraduationCap,
        category: "study",
        description:
          "Full-time study at a designated learning institution, with a Post-Graduation Work Permit that leads to PR.",
        processingTime: "8–14 weeks",
        fee: "CAD 150 + biometrics",
        requirements: [
          "Acceptance letter from a DLI",
          "Provincial Attestation Letter (PAL)",
          "GIC / proof of funds (≈ CAD 22,895 + tuition)",
          "IELTS (typically 6.0+)",
          "Study plan / statement of purpose",
        ],
      },
      {
        name: "Express Entry (FSW)",
        icon: TrendingUp,
        category: "work",
        description:
          "Canada's flagship skilled-immigration system. We optimise your CRS score and manage your profile through the draw.",
        processingTime: "6–12 months",
        fee: "From CAD 1,525",
        requirements: [
          "1+ year skilled work experience (TEER 0–3)",
          "IELTS CLB 7+ (6.0 in each band or higher)",
          "ECA for your degree (WES)",
          "Proof of settlement funds",
        ],
      },
      {
        name: "Provincial Nominee (PNP)",
        icon: Landmark,
        category: "work",
        description:
          "Provinces nominate workers in demand — a nomination adds 600 CRS points and virtually guarantees an invitation.",
        processingTime: "9–18 months",
        fee: "Varies by province",
        requirements: [
          "Occupation on a provincial in-demand list",
          "Language test results",
          "Intent to settle in the nominating province",
        ],
      },
      {
        name: "Visit / Super Visa",
        icon: Plane,
        category: "tourist",
        description:
          "Tourist visas for up to 6 months, and the 5-year multiple-entry Super Visa for parents and grandparents.",
        processingTime: "4–12 weeks",
        fee: "CAD 100 + biometrics",
        requirements: [
          "6-month bank statement",
          "Ties to Pakistan (job, business, property, family)",
          "Invitation letter (if visiting family)",
          "Medical insurance (Super Visa)",
        ],
      },
      {
        name: "Spousal Sponsorship",
        icon: HeartPulse,
        category: "family",
        description:
          "Canadian citizens and PRs can sponsor a spouse. We prepare relationship evidence that leaves no room for doubt.",
        processingTime: "~12 months",
        fee: "CAD 1,205",
        requirements: [
          "Legally married or 12-month common-law",
          "Genuine relationship evidence (photos, chats, transfers)",
          "Sponsor eligibility (no social assistance)",
        ],
      },
    ],
    faqs: [
      {
        q: "How much money do I need to show for a Canadian study permit?",
        a: "First-year tuition plus roughly CAD 22,895 in living funds (2026 requirement outside Quebec), usually via a Guaranteed Investment Certificate (GIC). We structure your financial file so it clears without queries.",
      },
      {
        q: "What CRS score do I need for Express Entry?",
        a: "General draws have recently ranged around 480–540, but category draws (healthcare, trades, French) invite lower scores. If your CRS is below the cut-off, we target provincial nominations that add 600 points.",
      },
      {
        q: "Can I include my spouse and children in Express Entry?",
        a: "Yes — one application covers the whole family, all landing as permanent residents together. A spouse's language test and education can even add points.",
      },
      {
        q: "Is IELTS mandatory for Canada?",
        a: "For Express Entry, yes (IELTS General or CELPIP). For study permits, most DLIs require IELTS 6.0+. We guide borderline candidates to PTE-accepting pathways where possible.",
      },
      {
        q: "My Canada visit visa was refused. What now?",
        a: "Refusal letters cite generic reasons — we order the officer's actual GCMS notes, fix the real weakness, and refile. Most of our successful visit clients come to us after a refusal elsewhere.",
      },
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    shortName: "Australia",
    flag: "🇦🇺",
    tagline: "Points-tested pathways to the world's most liveable cities.",
    metaDescription:
      "Australia visa consultants in Pakistan. Student visas (subclass 500), skilled migration 189/190/491, visitor visas and partner visas — maximise your points.",
    image: "/images/australia.jpg",
    stats: [
      { label: "Success rate", value: "94%" },
      { label: "Typical processing", value: "4–12 wks" },
      { label: "Visas secured", value: "1,800+" },
    ],
    highlights: [
      {
        icon: Sun,
        title: "Lifestyle + salaries",
        description:
          "Minimum wage over AUD 24/hour, sunshine, beaches and four of the world's ten most liveable cities.",
      },
      {
        icon: TrendingUp,
        title: "Transparent points system",
        description:
          "Skilled migration is a formula — age, English, experience. We squeeze every point from your profile.",
      },
      {
        icon: GraduationCap,
        title: "Post-study work rights",
        description:
          "2–4 years of full work rights after graduation, and study counts toward migration points.",
      },
      {
        icon: ShieldCheck,
        title: "PR from day one",
        description:
          "Subclass 189/190 grant permanent residence immediately — Medicare, schooling and all.",
      },
    ],
    visaTypes: [
      {
        name: "Student Visa (Subclass 500)",
        icon: GraduationCap,
        category: "study",
        description:
          "Study at any CRICOS-registered institution with part-time work rights (48 hrs/fortnight) for you and your spouse.",
        processingTime: "4–10 weeks",
        fee: "From AUD 1,600",
        requirements: [
          "CoE from an Australian institution",
          "Genuine Student (GS) statement",
          "Proof of funds (≈ AUD 29,710/year + tuition)",
          "IELTS 6.0+ (or PTE equivalent)",
          "Overseas Student Health Cover",
        ],
      },
      {
        name: "Skilled Independent (189)",
        icon: Award,
        category: "work",
        description:
          "Permanent residence with no sponsor and no state obligation — pure points. The gold standard of Australian visas.",
        processingTime: "6–18 months",
        fee: "From AUD 4,910",
        requirements: [
          "Occupation on the skilled list",
          "Positive skills assessment",
          "65+ points (realistically 85+ to be invited)",
          "IELTS 7+ / PTE 65+ (Proficient English)",
          "Under 45 years old",
        ],
      },
      {
        name: "Skilled Nominated (190 / 491)",
        icon: Landmark,
        category: "work",
        description:
          "State nomination adds 5–15 points. The 491 regional route is the realistic pathway for many Pakistani professionals.",
        processingTime: "6–18 months",
        fee: "From AUD 4,910",
        requirements: [
          "Occupation on a state's list",
          "Skills assessment + English scores",
          "Commitment to the nominating state / region",
        ],
      },
      {
        name: "Visitor Visa (Subclass 600)",
        icon: Plane,
        category: "tourist",
        description:
          "Tourism and family visits up to 12 months. Fully online — no embassy visit needed.",
        processingTime: "2–6 weeks",
        fee: "From AUD 200",
        requirements: [
          "6-month bank statement",
          "Employment / business evidence",
          "Invitation letter (if visiting family)",
          "Genuine visitor evidence",
        ],
      },
      {
        name: "Partner Visa (309/100)",
        icon: HeartPulse,
        category: "family",
        description:
          "For spouses of Australian citizens and PRs. We compile the four pillars of relationship evidence properly.",
        processingTime: "12–24 months",
        fee: "From AUD 9,095",
        requirements: [
          "Married or 12-month de facto relationship",
          "Financial, social, household & commitment evidence",
          "Sponsor eligibility checks",
        ],
      },
    ],
    faqs: [
      {
        q: "How many points do I need for Australian skilled migration?",
        a: "The legal minimum is 65, but recent invitation rounds favour 85+ for subclass 189. Don't panic at that number — English scores, a spouse's skills, state nomination and regional routes can add 20–30 points to a profile. We calculate your realistic score for free.",
      },
      {
        q: "Which occupations are in demand in Australia?",
        a: "Engineers, software and ICT professionals, nurses, teachers, electricians, chefs, accountants and motor mechanics all appear on the 2026 skilled lists. Every occupation needs a skills assessment from its assessing authority — we manage that entire process.",
      },
      {
        q: "Can I work while studying in Australia?",
        a: "Yes — 48 hours per fortnight during term and unlimited hours during breaks. Your spouse on a dependant visa can also work (unlimited hours if you're studying a Master's).",
      },
      {
        q: "What is the Genuine Student requirement?",
        a: "Since 2024, student applicants answer targeted questions about their study choice, career benefit and circumstances instead of writing a GTE essay. Weak GS answers are now the #1 refusal reason from Pakistan — we draft and rehearse yours carefully.",
      },
      {
        q: "Is Australia PR really permanent?",
        a: "Yes — subclass 189/190 grant indefinite residence with Medicare and public schooling from day one, and citizenship is available after 4 years of residence.",
      },
    ],
  },
  {
    slug: "europe",
    name: "Europe (Schengen)",
    shortName: "Europe",
    flag: "🇪🇺",
    tagline: "27 countries, one visa — study, work and travel across a continent.",
    metaDescription:
      "Schengen and Europe visa consultants in Pakistan. Visit visas, Germany Opportunity Card, low-tuition study in Italy & Germany, and EU work permits.",
    image: "/images/europe.jpg",
    stats: [
      { label: "Success rate", value: "91%" },
      { label: "Typical processing", value: "2–8 wks" },
      { label: "Visas secured", value: "4,500+" },
    ],
    highlights: [
      {
        icon: Globe2,
        title: "One visa, 27 countries",
        description:
          "A single Schengen visa opens France, Italy, Germany, Spain and 23 more borders.",
      },
      {
        icon: Euro,
        title: "Near-zero tuition",
        description:
          "Public universities in Germany and Italy charge little to no tuition — with scholarships on top.",
      },
      {
        icon: Briefcase,
        title: "Job-seeker visas",
        description:
          "Germany's Opportunity Card lets you move first and find work after — no offer needed.",
      },
      {
        icon: Building2,
        title: "Labour shortages = demand",
        description:
          "Ageing Europe needs drivers, welders, nurses, IT and hospitality staff — permits reflect it.",
      },
    ],
    visaTypes: [
      {
        name: "Schengen Visit Visa (Type C)",
        icon: Plane,
        category: "tourist",
        description:
          "Tourism, business or family visits up to 90 days across the whole Schengen area. We pick the right embassy and build a refusal-proof file.",
        processingTime: "2–6 weeks",
        fee: "€90",
        requirements: [
          "Passport valid 3+ months beyond return",
          "Cover letter & full itinerary",
          "6-month bank statement",
          "Travel insurance (€30,000 coverage)",
          "Employment / business proof",
        ],
      },
      {
        name: "Germany Opportunity Card",
        icon: Award,
        category: "work",
        description:
          "The Chancenkarte — a points-based job-seeker visa. Move to Germany for up to a year to find skilled work, no job offer required.",
        processingTime: "6–12 weeks",
        fee: "€75",
        requirements: [
          "Recognised degree or 2-year vocational training",
          "6+ points (age, experience, language, ties)",
          "German A1 or English B2",
          "Blocked account (≈ €1,091/month)",
        ],
      },
      {
        name: "Study in Europe",
        icon: GraduationCap,
        category: "study",
        description:
          "Italy, Germany, France, Hungary and more — public universities with minimal tuition, scholarships like DAAD and Invest Your Talent, and post-study work options.",
        processingTime: "4–12 weeks",
        fee: "€50–€99 by country",
        requirements: [
          "University admission letter",
          "Proof of funds / blocked account",
          "IELTS 6.0+ or programme-specific English",
          "Accommodation evidence",
        ],
      },
      {
        name: "EU Work Permits",
        icon: Briefcase,
        category: "work",
        description:
          "Employer-sponsored permits for Poland, Portugal, Malta, Croatia and beyond — plus the EU Blue Card for high earners.",
        processingTime: "6–16 weeks",
        fee: "Varies by country",
        requirements: [
          "Job offer from an EU employer",
          "Attested qualifications & experience letters",
          "Clean police record",
        ],
      },
      {
        name: "EU Family Reunification",
        icon: HeartPulse,
        category: "family",
        description:
          "Join a spouse, parent or child legally resident in an EU/Schengen country. The exact route and paperwork depend on the member state, which we match to your case.",
        processingTime: "1–4 months",
        fee: "€60–€150 by country",
        requirements: [
          "Sponsor's residence permit in the EU country",
          "Legalised marriage / birth certificates",
          "Proof of sponsor's income & housing",
          "Genuine relationship evidence",
        ],
      },
    ],
    faqs: [
      {
        q: "Which Schengen country is easiest to get a visit visa from Pakistan?",
        a: "There's no officially 'easy' embassy — approval follows the strength of your file and the logic of your itinerary. We match your travel purpose to the consulate with the most favourable and fastest processing for your profile, which changes month to month.",
      },
      {
        q: "What is the Germany Opportunity Card and am I eligible?",
        a: "It's a points-based job-seeker visa: a recognised degree or 2-year vocational qualification plus points for experience, age and language gets you a year in Germany to find work. Many Pakistani engineers, IT professionals and technicians qualify without knowing it — ask for a free points check.",
      },
      {
        q: "Can I really study in Europe for free?",
        a: "Close to it. German public universities charge only a semester fee (€150–€350), and Italian universities scale tuition to family income — often under €1,000/year with regional scholarships that also cover living costs.",
      },
      {
        q: "Does a Schengen refusal affect future applications?",
        a: "A refusal is recorded in the VIS system but is not a ban. A well-prepared reapplication addressing the refusal grounds is routinely approved — we've done it hundreds of times.",
      },
      {
        q: "Can I convert a study visa into work and residence in Europe?",
        a: "Yes. Germany, Italy, France and most EU states offer post-study job-seeker periods (6–18 months), after which a work contract converts to a residence permit and eventually permanent residence.",
      },
    ],
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    shortName: "New Zealand",
    flag: "🇳🇿",
    tagline: "Small country, huge quality of life — and refreshingly clear rules.",
    metaDescription:
      "New Zealand visa consultants in Pakistan. Student visas, Skilled Migrant Category, Accredited Employer Work Visas and visitor visas — honest, expert guidance.",
    image: "/images/new-zealand.jpg",
    stats: [
      { label: "Success rate", value: "92%" },
      { label: "Typical processing", value: "4–10 wks" },
      { label: "Visas secured", value: "900+" },
    ],
    highlights: [
      {
        icon: Mountain,
        title: "Work-life balance",
        description:
          "Consistently top-5 globally for safety, air quality and raising a family.",
      },
      {
        icon: ShieldCheck,
        title: "Simple 6-point system",
        description:
          "The Skilled Migrant Category is the most transparent points system in the world.",
      },
      {
        icon: Briefcase,
        title: "Genuine skill shortages",
        description:
          "The Green List fast-tracks nurses, engineers, ICT and trades straight to residence.",
      },
      {
        icon: GraduationCap,
        title: "Post-study work visas",
        description:
          "Up to 3 years of open work rights after completing a New Zealand qualification.",
      },
    ],
    visaTypes: [
      {
        name: "Student Visa",
        icon: GraduationCap,
        category: "study",
        description:
          "Study at universities and Te Pūkenga institutes with part-time work rights and a post-study work visa waiting at the end.",
        processingTime: "4–8 weeks",
        fee: "From NZD 850",
        requirements: [
          "Offer of place from an approved provider",
          "Proof of funds (NZD 20,000+/year + tuition)",
          "IELTS 6.0+ (course dependent)",
          "Genuine intention evidence",
        ],
      },
      {
        name: "Skilled Migrant Category",
        icon: Award,
        category: "work",
        description:
          "Residence via the 6-point system — points from qualifications, NZ registration or income, plus a skilled job offer.",
        processingTime: "6–12 months",
        fee: "From NZD 6,450",
        requirements: [
          "Skilled job or job offer in New Zealand",
          "6 points (degree + experience combinations)",
          "IELTS 6.5+ / equivalent",
          "Under 56 years old",
        ],
      },
      {
        name: "Accredited Employer Work Visa",
        icon: Briefcase,
        category: "work",
        description:
          "Sponsored work visa with NZ-accredited employers — the main gateway for drivers, trades, hospitality and care workers.",
        processingTime: "6–10 weeks",
        fee: "From NZD 1,540",
        requirements: [
          "Job offer from an accredited employer",
          "Pay at or above the market rate",
          "Relevant experience / qualifications",
          "Medical & police certificates",
        ],
      },
      {
        name: "Visitor Visa",
        icon: Plane,
        category: "tourist",
        description:
          "Tourism and family visits up to 9 months. Straightforward online process — when the file is built right.",
        processingTime: "3–6 weeks",
        fee: "From NZD 441",
        requirements: [
          "6-month bank statement",
          "Onward ticket or itinerary",
          "Ties to Pakistan evidence",
          "Sponsor form (if family funded)",
        ],
      },
      {
        name: "Partner / Family Visa",
        icon: HeartPulse,
        category: "family",
        description:
          "Join a partner who is a New Zealand citizen or resident, or accompany a work or student visa holder as a partner or dependent child.",
        processingTime: "3–8 months",
        fee: "From NZD 3,110",
        requirements: [
          "Partner is a NZ citizen, resident or visa holder",
          "12-month living-together relationship evidence",
          "Identity & character documents",
          "Medical certificates",
        ],
      },
    ],
    faqs: [
      {
        q: "How does New Zealand's 6-point system work?",
        a: "You need 6 points plus a skilled job or offer: a Bachelor's is 3 points, Master's 5, PhD 6, and each year of skilled NZ work adds 1 (max 3). Registration-based professions and high income offer alternate routes. It's the simplest system of any destination we handle.",
      },
      {
        q: "What is the Green List?",
        a: "New Zealand's fast-track shortage list. Tier 1 roles (nurses, engineers, ICT specialists) qualify for a Straight to Residence visa — apply for residence from Pakistan the day you have a qualifying job offer.",
      },
      {
        q: "Can I take my family to New Zealand?",
        a: "Yes — partners of most work-visa holders get open work rights, and children attend school as domestic students. Residence applications include the whole family.",
      },
      {
        q: "Is New Zealand cheaper to migrate to than Australia?",
        a: "Government fees are broadly similar, but New Zealand's points threshold is more achievable for mid-career professionals, and the AEWV route needs no points at all — just an accredited employer.",
      },
    ],
  },
];

export const getDestination = (slug: string) =>
  DESTINATIONS.find((d) => d.slug === slug);
