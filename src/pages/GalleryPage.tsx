import { CalendarRange, PlayCircle } from "lucide-react";

import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { eventHighlights, masonryGallery, videos } from "@/data/siteData";
import { usePageMeta } from "@/hooks/usePageMeta";

export function GalleryPage() {
  usePageMeta(
    "Gallery",
    "Experience campus life, event highlights, and school stories through the Aurora Heights gallery."
  );

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A gallery that captures the atmosphere, ambition, and joy of our campus."
        description="Browse campus moments, signature events, and the visual story of life at Aurora Heights."
        image="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1400&q=80"
        primaryCta={{ label: "Plan a Visit", href: "/contact" }}
        secondaryCta={{ label: "View Admissions", href: "/admissions" }}
      />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Campus Moments"
            title="Visual storytelling that reflects our daily culture."
            description="A masonry-style collection of school moments, learning environments, and milestone events."
          />
          <div className="mt-12 columns-1 gap-6 md:columns-2 xl:columns-3">
            {masonryGallery.map((item, index) => (
              <Reveal className="mb-6 break-inside-avoid" delay={index * 0.05} key={item.title}>
                <div className="overflow-hidden rounded-[1.75rem] border border-[var(--border-strong)] bg-[var(--surface-soft)]">
                  <img
                    alt={item.title}
                    className="w-full object-cover transition duration-500 hover:scale-105"
                    src={item.image}
                  />
                  <div className="p-5">
                    <h3 className="font-display text-3xl text-[var(--ink)]">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Event Highlights"
            title="Signature experiences that bring the school community together."
            description="From cultural celebrations to academic showcases, our events create memorable learning experiences."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {eventHighlights.map((event, index) => (
              <Reveal delay={index * 0.08} key={event.title}>
                <div className="glass-panel rounded-[1.8rem] p-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-soft)] text-[var(--accent-sky)]">
                    <CalendarRange className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-3xl text-[var(--ink)]">
                    {event.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {event.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-10 pt-12 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Video Stories"
            title="Motion-rich moments that bring our community to life."
            description="Embedded placeholders for campus films, innovation showcases, and student stories."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {videos.map((video, index) => (
              <Reveal delay={index * 0.08} key={video.title}>
                <div className="overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-[var(--surface-soft)] p-4">
                  <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-[var(--border-strong)] bg-white/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)] dark:bg-white/5">
                    <PlayCircle className="h-4 w-4 text-[var(--accent-gold)]" />
                    {video.title}
                  </div>
                  <div className="aspect-video overflow-hidden rounded-[1.4rem]">
                    <iframe
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                      src={video.embed}
                      title={video.title}
                    />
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
