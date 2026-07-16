type Props = {
  /** Optional destination gradient (complete Tailwind literal) to tint the main blob. */
  gradientClass?: string;
};

/** Animated ambient background. Parent must be `relative`. */
export default function GradientBlobs({ gradientClass }: Props) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className={`absolute -top-40 -left-40 size-[34rem] rounded-full blur-3xl animate-blob md:size-[44rem] ${
          gradientClass
            ? `bg-gradient-to-br ${gradientClass} opacity-25`
            : "bg-blue-600/30"
        }`}
      />
      <div className="absolute top-1/4 -right-48 size-[30rem] rounded-full bg-violet-600/25 blur-3xl animate-blob-slow md:size-[40rem]" />
      <div className="absolute -bottom-56 left-1/4 size-[28rem] rounded-full bg-fuchsia-600/15 blur-3xl animate-blob [animation-delay:-13s] md:size-[36rem]" />
    </div>
  );
}
