import {
  BookOpenCheck,
  BriefcaseBusiness,
  Lightbulb,
  Microscope,
  MonitorSmartphone,
  NotebookText,
} from "lucide-react";

import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { academicTracks, learningSpaces } from "@/data/siteData";
import { usePageMeta } from "@/hooks/usePageMeta";

const trackIcons = [BookOpenCheck, Lightbulb, BriefcaseBusiness];
const pillars = [
  {
    title: "Inquiry-Led Curriculum",
    description:
      "Students investigate authentic questions, build arguments, and present meaningful work.",
    icon: NotebookText,
  },
  {
    title: "Smart Classroom Delivery",
    description:
      "Interactive technology, blended learning, and feedback loops make every lesson more engaging.",
    icon: MonitorSmartphone,
  },
  {
    title: "Applied Science and Research",
    description:
      "Hands-on experimentation, analytical thinking, and collaborative innovation in purpose-built labs.",
    icon: Microscope,
  },
];

export function AcademicsPage() {
  usePageMeta(
    "Academics",
    "Explore our premium curriculum, smart classrooms, labs, library, and academic pathways."
  );

  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Academic pathways designed for curiosity, confidence, and achievement."
        description="Discover our global curriculum pathways, future-focused classrooms, and learning experiences that balance rigor with relevance."
        image="https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=1400&q=80"
        primaryCta={{ label: "Apply for Admission", href: "/admissions" }}
        secondaryCta={{ label: "View Campus Life", href: "/gallery" }}
      />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Programs Offered"
            title="Clear, future-ready pathways across every stage of learning."
            description="Three carefully shaped academic stages help students grow from discovery to direction."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {academicTracks.map((track, index) => {
              const Icon = trackIcons[index] ?? BookOpenCheck;

              return (
                <Reveal delay={index * 0.08} key={track.title}>
                  <div className="glass-panel h-full rounded-[1.9rem] p-7 hover:-translate-y-2 hover:border-[var(--accent-sky)]">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--brand-deep),var(--brand-blue),var(--accent-sky))] text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 font-display text-3xl text-[var(--ink)]">
                      {track.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                      {track.description}
                    </p>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent-sky)]">
                      {track.feature}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Curriculum Details"
            title="Modern pedagogy backed by strong academic structure."
            description="A curriculum framework that blends excellence, innovation, and student agency."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;

              return (
                <Reveal delay={index * 0.08} key={pillar.title}>
                  <div className="glass-panel rounded-[1.8rem] p-6">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-soft)] text-[var(--accent-sky)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-3xl text-[var(--ink)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Learning Spaces"
            title="Smart classrooms, advanced labs, and a media-rich library ecosystem."
            description="Purpose-built environments that help students focus deeply, collaborate freely, and explore confidently."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {learningSpaces.map((space, index) => (
              <Reveal delay={index * 0.08} key={space.title}>
                <div className="overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-[var(--surface-soft)]">
                  <img
                    alt={space.title}
                    className="h-56 w-full object-cover"
                    src={space.image}
                  />
                  <div className="p-6">
                    <h3 className="font-display text-3xl text-[var(--ink)]">
                      {space.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                      {space.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-10 pt-2 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Course Highlights"
            title="A well-rounded curriculum that moves beyond the traditional."
            description="Interactive cards give families a quick understanding of the academic experiences available across the school."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              "Robotics and AI",
              "Global Languages",
              "Performing Arts",
              "Entrepreneurship Studio",
            ].map((course, index) => (
              <Reveal delay={index * 0.08} key={course}>
                <div className="rounded-[1.75rem] border border-[var(--border-strong)] bg-[var(--surface-soft)] p-6 hover:-translate-y-2 hover:border-[var(--accent-gold)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                    Elective Track
                  </p>
                  <h3 className="mt-4 font-display text-3xl text-[var(--ink)]">
                    {course}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    Enriched learning experiences designed to unlock confidence
                    and applied skill.
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
