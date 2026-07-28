// App-level unions for the String columns SQLite can't express as enums.

export const ROLES = ["CLIENT", "ADMIN"] as const;
export type Role = (typeof ROLES)[number];

export const APP_STATUSES = [
  "DRAFT",
  "SUBMITTED",
  "IN_REVIEW",
  "MORE_INFO",
  "APPROVED",
  "REJECTED",
] as const;
export type AppStatus = (typeof APP_STATUSES)[number];

export const DOC_STATUSES = ["PENDING", "APPROVED", "REJECTED"] as const;
export type DocStatus = (typeof DOC_STATUSES)[number];

export const VISA_CATEGORIES = ["tourist", "study", "work", "family"] as const;
export type VisaCategory = (typeof VISA_CATEGORIES)[number];

export const APP_STATUS_LABEL: Record<AppStatus, string> = {
  DRAFT: "Draft",
  SUBMITTED: "Submitted",
  IN_REVIEW: "In review",
  MORE_INFO: "More info needed",
  APPROVED: "Approved",
  REJECTED: "Rejected",
};

export const APP_STATUS_STYLE: Record<AppStatus, string> = {
  DRAFT: "bg-slate-100 text-slate-600",
  SUBMITTED: "bg-navy-900/10 text-navy-900",
  IN_REVIEW: "bg-amber-100 text-amber-700",
  MORE_INFO: "bg-red-100 text-red-700",
  APPROVED: "bg-emerald-100 text-emerald-700",
  REJECTED: "bg-red-100 text-red-700",
};

export const DOC_STATUS_LABEL: Record<DocStatus, string> = {
  PENDING: "Pending review",
  APPROVED: "Approved",
  REJECTED: "Rejected",
};

export const DOC_STATUS_STYLE: Record<DocStatus, string> = {
  PENDING: "bg-amber-100 text-amber-700",
  APPROVED: "bg-emerald-100 text-emerald-700",
  REJECTED: "bg-red-100 text-red-700",
};
