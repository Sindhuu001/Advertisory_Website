import { Award, Flag, HeartHandshake, MessageSquareQuote } from "lucide-react";

import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { facultyHighlights, historyTimeline } from "@/data/siteData";
import { usePageMeta } from "@/hooks/usePageMeta";

const valueCards = [
  {
    title: "Our Vision",
    description:
      "To shape compassionate, confident, globally minded learners who lead with purpose.",
    icon: Flag,
  },
  {
    title: "Our Mission",
    description:
      "To deliver transformative education through academic depth, creativity, wellbeing, and service.",
    icon: HeartHandshake,
  },
];

export function AboutPage() {
  usePageMeta(
    "About Us",
    "Explore Aurora Heights school history, mission, principal message, faculty highlights, and achievements."
  );

  return (
    <>
      <PageHero
        eyebrow="About Aurora Heights"
        title="A school legacy built on vision, warmth, and global standards."
        description="Explore the philosophy, people, and milestones behind Aurora Heights International School."
        image="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1400&q=80"
        primaryCta={{ label: "Meet Our Faculty", href: "/contact" }}
        secondaryCta={{ label: "Explore Academics", href: "/academics" }}
      />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="section-shell grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <SectionHeading
              eyebrow="School History"
              title="From a bold educational vision to a thriving international campus."
              description="Established in 2010, Aurora Heights was created to combine world-class schooling with a deep commitment to character and belonging."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass-panel rounded-[2rem] p-7">
              <p className="text-base leading-8 text-[var(--muted)]">
                Over the years, our campus has grown into a destination for
                families seeking academic ambition without sacrificing empathy,
                creativity, or personal attention. Every expansion at Aurora
                Heights has been guided by one belief: a great school should
                prepare students for life, not just examinations.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="section-shell grid gap-6 md:grid-cols-2">
          {valueCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal delay={index * 0.08} key={item.title}>
                <div className="glass-panel rounded-[2rem] p-7">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--brand-deep),var(--brand-blue),var(--accent-sky))] text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-6 font-display text-4xl text-[var(--ink)]">
                    {item.title}
                  </h2>
                  <p className="mt-4 text-base leading-8 text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="section-shell grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem]">
              <img
                alt="Principal of Aurora Heights"
                className="h-[520px] w-full object-cover"
                src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1200&q=80"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass-panel rounded-[2rem] p-8">
              <div className="inline-flex items-center gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface-soft)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--muted)]">
                <MessageSquareQuote className="h-4 w-4 text-[var(--accent-gold)]" />
                Principal Message
              </div>
              <h2 className="mt-6 font-display text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
                “We believe excellence should feel inspiring, humane, and deeply
                personal.”
              </h2>
              <p className="mt-6 text-base leading-8 text-[var(--muted)]">
                Aurora Heights was built to help students become thoughtful
                leaders who are unafraid of complexity and committed to impact.
                Our role is to guide each learner with structure, warmth, and a
                sense of possibility.
              </p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent-sky)]">
                Dr. Helena Brooks, Principal
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Faculty Highlights"
            title="An experienced team that teaches with both rigor and heart."
            description="Leaders, mentors, and specialists who shape our culture of excellence every day."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {facultyHighlights.map((faculty, index) => (
              <Reveal delay={index * 0.08} key={faculty.name}>
                <div className="glass-panel h-full rounded-[1.75rem] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent-sky)]">
                    {faculty.role}
                  </p>
                  <h3 className="mt-3 font-display text-3xl text-[var(--ink)]">
                    {faculty.name}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                    {faculty.summary}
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
            eyebrow="Achievements Timeline"
            title="A journey marked by bold growth and meaningful milestones."
            description="Key moments that have shaped the Aurora Heights story."
          />
          <div className="mt-12 space-y-6">
            {historyTimeline.map((item, index) => (
              <Reveal delay={index * 0.08} key={item.year}>
                <div className="glass-panel grid gap-6 rounded-[2rem] p-6 lg:grid-cols-[180px_1fr]">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--brand-deep),var(--accent-sky))] text-white">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                        Milestone
                      </p>
                      <p className="mt-2 font-display text-4xl text-[var(--ink)]">
                        {item.year}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-3xl text-[var(--ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
