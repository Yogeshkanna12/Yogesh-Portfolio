import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

interface PreloaderProps {
  reducedMotion: boolean;
}

export function Preloader({ reducedMotion }: PreloaderProps) {
  const [timerDone, setTimerDone] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setTimeout(() => {
      setTimerDone(true);
    }, 850);

    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  const visible = !reducedMotion && !timerDone;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07080B]"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex items-center gap-3 font-mono-tech text-xs tracking-[0.28em] text-[#9CA3B4] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
              <span>{PROFILE.monogram}</span>
              <span className="text-[#646D80]">/</span>
              <span>PORTFOLIO</span>
            </div>
            <div className="h-px w-44 overflow-hidden bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-white"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
