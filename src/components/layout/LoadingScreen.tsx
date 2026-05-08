import { AnimatePresence, motion } from "framer-motion";

export function LoadingScreen({ isVisible }: { isVisible: boolean }) {
  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="text-center text-white">
            <motion.div
              className="mx-auto h-24 w-24 rounded-full border border-[var(--accent-gold)]/40 bg-[radial-gradient(circle,rgba(216,175,95,0.28),rgba(9,35,72,0.32))]"
              animate={{ scale: [1, 1.05, 1], opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
            />
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.35em] text-white/80">
              Aurora Heights
            </p>
            <p className="mt-2 font-display text-4xl text-white">
              Crafting a premium campus experience
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
