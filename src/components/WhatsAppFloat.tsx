import { MessageCircle } from "lucide-react";
import { WA_DEFAULT } from "@/lib/site";

export default function WhatsAppFloat() {
  return (
    <a
      href={WA_DEFAULT}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with a visa consultant on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-emerald-500 text-white shadow-[0_10px_40px_-8px_rgba(16,185,129,0.7)] transition-transform duration-300 hover:scale-110"
    >
      <span
        className="absolute inset-0 rounded-full bg-emerald-500 animate-pulse-ring"
        aria-hidden
      />
      <MessageCircle className="relative size-6" aria-hidden />
      <span className="pointer-events-none absolute right-full mr-3 hidden w-max rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-navy-900 opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 sm:block">
        Chat with a consultant — free
      </span>
    </a>
  );
}
