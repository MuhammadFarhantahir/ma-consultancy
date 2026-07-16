type Props = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  onDark?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  onDark = false,
}: Props) {
  const alignCls = align === "center" ? "mx-auto text-center" : "text-left";
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-600">
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15] ${
          onDark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      <span
        className={`mt-5 block h-1 w-16 rounded-full bg-red-600 ${
          align === "center" ? "mx-auto" : ""
        }`}
        aria-hidden
      />
      {subtitle && (
        <p
          className={`mt-5 text-base leading-relaxed ${
            onDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
