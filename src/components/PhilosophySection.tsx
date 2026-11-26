'use client';

import { HERO_DATA } from '../data/portfolioData';
import { EyebrowReveal, MaskedRevealLine, ScrollTextReveal, SectionDivider } from './EditorialMotion';

export default function PhilosophySection() {
  return (
    <section id="about" className="relative scroll-mt-24 py-16 md:py-24">
      <SectionDivider />
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        <EyebrowReveal className="font-mono-tech mb-4 block text-xs uppercase tracking-[0.14em] text-[#94949e]">
          02 · About
        </EyebrowReveal>

        <h2 className="font-sans-tight max-w-3xl text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.2] tracking-[-0.025em]">
          <MaskedRevealLine delay={0.05} className="text-[#a1a1aa]">
            I design in Figma and ship the same screens in React,
          </MaskedRevealLine>
          <MaskedRevealLine delay={0.11} className="text-[#f2efe9]">
            keeping layout, motion, and detail intact from first sketch to production.
          </MaskedRevealLine>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 md:grid-cols-3">
          <ScrollTextReveal delay={0}>
            <h3 className="font-sans-tight text-base font-semibold text-[#f2efe9]">
              Design &amp; code together
            </h3>
            <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#b4b4bc]">
              Owning both the design file and the React components removes translation loss. Responsive spacing,
              focus states, and micro-interactions get resolved directly in the browser.
            </p>
          </ScrollTextReveal>

          <ScrollTextReveal delay={0.06}>
            <h3 className="font-sans-tight text-base font-semibold text-[#f2efe9]">
              Systems over one-offs
            </h3>
            <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#b4b4bc]">
              I structure palettes, typography scales, and interactive states into clean tokens so products scale
              without visual inconsistency or ad-hoc CSS overrides.
            </p>
          </ScrollTextReveal>

          <ScrollTextReveal delay={0.12}>
            <h3 className="font-sans-tight text-base font-semibold text-[#f2efe9]">
              Trained on paper first
            </h3>
            <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#b4b4bc]">
              Years of ink portraiture and watercolour studies taught me how focal contrast, line weight, and
              negative space hold a reader&apos;s attention before colour or motion is added.
            </p>
            <div className="mt-3 flex items-center justify-between gap-4">
              <a
                href="#gallery"
                className="inline-flex min-h-[44px] items-center font-sans-tight text-sm font-medium text-[#f2efe9] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#d9a441] hover:decoration-[#d9a441]"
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
