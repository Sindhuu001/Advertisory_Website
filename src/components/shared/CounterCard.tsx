import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

type CounterCardProps = {
  value: number;
  suffix: string;
  label: string;
  description: string;
};

export function CounterCard({
  value,
  suffix,
  label,
  description,
}: CounterCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let frame = 0;
    const start = performance.now();
    const duration = 1400;

    const tick = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      setCount(Math.round(progress * value));

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(frame);
  }, [isInView, value]);

  return (
    <div
      ref={ref}
      className="glass-panel rounded-[1.75rem] p-6 shadow-[0_22px_50px_rgba(15,23,42,0.12)]"
    >
      <div className="font-display text-5xl text-[var(--ink)]">
        {count}
        {suffix}
      </div>
      <p className="mt-3 text-lg font-semibold text-[var(--ink)]">{label}</p>
      <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
        {description}
      </p>
    </div>
  );
}
