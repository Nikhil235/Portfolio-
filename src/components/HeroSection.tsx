'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownToLine, ArrowRight } from 'lucide-react';
import { FEATURED_BLOGS, HERO_DATA } from '../data/portfolioData';
import SafeImage from './SafeImage';
import { playTactileClick } from '../hooks/useSound';
import { EASE_IN_OUT, EASE_OUT } from './EditorialMotion';

const HERO_FEATURE = FEATURED_BLOGS[0];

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
      className="apex-hero-pattern relative scroll-mt-24 overflow-hidden pb-16 pt-24 md:pb-24 md:pt-32"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column (55% — Asymmetric Pitch & Hairline Proof Strip) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, transform: 'translateY(12px)' }}
            animate={ready ? { opacity: 1, transform: 'translateY(0px)' } : { opacity: 0, transform: 'translateY(12px)' }}
            transition={reduce ? { duration: 0 } : { duration: 0.45, ease: EASE_OUT }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#b4b4bc]">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-emerald-400" />
              <span>Bangalore, India · Open to frontend &amp; design engineering roles</span>
            </div>

            <h1 className="font-display max-w-2xl text-[clamp(2.5rem,5.3vw,4.75rem)] font-semibold uppercase leading-[0.94] tracking-[-0.025em] text-[#f2efe9]">
              <span className="block">Design engineer.</span>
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
                    : { duration: 0.42, delay: ready ? 0.16 : 0, ease: EASE_IN_OUT }
                }
                className="mt-1 inline-block pr-[0.04em]"
              >
                Fast React products
                <span
                  aria-hidden="true"
                  className="ml-1.5 inline-block h-[0.16em] w-[0.16em] bg-[#ff4d1a] align-baseline"
                />
              </motion.span>
            </h1>

            <p className="mt-6 max-w-xl text-[17px] leading-[1.6] text-[#b4b4bc]">
              I design interfaces and write the frontend code myself. Five live web apps shipped across
              fintech, design QA, hospitality, climate modeling, and B2B SaaS.
            </p>

            {/* Action Cluster */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  playTactileClick('thock');
                  onNav('#field-notes');
                }}
                className="apex-chamfer inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#f2efe9] px-6 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#0b0b0c] transition-colors hover:bg-[#ff4d1a] hover:text-[#0b0b0c] sm:w-auto"
              >
                <span>View selected work</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  playTactileClick('click');
                  onNav('#contact');
                }}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-white/20 px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#f2efe9] transition-colors hover:border-[#ff4d1a] hover:text-[#ff4d1a] sm:w-auto"
              >
                <span>Get in touch</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <a
                href={HERO_DATA.socials.resume}
                target="_blank"
                rel="noreferrer"
                onClick={() => playTactileClick('click')}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 px-3 py-2.5 font-mono-tech text-xs font-medium uppercase tracking-[0.12em] text-[#b4b4bc] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#f2efe9] hover:decoration-[#ff4d1a] sm:w-auto"
              >
                <span>Résumé</span>
                <ArrowDownToLine className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>

            {/* 3-Column Hairline Proof Strip */}
            <div className="mt-10 grid grid-cols-3 divide-x divide-white/[0.12] border-t border-white/[0.12] pt-5">
              <div className="pr-3 sm:pr-5">
                <div className="font-display text-lg font-semibold uppercase tracking-[-0.02em] text-[#f2efe9] sm:text-xl">
                  05 Apps
                </div>
                <div className="mt-0.5 font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#94949e]">
                  Live on Vercel
                </div>
              </div>
              <div className="px-3 sm:px-5">
                <div className="font-display text-lg font-semibold uppercase tracking-[-0.02em] text-[#f2efe9] sm:text-xl">
                  52 States
                </div>
                <div className="mt-0.5 font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#94949e]">
                  3-tier tokens
                </div>
              </div>
              <div className="pl-3 sm:pl-5">
                <div className="font-display text-lg font-semibold uppercase tracking-[-0.02em] text-[#f2efe9] sm:text-xl">
                  Figma → Code
                </div>
                <div className="mt-0.5 font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#94949e]">
                  Single workflow
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (45% — Viewfinder Framed Showcase Stage + Angled Wedge) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, transform: 'translateY(14px)' }}
            animate={ready ? { opacity: 1, transform: 'translateY(0px)' } : { opacity: 0, transform: 'translateY(14px)' }}
            transition={reduce ? { duration: 0 } : { duration: 0.48, delay: 0.08, ease: EASE_OUT }}
            className="relative min-w-0 lg:col-span-5"
          >
            {/* Geometric Signal Orange Wedge Peeking From Right Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 top-8 bottom-12 hidden w-10 bg-[#ff4d1a] sm:block"
              style={{ clipPath: 'polygon(0 0, 100% 0, 70% 100%, 0 100%)' }}
            />

            {/* Main Viewfinder Frame */}
            <div className="relative border border-white/[0.14] bg-[#121215] p-3.5 pb-12 sm:p-5 sm:pb-14">
              {/* Four Corner L-Bracket Viewfinder Reticles */}
              <span aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l border-t border-white/35" />
              <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r border-t border-white/35" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-white/35" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b border-r border-white/35" />

              <div className="mb-3 flex items-center justify-between font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#94949e]">
                <span className="inline-flex items-center gap-1.5 text-[#f2efe9]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#ff4d1a]" />
                  <span>Featured build</span>
                </span>
                <span>NO. 01 / 2025</span>
              </div>

              <div className="aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#0b0b0c]">
                <SafeImage
                  src={HERO_FEATURE.image}
                  alt={HERO_FEATURE.title}
                  width={1280}
                  height={720}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Overlapping Floating Jump Card */}
              <button
                type="button"
                onClick={() => {
                  playTactileClick('thock');
                  onNav('#field-notes');
                }}
                className="group relative mt-4 flex w-full items-center justify-between gap-3 border border-white/20 bg-[#0b0b0c] p-3 text-left transition-colors hover:border-[#ff4d1a] sm:absolute sm:-bottom-5 sm:right-4 sm:mt-0 sm:w-[88%] sm:max-w-[340px]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-10 w-14 shrink-0 overflow-hidden border border-white/15 bg-[#121215]">
                    <SafeImage
                      src={HERO_FEATURE.image}
                      alt=""
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-semibold uppercase tracking-[-0.015em] text-[#f2efe9]">
                      Arbor CRM
                    </div>
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#94949e]">
                      {HERO_FEATURE.tag} · Interactive UI
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#f2efe9] transition-transform group-hover:translate-x-0.5 group-hover:text-[#ff4d1a]" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
