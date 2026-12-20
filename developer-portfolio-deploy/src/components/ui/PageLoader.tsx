import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { EASE_PREMIUM } from '../motion/MotionPrimitives';

export function PageLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [show, setShow] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setShow(false);
      return;
    }

    // Brief, non-blocking sub-900ms reveal sequence
    const timer = window.setTimeout(() => {
      setShow(false);
    }, 780);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: EASE_PREMIUM } }}
          className="fixed inset-0 z-[90] pointer-events-none flex items-center justify-center bg-[#09090B]"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: EASE_PREMIUM }}
              className="flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 font-display text-sm font-bold text-white shadow-[0_0_30px_rgba(99,102,241,0.35)]">
                {PORTFOLIO_DATA.profile.initials}
              </span>
              <div className="text-left">
                <p className="font-display text-sm font-semibold tracking-tight text-white">
                  {PORTFOLIO_DATA.profile.name}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                  Initializing Studio
                </p>
              </div>
            </motion.div>

            <div className="h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, ease: EASE_PREMIUM }}
                className="h-full w-full origin-left bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-400"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
