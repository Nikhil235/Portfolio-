'use client';

import { Grid2x2, Layers, PenTool } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';
import { EyebrowReveal, MaskedRevealLine, ScrollTextReveal, SectionDivider } from './EditorialMotion';

export default function PhilosophySection() {
  return (
    <section id="about" className="relative scroll-mt-28 py-16 md:py-24">
      <SectionDivider />
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        <EyebrowReveal className="mb-4 inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#94949e]">
          <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#ff4d1a]" />
          <span>02 · About</span>
        </EyebrowReveal>

        <h2 className="font-display max-w-4xl text-[clamp(1.9rem,3.9vw,3.15rem)] font-semibold uppercase leading-[1.04] tracking-[-0.025em]">
          <MaskedRevealLine delay={0.05} className="text-[#94949e]">
            I design in Figma and ship in React,
          </MaskedRevealLine>
          <MaskedRevealLine delay={0.11} className="text-[#f2efe9]">
            keeping layout, motion, and detail intact
            <span
              aria-hidden="true"
              className="ml-2 inline-block h-[0.17em] w-[0.17em] bg-[#ff4d1a] align-baseline"
            />
          </MaskedRevealLine>
        </h2>

        {/* 3-Column Hairline Feature Strip (Team Apex Vertical Divider Pattern) */}
        <div className="mt-14 grid grid-cols-1 divide-y divide-white/[0.10] border-t border-white/[0.12] md:grid-cols-3 md:divide-x md:divide-y-0">
          <ScrollTextReveal delay={0} className="py-7 md:py-8 md:pr-7">
            <Layers aria-hidden="true" className="h-5 w-5 text-[#ff4d1a]" />
            <h3 className="font-display mt-4 text-lg font-semibold uppercase tracking-[-0.015em] text-[#f2efe9]">
              Design &amp; code together
            </h3>
            <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#b4b4bc]">
              Owning both the design file and the React components removes translation loss. Responsive spacing,
              focus states, and micro-interactions get resolved directly in the browser.
            </p>
          </ScrollTextReveal>

          <ScrollTextReveal delay={0.06} className="py-7 md:px-7 md:py-8">
            <Grid2x2 aria-hidden="true" className="h-5 w-5 text-[#ff4d1a]" />
            <h3 className="font-display mt-4 text-lg font-semibold uppercase tracking-[-0.015em] text-[#f2efe9]">
              Systems over one-offs
            </h3>
            <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#b4b4bc]">
              I structure palettes, typography scales, and interactive states into clean tokens so products scale
              without visual inconsistency or ad-hoc CSS overrides.
            </p>
          </ScrollTextReveal>

          <ScrollTextReveal delay={0.12} className="py-7 md:pl-7 md:py-8">
            <PenTool aria-hidden="true" className="h-5 w-5 text-[#ff4d1a]" />
            <h3 className="font-display mt-4 text-lg font-semibold uppercase tracking-[-0.015em] text-[#f2efe9]">
              Trained on paper first
            </h3>
            <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#b4b4bc]">
              Years of ink portraiture and watercolour studies taught me how focal contrast, line weight, and
              negative space hold a reader&apos;s attention before colour or motion is added.
            </p>
            <div className="mt-4 flex items-center justify-between gap-4">
              <a
                href="#gallery"
                className="inline-flex min-h-[44px] items-center font-mono-tech text-xs font-medium uppercase tracking-[0.1em] text-[#f2efe9] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#ff4d1a] hover:decoration-[#ff4d1a]"
              >
                See sketchbook studies →
              </a>
              <span className="font-signature text-3xl text-[#b4b4bc]">{HERO_DATA.shortSignature}</span>
            </div>
          </ScrollTextReveal>
        </div>
      </div>
    </section>
  );
}
