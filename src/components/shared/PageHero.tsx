import { Button } from "@/components/shared/Button";
import { Reveal } from "@/components/shared/Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-32 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(75,182,230,0.12),transparent_35%),radial-gradient(circle_at_top_right,rgba(216,175,95,0.16),transparent_30%)]" />
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal className="relative z-10">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-[var(--accent-sky)]">
            {eyebrow}
          </p>
          <h1 className="font-display text-5xl leading-tight text-[var(--ink)] sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            {primaryCta ? (
              <Button href={primaryCta.href} showIcon>
                {primaryCta.label}
              </Button>
            ) : null}
            {secondaryCta ? (
              <Button href={secondaryCta.href} variant="ghost">
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
        </Reveal>

        <Reveal className="relative" delay={0.1}>
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-4 shadow-glow">
            <div className="absolute inset-x-8 top-6 z-10 flex items-center gap-3 rounded-full border border-white/20 bg-slate-950/55 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white backdrop-blur-md">
              Experience Aurora Heights
            </div>
            <img
              alt={title}
              className="h-[440px] w-full rounded-[1.5rem] object-cover"
              src={image}
            />
            <div className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(180deg,rgba(15,23,42,0.08),rgba(15,23,42,0.45))]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
