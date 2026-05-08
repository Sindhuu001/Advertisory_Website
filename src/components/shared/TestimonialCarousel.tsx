import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  image: string;
};

export function TestimonialCarousel({
  items,
}: {
  items: Testimonial[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, 5200);

    return () => window.clearInterval(intervalId);
  }, [items.length]);

  const activeItem = items[activeIndex];

  return (
    <div className="glass-panel overflow-hidden rounded-[2rem] p-6 shadow-glow sm:p-10">
      <div className="mb-8 flex items-center justify-between">
        <div className="inline-flex items-center gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface-soft)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--muted)]">
          <Quote className="h-4 w-4 text-[var(--accent-gold)]" />
          Community Voices
        </div>
        <div className="flex gap-2">
          <button
            aria-label="Previous testimonial"
            className="rounded-full border border-[var(--border-strong)] p-3 text-[var(--ink)] hover:border-[var(--accent-sky)] hover:text-[var(--accent-sky)]"
            onClick={() =>
              setActiveIndex(
                (current) => (current - 1 + items.length) % items.length
              )
            }
            type="button"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            aria-label="Next testimonial"
            className="rounded-full border border-[var(--border-strong)] p-3 text-[var(--ink)] hover:border-[var(--accent-sky)] hover:text-[var(--accent-sky)]"
            onClick={() => setActiveIndex((current) => (current + 1) % items.length)}
            type="button"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeItem.name}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.45 }}
          className="grid items-center gap-8 lg:grid-cols-[0.75fr_1.25fr]"
        >
          <div className="relative">
            <img
              alt={activeItem.name}
              className="h-[320px] w-full rounded-[1.75rem] object-cover"
              src={activeItem.image}
            />
            <div className="absolute inset-0 rounded-[1.75rem] bg-[linear-gradient(180deg,rgba(15,23,42,0.08),rgba(15,23,42,0.42))]" />
          </div>
          <div>
            <blockquote className="font-display text-3xl leading-tight text-[var(--ink)] sm:text-4xl">
              “{activeItem.quote}”
            </blockquote>
            <div className="mt-8">
              <p className="text-lg font-semibold text-[var(--ink)]">
                {activeItem.name}
              </p>
              <p className="mt-1 text-sm uppercase tracking-[0.25em] text-[var(--muted)]">
                {activeItem.role}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex gap-2">
        {items.map((item, index) => (
          <button
            aria-label={`View testimonial from ${item.name}`}
            className={`h-2.5 rounded-full transition ${
              index === activeIndex
                ? "w-12 bg-[var(--accent-gold)]"
                : "w-2.5 bg-[var(--border-strong)]"
            }`}
            key={item.name}
            onClick={() => setActiveIndex(index)}
            type="button"
          />
        ))}
      </div>
    </div>
  );
}
