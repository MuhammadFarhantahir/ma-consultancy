/** Single source of truth for business details — edit here, changes everywhere. */
export const SITE = {
  name: "MA Consultancy",
  url: "https://maconsultancy.uk",
  email: "alihaider@ukom.uk",
  phoneDisplay: "+44 7766 411047",
  whatsapp: "447766411047", // digits only, for wa.me links
  address: "3rd Floor, Misaq-ul-Mall, Faisalabad, Pakistan",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Misaq+ul+Mall+Faisalabad",
  description:
    "MA Consultancy helps Pakistani students, professionals and families secure visas for the USA, Canada, Australia, Europe and New Zealand — from free assessment to visa in hand.",
};

/** Build a WhatsApp deep link with a prefilled message. */
export const wa = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const WA_DEFAULT = wa(
  "Hi MA Consultancy! I'd like a free consultation about my visa options."
);

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Free Assessment", href: "/assessment" },
  { label: "Contact", href: "/contact" },
];

export const PROCESS_STEPS = [
  {
    title: "Free Consultation",
    description:
      "Message us on WhatsApp. A senior consultant reviews your goals, background and timeline — no fee, no pressure.",
  },
  {
    title: "Eligibility & Strategy",
    description:
      "We score your profile against every pathway you qualify for and recommend the strongest route, with honest odds.",
  },
  {
    title: "Document Preparation",
    description:
      "Checklists, financials, attestations and translations — we build an embassy-ready file and close every gap.",
  },
  {
    title: "Application & Interview",
    description:
      "We file your application, book biometrics, and coach you through mock interviews until you walk in confident.",
  },
  {
    title: "Visa & Fly",
    description:
      "Passport back with a visa inside. Pre-departure briefing, accommodation tips, and you're on the plane.",
  },
];
