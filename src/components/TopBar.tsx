import { MessageCircle, Phone } from "lucide-react";
import { SITE, wa } from "@/lib/site";

export default function TopBar() {
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-11 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-5 text-xs font-medium text-navy-900 sm:text-sm">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="flex items-center gap-2 transition-colors hover:text-red-600"
          >
            <Phone className="size-3.5 text-red-600" aria-hidden />
            {SITE.phoneDisplay}
          </a>
          <a
            href={wa("Hi MA Consultant! I have a question about visas.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 transition-colors hover:text-red-600 sm:flex"
          >
            <MessageCircle className="size-3.5 text-emerald-600" aria-hidden />
            WhatsApp us
          </a>
        </div>
        <a
          href={wa("Hi MA Consultant! I'd like to book a consultation.")}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-navy-900 px-4.5 py-1.5 text-xs font-semibold text-white transition-all duration-300 hover:scale-[1.03] hover:bg-navy-700"
        >
          Book a Consultation
        </a>
      </div>
    </div>
  );
}
