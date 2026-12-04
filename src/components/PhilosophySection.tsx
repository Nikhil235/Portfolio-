'use client';

import { Grid2x2, Layers, PenTool } from 'lucide-react';
import portraitConstructionImg from '../assets/sketches/portrait-construction.jpg';
import { HERO_DATA } from '../data/portfolioData';
import SafeImage from './SafeImage';
import { EyebrowReveal, MaskedRevealLine, ScrollTextReveal, SectionDivider } from './EditorialMotion';

export default function PhilosophySection() {
  return (
    <section id="about" className="relative scroll-mt-24 py-16 md:py-24">
      <SectionDivider />
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        <EyebrowReveal className="mb-4 inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#a3a3ad]">
          <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#ff4d1a]" />
          <span>02 · About</span>
        </EyebrowReveal>

        <h2 className="font-display max-w-4xl text-[clamp(1.85rem,3.7vw,3rem)] font-semibold uppercase leading-[1.16] tracking-[0.02em]">
          <MaskedRevealLine delay={0.05} className="text-[#a3a3ad]">
            I design in Figma and ship in React,
          </MaskedRevealLine>
          <MaskedRevealLine delay={0.11} className="mt-1 text-[#f2efe9]">
            keeping layout, motion, and detail intact
            <span
              aria-hidden="true"
              className="ml-2 inline-block h-[0.17em] w-[0.17em] bg-[#ff4d1a] align-baseline"
            />
          </MaskedRevealLine>
        </h2>

        {/* First-Person Intro + Graphite Portrait Study */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 border-t border-white/[0.12] pt-10 lg:grid-cols-12 lg:gap-10">
          <ScrollTextReveal delay={0.05} className="lg:col-span-8">
            <p className="max-w-2xl text-lg leading-[1.72] text-[#f2efe9]">
              I&apos;m Nikhil Arjun, a Design Engineer and Front-End Developer based in Mumbai (B.Sc. IT,
              University of Mumbai — CGPA 8.37). Before building design tokens or shipping React and Next.js
              interfaces, I spent years drawing portraits in graphite and India ink—training my eye for
              hierarchy, restraint, and negative space.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-[1.72] text-[#c4c4cc]">
              Previously a Full Stack &amp; WordPress Developer at DAXY, I now design in Figma and ship
              responsive, keyboard-accessible interfaces to production—using AI-assisted development for
              speed while owning design decisions, code review, and testing.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 max-w-2xl">
              <a
                href="#gallery"
                className="inline-flex min-h-[44px] items-center font-mono-tech text-xs font-medium uppercase tracking-[0.1em] text-[#f2efe9] underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#ff4d1a] hover:decoration-[#ff4d1a]"
              >
                Explore the sketchbook →
              </a>
              <span className="font-signature text-3xl text-[#c4c4cc]">{HERO_DATA.shortSignature}</span>
            </div>
          </ScrollTextReveal>

          <ScrollTextReveal delay={0.1} className="lg:col-span-4">
            <div className="relative mx-auto max-w-[280px] border border-white/[0.14] bg-[#121215] p-3 lg:ml-auto lg:max-w-none">
              <span aria-hidden="true" className="pointer-events-none absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l border-t border-white/40" />
              <span aria-hidden="true" className="pointer-events-none absolute right-1.5 top-1.5 h-2.5 w-2.5 border-r border-t border-white/40" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b border-l border-white/40" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b border-r border-white/40" />

              <div className="aspect-[4/4.3] w-full overflow-hidden border border-white/10 bg-[#0b0b0c]">
                <SafeImage
                  src={portraitConstructionImg}
                  alt="Graphite head-construction portrait study drawn by Nikhil Arjun"
                  width={461}
                  height={1024}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2 font-mono-tech text-xs uppercase tracking-[0.1em] text-[#a3a3ad]">
                <span>Graphite Study</span>
                <span>MUM · Studio</span>
              </div>
            </div>
          </ScrollTextReveal>
        </div>

        {/* 3-Column Hairline Feature Strip */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-white/[0.10] border-t border-white/[0.12] md:grid-cols-3 md:divide-x md:divide-y-0">
          <ScrollTextReveal delay={0} className="py-7 md:py-8 md:pr-8">
            <Layers aria-hidden="true" className="h-5 w-5 text-[#ff4d1a]" />
            <h3 className="font-display mt-4 text-lg font-semibold uppercase leading-[1.25] tracking-[0.02em] text-[#f2efe9]">
              Design &amp; code together
            </h3>
            <p className="mt-3 text-base leading-[1.72] text-[#c4c4cc]">
              Owning both the design file and the React components removes translation loss. Responsive spacing,
              focus states, and micro-interactions get resolved directly in the browser.
            </p>
          </ScrollTextReveal>

          <ScrollTextReveal delay={0.06} className="py-7 md:px-8 md:py-8">
            <Grid2x2 aria-hidden="true" className="h-5 w-5 text-[#ff4d1a]" />
            <h3 className="font-display mt-4 text-lg font-semibold uppercase leading-[1.25] tracking-[0.02em] text-[#f2efe9]">
              Systems over one-offs
            </h3>
            <p className="mt-3 text-base leading-[1.72] text-[#c4c4cc]">
              I structure palettes, typography scales, and interactive states into clean tokens so products scale
              without visual inconsistency or ad-hoc CSS overrides.
            </p>
          </ScrollTextReveal>

          <ScrollTextReveal delay={0.12} className="py-7 md:pl-8 md:py-8">
            <PenTool aria-hidden="true" className="h-5 w-5 text-[#ff4d1a]" />
            <h3 className="font-display mt-4 text-lg font-semibold uppercase leading-[1.25] tracking-[0.02em] text-[#f2efe9]">
              Trained on paper first
            </h3>
            <p className="mt-3 text-base leading-[1.72] text-[#c4c4cc]">
              Years of ink portraiture and watercolour studies taught me how focal contrast, line weight, and
              negative space hold attention before colour or motion is added.
            </p>
          </ScrollTextReveal>
        </div>
      </div>
    </section>
  );
}
