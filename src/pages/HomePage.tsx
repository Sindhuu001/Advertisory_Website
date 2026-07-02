import {
  Atom,
  Award,
  BookOpenCheck,
  Globe2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/shared/Button";
import { CounterCard } from "@/components/shared/CounterCard";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TestimonialCarousel } from "@/components/shared/TestimonialCarousel";
import {
  campusGallery,
  differentiators,
  featuredPrograms,
  metrics,
  testimonials,
} from "@/data/siteData";
import { usePageMeta } from "@/hooks/usePageMeta";

const programIcons = [Sparkles, Globe2, Atom, GraduationCap];

export function HomePage() {
  usePageMeta(
    "Home",
    "Premium school marketing website with elegant academics, admissions, and campus life storytelling."
  );

  return (
    <>
      <section className="relative overflow-hidden px-4 pb-16 pt-36 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(75,182,230,0.14),transparent_22%),radial-gradient(circle_at_86%_24%,rgba(216,175,95,0.2),transparent_20%)]" />
        <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal className="relative z-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface-soft)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--muted)]">
              <Star className="h-4 w-4 text-[var(--accent-gold)]" />
              Future Ready Education
            </div>
            <h1 className="mt-7 max-w-4xl font-display text-5xl leading-[1.04] text-[var(--ink)] sm:text-6xl lg:text-7xl">
              Empowering Students to Reach New Heights.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
              A premium school experience shaped by academic rigor, pastoral
              care, and leadership pathways that prepare students for success
              tomorrow.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/admissions" showIcon>
                Apply Now
              </Button>
              <Button href="/academics" variant="ghost">
                Explore Programs
              </Button>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-6 text-sm text-[var(--muted)]">
              <div className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[var(--accent-sky)]" />
                Trusted by 2,400+ families
              </div>
              <div className="inline-flex items-center gap-2">
                <Award className="h-4 w-4 text-[var(--accent-gold)]" />
                Our graduates have built successful careers across diverse
                industries.
              </div>
            </div>
          </Reveal>

          <Reveal className="relative" delay={0.1}>
            <div className="glass-panel relative overflow-hidden rounded-[2.25rem] p-5 shadow-glow">
              <div className="absolute inset-x-8 top-7 z-10 flex items-center justify-between rounded-full border border-white/25 bg-slate-950/55 px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white backdrop-blur-xl">
                <span>Campus Preview</span>
                <span>2026 Admissions</span>
              </div>
              <img
                alt="Aurora Heights campus"
                className="h-[560px] w-full rounded-[1.8rem] object-cover"
                src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1200&q=80"
              />
              <div className="absolute inset-0 rounded-[2.25rem] bg-[linear-gradient(180deg,rgba(15,23,42,0.08),rgba(15,23,42,0.42))]" />
              <div className="absolute bottom-8 left-8 right-8 z-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/15 bg-white/12 p-5 text-white backdrop-blur-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
                    Signature Edge
                  </p>
                  <p className="mt-3 font-display text-3xl">
                    Academic excellence with human warmth
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/15 bg-white/12 p-5 text-white backdrop-blur-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
                    Learning Culture
                  </p>
                  <p className="mt-3 text-sm leading-7 text-white/80">
                    Purposeful mentorship, interdisciplinary projects, and a
                    supportive culture woven into every stage of the journey.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="section-shell grid gap-6 md:grid-cols-3">
          {metrics.map((metric, index) => (
            <Reveal delay={index * 0.08} key={metric.label}>
              <CounterCard {...metric} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Featured Programs"
            title="Signature learning experiences built for every learner."
            description="Purposeful pathways designed to nurture scholarship, confidence, and future-facing skills at every stage."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
            {featuredPrograms.map((program, index) => {
              const Icon = programIcons[index] ?? BookOpenCheck;

              return (
                <Reveal delay={index * 0.08} key={program.title}>
                  <div className="glass-panel group h-full rounded-[1.75rem] p-6 hover:-translate-y-2 hover:border-[var(--accent-sky)]">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--brand-deep),var(--brand-blue),var(--accent-sky))] text-white shadow-glow">
                      <Icon className="h-6 w-6" />
                    </div>
                    <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent-sky)]">
                      {program.stat}
                    </p>
                    <h3 className="mt-3 font-display text-3xl text-[var(--ink)]">
                      {program.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                      {program.description}
                    </p>
                    <Link
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent-sky)]"
                      to="/academics"
                    >
                      Discover More
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="section-shell grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Why Aurora Heights"
              title="A premium environment where trust, ambition, and belonging coexist."
              description="Families choose Aurora Heights for the clarity of our academic vision and the confidence of our school culture."
            />
          </Reveal>
          <div className="grid gap-6">
            {differentiators.map((item, index) => (
              <Reveal delay={index * 0.08} key={item.title}>
                <div className="glass-panel rounded-[1.75rem] p-6">
                  <h3 className="font-display text-3xl text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Campus Gallery"
            title="A visually rich campus designed for confidence and curiosity."
            description="Thoughtfully designed spaces that elevate learning, creativity, and school life."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {campusGallery.map((item, index) => (
              <Reveal delay={index * 0.08} key={item.title}>
                <div className="group relative overflow-hidden rounded-[2rem]">
                  <img
                    alt={item.title}
                    className="h-[340px] w-full object-cover transition duration-500 group-hover:scale-105"
                    src={item.image}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.12),rgba(15,23,42,0.62))]" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/75">
                      {item.subtitle}
                    </p>
                    <h3 className="mt-3 font-display text-3xl">{item.title}</h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Testimonials"
            title="What our community says about the Aurora Heights journey."
            description="Parents and students speak about the school culture, personalised support, and confidence they feel on campus."
          />
          <div className="mt-12">
            <Reveal>
              <TestimonialCarousel items={testimonials} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="px-4 pb-10 pt-2 sm:px-6 lg:px-8">
        <div className="section-shell">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,rgba(9,35,72,0.98),rgba(23,78,166,0.92),rgba(75,182,230,0.78))] px-6 py-10 text-white shadow-glow sm:px-10">
              <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/70">
                    Admissions Banner
                  </p>
                  <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                    Begin a school experience built to elevate both potential
                    and character.
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-white/75">
                    Schedule a campus conversation, speak with our admissions
                    advisors, and explore the next step toward joining Aurora
                    Heights.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 lg:justify-end">
                  <Button className="bg-white text-slate-950 hover:bg-slate-100" href="/contact">
                    Talk to Admissions
                  </Button>
                  <Button
                    className="border-white/25 text-white hover:bg-white/12"
                    href="/gallery"
                    variant="secondary"
                  >
                    View Campus Life
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
