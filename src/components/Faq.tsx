import { ChevronDown } from "lucide-react";

type Props = {
  items: { q: string; a: string }[];
};

export default function Faq({ items }: Props) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.q} className="glass group rounded-2xl">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-[0.95rem] font-semibold text-white [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDown
              className="size-5 shrink-0 text-zinc-400 transition-transform duration-300 group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <p className="px-6 pb-5 text-sm leading-relaxed text-zinc-400">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
