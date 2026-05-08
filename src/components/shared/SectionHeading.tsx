import { cn } from "@/utils/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left"
      )}
    >
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-[var(--accent-sky)]">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-[var(--muted)] sm:text-lg">
        {description}
      </p>
    </div>
  );
}
