import { wa } from "@/lib/site";
import { MessageCircle } from "lucide-react";

type Props = {
  text: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  className?: string;
};

export default function WhatsAppButton({
  text,
  children,
  variant = "solid",
  className = "",
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]";
  const styles =
    variant === "solid"
      ? "bg-emerald-500 text-white shadow-[0_8px_30px_-10px_rgba(16,185,129,0.6)] hover:bg-emerald-600"
      : "border border-navy-900/25 bg-white text-navy-900 hover:border-navy-900/50 hover:bg-ivory";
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
