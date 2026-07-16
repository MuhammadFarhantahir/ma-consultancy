import { ChevronDown } from "lucide-react";

type Props = {
  items: { q: string; a: string }[];
};

export default function Faq({ items }: Props) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details
          key={item.q}
          className="group rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-sans text-[0.95rem] font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDown
              className="size-5 shrink-0 text-red-600 transition-transform duration-300 group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
