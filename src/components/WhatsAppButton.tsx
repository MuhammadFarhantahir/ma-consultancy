import { wa } from "@/lib/site";
import { MessageCircle } from "lucide-react";

type Props = {
  text: string;
  children: React.ReactNode;
  variant?: "solid" | "glass";
  className?: string;
};

export default function WhatsAppButton({
  text,
  children,
  variant = "solid",
  className = "",
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]";
  const styles =
    variant === "solid"
      ? "bg-emerald-500 text-ink-950 shadow-[0_10px_40px_-10px_rgba(16,185,129,0.6)] hover:bg-emerald-400"
      : "glass text-white hover:border-emerald-400/40 hover:bg-emerald-400/10";
  return (
    <a
      href={wa(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles} ${className}`}
    >
      <MessageCircle className="size-4.5" aria-hidden />
      {children}
    </a>
  );
}
