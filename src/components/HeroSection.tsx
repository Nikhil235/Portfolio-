'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';
import { playTactileClick } from '../hooks/useSound';
import { EASE_IN_OUT, EASE_OUT } from './EditorialMotion';

export default function HeroSection({
  onNav,
  ready = true,
}: {
  onNav: (h: string) => void;
  ready?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="scroll-mt-24 pb-16 pt-28 md:pb-24 md:pt-36"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={reduce ? { duration: 0 } : { duration: 0.45, ease: EASE_OUT }}
        >
          {/* Quiet availability status row without bordered pill */}
          <div className="mb-6 flex items-center gap-2.5 text-sm text-[#b4b4bc]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
            <span>Bangalore, India · Open to frontend &amp; design engineering roles</span>
          </div>

          <h1 className="font-sans-tight max-w-4xl text-[clamp(2.35rem,5.5vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#f2efe9]">
            Design engineer turning Figma systems into{' '}
            <motion.span
              initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }}
              animate={
                reduce
                  ? { clipPath: 'inset(0 0% 0 0)' }
                  : ready
                    ? { clipPath: 'inset(0 0% 0 0)' }
                    : { clipPath: 'inset(0 100% 0 0)' }
              }
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 0.42, delay: ready ? 0.18 : 0, ease: EASE_IN_OUT }
              }
              className="font-serif-editorial inline-block pr-[0.06em] font-normal italic text-[#f2efe9]"
            >
              fast React products.
            </motion.span>
          </h1>

          <p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-[#b4b4bc]">
            I design interfaces and write the frontend code myself. Five live web apps shipped across
            fintech, design QA, hospitality, climate modeling, and B2B SaaS.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                playTactileClick('thock');
                onNav('#field-notes');
              }}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#f2efe9] px-5 py-2.5 font-sans-tight text-sm font-semibold text-[#0b0b0c] transition-colors hover:bg-white sm:w-auto"
            >
              <span>View selected work</span>
              <ArrowDown className="h-4 w-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => {
                playTactileClick('click');
                onNav('#contact');
              }}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 font-sans-tight text-sm font-medium text-[#f2efe9] transition-colors hover:border-white/35 sm:w-auto"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#b4b4bc]" />
            </button>

            <a
              href={HERO_DATA.socials.resume}
              target="_blank"
              rel="noreferrer"
              onClick={() => playTactileClick('click')}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 font-sans-tight text-sm font-medium text-[#b4b4bc] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#f2efe9] hover:decoration-[#d9a441] sm:w-auto"
            >
              <span>Résumé</span>
              <ArrowDownToLine className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
