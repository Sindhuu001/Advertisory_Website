import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell } from "lucide-react";

export function AnnouncementBar({ items }: { items: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setIndex((current) => (current + 1) % items.length);
    }, 4200);

    return () => window.clearInterval(intervalId);
  }, [items.length]);

  return (
    <div className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/72 backdrop-blur-xl">
      <div className="section-shell flex items-center justify-center gap-3 py-3 text-center text-xs font-medium uppercase tracking-[0.22em] text-white/80">
        <Bell className="h-4 w-4 text-[var(--accent-gold)]" />
        <div aria-live="polite" className="relative h-4 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={items[index]}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
            >
              {items[index]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
