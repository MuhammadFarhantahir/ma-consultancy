export type QuizOption = {
  label: string;
  emoji?: string;
  weight: number;
};

export type QuizQuestion = {
  id: string;
  title: string;
  subtitle?: string;
  options: QuizOption[];
};

export const QUESTIONS: QuizQuestion[] = [
  {
    id: "destination",
    title: "Where do you want to go?",
    subtitle: "Pick the destination you dream about",
    options: [
      { label: "USA", emoji: "🇺🇸", weight: 0 },
      { label: "Canada", emoji: "🇨🇦", weight: 0 },
      { label: "Australia", emoji: "🇦🇺", weight: 0 },
      { label: "Europe", emoji: "🇪🇺", weight: 0 },
      { label: "New Zealand", emoji: "🇳🇿", weight: 0 },
      { label: "Not sure yet", emoji: "🌍", weight: 0 },
    ],
  },
  {
    id: "goal",
    title: "What's your goal?",
    options: [
      { label: "Study abroad", emoji: "🎓", weight: 0 },
      { label: "Skilled work / immigration", emoji: "💼", weight: 0 },
      { label: "Join family or spouse", emoji: "❤️", weight: 0 },
      { label: "Visit / tourism", emoji: "✈️", weight: 0 },
      { label: "Business", emoji: "🏢", weight: 0 },
    ],
  },
  {
    id: "age",
    title: "Your age bracket?",
    subtitle: "Age affects points in most immigration systems",
    options: [
      { label: "18–29", weight: 3 },
      { label: "30–39", weight: 2 },
      { label: "40–49", weight: 1 },
      { label: "50 or above", weight: 1 },
      { label: "Under 18", weight: 1 },
    ],
  },
  {
    id: "education",
    title: "Highest education completed?",
    options: [
      { label: "Master's or above", weight: 3 },
      { label: "Bachelor's (16 years)", weight: 2 },
      { label: "Intermediate / A-Levels", weight: 1 },
      { label: "Matric / O-Levels", weight: 1 },
    ],
  },
  {
    id: "english",
    title: "Your English proficiency?",
    subtitle: "IELTS, PTE or TOEFL — taken or planned",
    options: [
      { label: "IELTS 7+ (or equivalent)", weight: 3 },
      { label: "IELTS 5.5 – 6.5", weight: 2 },
      { label: "Test booked / preparing", weight: 1 },
      { label: "Not started yet", weight: 0 },
    ],
  },
  {
    id: "experience",
    title: "Full-time work experience?",
    options: [
      { label: "5+ years", weight: 3 },
      { label: "3–5 years", weight: 2 },
      { label: "1–3 years", weight: 1 },
      { label: "Less than 1 year", weight: 0 },
    ],
  },
  {
    id: "funds",
    title: "Funds you can show?",
    subtitle: "Your own or a sponsor's — bank statement value",
    options: [
      { label: "PKR 50 lakh +", weight: 3 },
      { label: "PKR 20–50 lakh", weight: 2 },
      { label: "PKR 10–20 lakh", weight: 1 },
      { label: "Under PKR 10 lakh", weight: 0 },
    ],
  },
  {
    id: "timeline",
    title: "When do you want to apply?",
    options: [
      { label: "Immediately", emoji: "🚀", weight: 0 },
      { label: "Within 1–3 months", weight: 0 },
      { label: "In 3–6 months", weight: 0 },
      { label: "Just exploring", weight: 0 },
    ],
  },
];

/** Max achievable weighted score (age + education + english + experience + funds). */
export const MAX_SCORE = 15;

export type Band = {
  min: number; // percentage threshold
  title: string;
  blurb: string;
};

export const BANDS: Band[] = [
  {
    min: 73,
    title: "Excellent — Strong Profile",
    blurb:
      "Your profile ticks the boxes consulates and immigration systems reward. With the right strategy and a clean file, you're a prime candidate — let's not waste it.",
  },
  {
    min: 40,
    title: "Good — Promising Profile",
    blurb:
      "You have a genuine pathway, with a few gaps worth closing before you apply. The right preparation turns 'promising' into 'approved'.",
  },
  {
    min: 0,
    title: "Let's Build Your Strategy",
    blurb:
      "Applying today would be risky — but profiles like yours succeed every month with the right groundwork: English scores, funds planning and route selection. That's exactly what we do.",
  },
];

export const scorePercent = (weights: number[]) =>
  Math.round((weights.reduce((a, b) => a + b, 0) / MAX_SCORE) * 100);

export const bandFor = (pct: number) => BANDS.find((b) => pct >= b.min)!;
