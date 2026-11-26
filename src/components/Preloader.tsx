'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

// Hand-drawn single-stroke cursive "hello"
const HELLO_PATH =
  'M20 92 C40 70 58 38 52 22 C46 8 30 30 28 60 C26 80 24 96 24 100 C30 78 44 62 54 66 C64 70 56 98 66 98 C76 98 84 86 92 78 C104 66 116 66 112 76 C108 88 92 96 92 86 C92 74 110 64 122 82 C130 96 146 90 156 70 C168 46 170 18 160 22 C148 28 146 74 152 92 C158 104 172 90 184 70 C196 46 198 18 188 22 C176 28 174 74 180 92 C186 104 200 96 212 80 C220 70 236 68 238 82 C240 96 222 102 216 90 C210 78 226 66 240 74 C248 78 254 76 262 70';

export const PRELOADER_SEEN_KEY = 'na:preloader-seen';
const INTRO_MS = 1450;

function markPreloaderSeen() {
  try {
    sessionStorage.setItem(PRELOADER_SEEN_KEY, '1');
  } catch {
    // ignore storage access issues
  }
}

/** Skip preloader for reduced-motion users and repeat visits within the same browser session. */
export function shouldSkipPreloader(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
    return sessionStorage.getItem(PRELOADER_SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotion();

  const handleSkip = () => {
    markPreloaderSeen();
    onDone();
  };

  useEffect(() => {
    let finished = false;
    const startTime = performance.now();

    const finish = () => {
      if (finished) return;
      finished = true;
      markPreloaderSeen();
      onDone();
    };

    const tick = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / INTRO_MS) * 100));
      setProgress(pct);
    }, 30);

    const intro = setTimeout(finish, INTRO_MS);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        finish();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(tick);
      clearTimeout(intro);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onDone]);

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0b0b0c]"
      exit={
        reduceMotion
          ? { opacity: 0, transition: { duration: 0.2 } }
          : { y: '-100%', transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }
      }
    >
      <motion.svg
        viewBox="0 0 280 120"
        className="w-[min(60vw,340px)]"
        aria-hidden
        exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.94, transition: { duration: 0.3 } }}
      >
        <motion.path
          d={HELLO_PATH}
          fill="none"
          stroke="#f2efe9"
          strokeWidth={4.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduceMotion ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
        />
      </motion.svg>

      <div className="font-mono-tech absolute bottom-10 flex flex-col items-center gap-3.5 px-4">
        <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-[#a1a1aa]">
          <span>LOADING</span>
          <span className="tabular-nums text-[#f2efe9]">{progress}%</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Intro loading progress"
          className="h-0.5 w-40 overflow-hidden bg-white/10"
        >
          <div
            className="h-full bg-[#ff4d1a] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
        <button
          type="button"
          onClick={handleSkip}
          className="mt-1 inline-flex min-h-[44px] items-center justify-center border border-white/20 bg-[#121215] px-5 py-2 font-mono-tech text-xs font-medium uppercase tracking-[0.14em] text-[#f2efe9] transition-colors hover:border-[#ff4d1a] hover:text-[#ff4d1a]"
        >
          Skip Intro
        </button>
      </div>
    </motion.div>
  );
}
