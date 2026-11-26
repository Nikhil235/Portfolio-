'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { GALLERY_ITEMS, HERO_DATA, type GalleryItem } from '../data/portfolioData';
import SafeImage from './SafeImage';
import { playTactileClick } from '../hooks/useSound';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';
import {
  BlurDissolvePanel,
  EASE_OUT,
  EyebrowReveal,
  MaskedRevealLine,
  ScrollTextReveal,
  SectionDivider,
  SubtitleReveal,
} from './EditorialMotion';

function SketchPolaroidCard({
  item,
  index,
  reduceMotion,
  onOpen,
  wrapperClassName = '',
}: {
  item: GalleryItem;
  index: number;
  reduceMotion: boolean;
  onOpen: (id: string) => void;
  wrapperClassName?: string;
}) {
  const aspectClass =
    item.id === 'sketch-04'
      ? 'aspect-[461/820]'
      : item.orientation === 'portrait'
        ? 'aspect-[461/920]'
        : 'aspect-[1024/461]';

  const imgWidth = item.width ?? (item.orientation === 'portrait' ? 461 : 1024);
  const imgHeight = item.height ?? (item.orientation === 'portrait' ? 1024 : 461);

  return (
    <motion.div
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { delay: (index % 3) * 0.05, duration: 0.55, ease: [0.16, 1, 0.3, 1] }
      }
      className={`relative z-0 transition-[z-index] hover:z-20 focus-within:z-20 ${wrapperClassName}`}
    >
      <button
        type="button"
        onClick={() => {
          playTactileClick('thock');
          onOpen(item.id);
        }}
        onMouseEnter={() => playTactileClick('click')}
        aria-label={`Inspect ${item.title} (${item.mediumLabel ?? item.category})`}
        className={`polaroid-trigger polaroid-paper group relative block w-full cursor-pointer rounded-[3px] p-2.5 pb-3.5 text-left transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4d1a] sm:p-3 sm:pb-4 ${
          !reduceMotion && item.tiltClass ? item.tiltClass : ''
        } lg:hover:rotate-0 lg:hover:-translate-y-1.5 lg:focus-visible:rotate-0 lg:focus-visible:-translate-y-1.5 motion-reduce:rotate-0 motion-reduce:hover:translate-y-0`}
      >
        <span
          aria-hidden="true"
          className="polaroid-tape pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-20 -translate-x-1/2 rounded-[1px] sm:w-24"
        />

        <span className={`block w-full overflow-hidden bg-[#18181b] ${aspectClass}`}>
          <SafeImage
            src={item.image}
            alt={`${item.title} — ${item.subtitle}`}
            accent={item.accent}
            width={imgWidth}
            height={imgHeight}
            loading="lazy"
            className={`h-full w-full object-cover object-center transition-transform duration-500 motion-reduce:transition-none ${
              reduceMotion ? '' : 'group-hover:scale-[1.03]'
            }`}
          />
        </span>

        <span className="mt-3 flex items-baseline justify-between gap-3 px-0.5">
          <span className="font-sans-tight text-sm font-semibold tracking-[-0.02em] text-[#18181b] sm:text-[15px]">
            {item.title}
          </span>
          <span className="font-mono-tech shrink-0 text-[11px] font-medium uppercase tracking-[0.12em] text-[#52525b]">
            {item.mediumLabel ?? item.category}
          </span>
        </span>
      </button>
    </motion.div>
  );
}

export default function GallerySection() {
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();
  const reduceMotion = Boolean(useReducedMotion());

  const sketchItems = GALLERY_ITEMS;
  const activeIndex = activeItemId ? sketchItems.findIndex((item) => item.id === activeItemId) : -1;
  const activeItem = activeIndex >= 0 ? sketchItems[activeIndex] : null;

  const findBySlot = (slot: NonNullable<GalleryItem['pinboardSlot']>) =>
    sketchItems.find((item) => item.pinboardSlot === slot);

  const topRowItems = (['top-1', 'top-2', 'top-3'] as const)
    .map(findBySlot)
    .filter((item): item is GalleryItem => Boolean(item));

  const leftTall = findBySlot('left-tall');
  const centerWide = findBySlot('center-wide');
  const centerTall = findBySlot('center-tall');
  const rightWide = findBySlot('right-wide');

  const handlePrev = () => {
    if (sketchItems.length <= 1 || activeIndex < 0) return;
    playTactileClick('click');
    const prevIdx = (activeIndex - 1 + sketchItems.length) % sketchItems.length;
    setActiveItemId(sketchItems[prevIdx].id);
  };

  const handleNext = () => {
    if (sketchItems.length <= 1 || activeIndex < 0) return;
    playTactileClick('click');
    const nextIdx = (activeIndex + 1) % sketchItems.length;
    setActiveItemId(sketchItems[nextIdx].id);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeItem && !dialog.open) {
      dialog.showModal();
    } else if (!activeItem && dialog.open) {
      dialog.close();
    }
  }, [activeItem]);

  // Fallback for browsers without native dialog `closedby="any"` support (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e) && dialog.open) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return (
    <section id="gallery" className="relative scroll-mt-28 py-16 md:py-24">
      <SectionDivider />
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 lg:flex-row lg:items-end">
          <div>
            <EyebrowReveal className="mb-3 inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#94949e]">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#ff4d1a]" />
              <span>04 · Sketchbook</span>
            </EyebrowReveal>
            <h2 className="font-display relative inline-block text-[clamp(2.25rem,5vw,3.75rem)] font-semibold uppercase leading-[0.94] tracking-[-0.025em] text-[#f2efe9]">
              <MaskedRevealLine delay={0.05}>Off the clock</MaskedRevealLine>
              <svg
                viewBox="0 0 280 14"
                fill="none"
                aria-hidden="true"
                className="mt-1.5 block h-3 w-full max-w-[260px] overflow-visible"
              >
                <motion.path
                  d="M2 10C72 3.5 196 2 278 7.5"
                  stroke="#ff4d1a"
                  strokeWidth="3"
                  strokeLinecap="square"
                  initial={reduceMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.7, delay: 0.14, ease: EASE_OUT }}
                />
              </svg>
            </h2>
            <SubtitleReveal className="mt-3.5 max-w-xl text-[16px] leading-relaxed text-[#b4b4bc]">
              Pen, graphite and the occasional watercolour. Where I practice seeing before I practice building.
            </SubtitleReveal>
          </div>

          <div className="flex items-center">
            <a
              href={HERO_DATA.socials.instagram}
              target="_blank"
              rel="noreferrer"
              onClick={() => playTactileClick('thock')}
              className="inline-flex min-h-[44px] items-center gap-1.5 border border-white/20 px-4 py-2 font-mono-tech text-xs font-medium uppercase tracking-[0.1em] text-[#f2efe9] transition-colors hover:border-[#ff4d1a] hover:text-[#ff4d1a] lg:min-h-[38px]"
            >
              <span>View full archive</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>

        {/* Taped Polaroid Studio Pinboard */}
        {sketchItems.length > 0 && (
          <div className="px-1 py-4 sm:px-3">
            {topRowItems.length > 0 && (
              <div className="grid grid-cols-1 items-start gap-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
                {topRowItems.map((item, idx) => {
                  const slotStagger =
                    item.pinboardSlot === 'top-2'
                      ? 'lg:mt-5'
                      : item.pinboardSlot === 'top-3'
                        ? 'sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[520px] lg:col-span-1 lg:mt-1 lg:max-w-none'
                        : '';
                  return (
                    <SketchPolaroidCard
                      key={item.id}
                      item={item}
                      index={idx}
                      reduceMotion={reduceMotion}
                      onOpen={setActiveItemId}
                      wrapperClassName={slotStagger}
                    />
                  );
                })}
              </div>
            )}

            {(leftTall || centerWide || centerTall || rightWide) && (
              <div className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:mt-12 lg:grid-cols-[3fr_5.5fr_3.5fr] lg:gap-10">
                {leftTall && (
                  <SketchPolaroidCard
                    item={leftTall}
                    index={3}
                    reduceMotion={reduceMotion}
                    onOpen={setActiveItemId}
                    wrapperClassName="mx-auto w-full max-w-[260px] md:max-w-[300px] lg:max-w-none"
                  />
                )}

                {(centerWide || rightWide) && (
                  <div className="flex flex-col gap-8 lg:gap-10">
                    {centerWide && (
                      <SketchPolaroidCard
                        item={centerWide}
                        index={4}
                        reduceMotion={reduceMotion}
                        onOpen={setActiveItemId}
                        wrapperClassName="w-full"
                      />
                    )}
                    {rightWide && (
                      <SketchPolaroidCard
                        item={rightWide}
                        index={5}
                        reduceMotion={reduceMotion}
                        onOpen={setActiveItemId}
                        wrapperClassName="w-full"
                      />
                    )}
                  </div>
                )}

                {centerTall && (
                  <SketchPolaroidCard
                    item={centerTall}
                    index={6}
                    reduceMotion={reduceMotion}
                    onOpen={setActiveItemId}
                    wrapperClassName="mx-auto w-full max-w-[260px] md:col-span-2 md:max-w-[300px] lg:col-span-1 lg:max-w-none"
                  />
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sharp Native Top-Layer Lightbox Modal Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={activeItem ? dialogTitleId : undefined}
        onClose={() => setActiveItemId(null)}
        onKeyDown={(e) => {
          if (sketchItems.length <= 1) return;
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            handlePrev();
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            handleNext();
          }
        }}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="liquid-glass m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto overscroll-contain border border-white/15 p-5 text-[#f2efe9] sm:max-h-[90dvh] sm:p-6 md:p-8"
      >
        {activeItem && (
          <>
            <div aria-hidden="true" className="mx-auto mb-4 h-1 w-10 bg-white/20" />

            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <BlurDissolvePanel panelKey={activeItem.id} className="min-w-0">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[#ff4d1a]">
                    {activeItem.mediumLabel ?? activeItem.category} · {activeItem.date}
                  </span>
                  <h3
                    id={dialogTitleId}
                    className="font-display mt-1.5 text-xl font-semibold uppercase tracking-[-0.02em] text-[#f2efe9] sm:text-2xl md:text-3xl"
                  >
                    {activeItem.title}
                  </h3>
                </BlurDissolvePanel>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Close Preview"
                className="grid h-11 w-11 shrink-0 place-items-center border border-white/20 bg-[#121215] text-[#f2efe9] transition-colors hover:border-[#ff4d1a] hover:text-[#ff4d1a]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <BlurDissolvePanel panelKey={activeItem.id}>
              <div className="overflow-hidden border border-white/15 bg-[#0b0b0c]">
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.title}
                  accent={activeItem.accent}
                  width={activeItem.width ?? 1200}
                  height={activeItem.height ?? 675}
                  className="max-h-[60dvh] w-full object-contain"
                />
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-[#d4d4d8]">{activeItem.subtitle}</p>
            </BlurDissolvePanel>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.10] pt-4 font-mono-tech text-xs text-[#94949e]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>{activeItem.issuerOrEvent}</span>
                {activeItem.credentialId && <span>{activeItem.credentialId}</span>}
              </div>

              {sketchItems.length > 1 && (
                <div className="flex items-center gap-2">
                  <span className="tabular-nums text-[#b4b4bc]">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(sketchItems.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous study"
                    className="grid h-11 w-11 place-items-center border border-white/20 bg-[#121215] text-[#f2efe9] transition-colors hover:border-[#ff4d1a] hover:text-[#ff4d1a]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next study"
                    className="grid h-11 w-11 place-items-center border border-white/20 bg-[#121215] text-[#f2efe9] transition-colors hover:border-[#ff4d1a] hover:text-[#ff4d1a]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}

export function Footer() {
  const [copied, setCopied] = useState(false);
  const email = HERO_DATA.socials.email;
  const s = HERO_DATA.socials;

  const handleCopyEmail = async () => {
    playTactileClick('thock');
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <footer
      id="contact"
      className="relative scroll-mt-28 overflow-hidden bg-[#0b0b0c] px-4 pt-16 md:px-8 md:pt-24"
    >
      <SectionDivider />
      <div className="mx-auto w-full max-w-[1200px]">
        {/* Top Split Contact Band (Team Apex Drop-Alert Style) */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/[0.10] pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <EyebrowReveal className="mb-3 inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#94949e]">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#ff4d1a]" />
              <span>05 · Contact</span>
            </EyebrowReveal>

            <div className="mb-4 flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#b4b4bc]">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-emerald-400" />
              <span>Open to Frontend &amp; Design Engineering roles</span>
            </div>

            <h2 className="font-display max-w-xl text-[clamp(2.25rem,5vw,4rem)] font-semibold uppercase leading-[0.94] tracking-[-0.025em] text-[#f2efe9]">
              <MaskedRevealLine delay={0.05}>
                Let&apos;s build something together
                <span
                  aria-hidden="true"
                  className="ml-1.5 inline-block h-[0.17em] w-[0.17em] bg-[#ff4d1a] align-baseline"
                />
              </MaskedRevealLine>
            </h2>

            <SubtitleReveal className="mt-4 max-w-lg text-[16px] leading-relaxed text-[#b4b4bc]">
              Have a design system to scale, a React interface to build, or a role open on your team? Copy my email
              address or open your mail client directly.
            </SubtitleReveal>
          </div>

          <ScrollTextReveal delay={0.12} className="lg:col-span-6">
            <div className="flex flex-col border border-white/20 bg-[#121215] sm:flex-row sm:items-stretch">
              <div className="flex min-w-0 flex-1 items-center px-4 py-3.5 sm:px-5">
                <span className="font-mono-tech select-all break-all text-sm font-medium text-[#f2efe9] sm:break-normal md:text-base">
                  {email}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className={`inline-flex min-h-[50px] shrink-0 whitespace-nowrap items-center justify-center gap-2 px-6 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  copied
                    ? 'bg-emerald-400 text-[#0b0b0c]'
                    : 'bg-[#ff4d1a] text-[#0b0b0c] hover:bg-[#f2efe9]'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" />
                    <span>Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono-tech text-xs text-[#94949e]">
                Typically replies within 24 hours · Full-time &amp; contract engineering.
              </p>

              <a
                href={`mailto:${email}`}
                onClick={() => playTactileClick('click')}
                className="inline-flex min-h-[44px] items-center gap-1.5 font-mono-tech text-xs font-medium uppercase tracking-[0.1em] text-[#f2efe9] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#ff4d1a] hover:decoration-[#ff4d1a]"
              >
                <span>Open in Mail App</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </ScrollTextReveal>
        </div>

        {/* Middle 3-Column Architectural Footer */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/[0.10] py-12 sm:grid-cols-3">
          <div>
            <div className="inline-flex items-center gap-2 font-display text-lg font-semibold uppercase tracking-[-0.02em] text-[#f2efe9]">
              <span aria-hidden="true" className="h-2 w-2 bg-[#ff4d1a]" />
              <span>{HERO_DATA.name}</span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#b4b4bc]">
              Design engineer bridging Figma token systems and production React interfaces from Bangalore, India.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[
                { href: s.github, Icon: GithubIcon, label: 'GitHub' },
                { href: s.linkedin, Icon: LinkedinIcon, label: 'LinkedIn' },
                { href: s.instagram, Icon: InstagramIcon, label: 'Instagram' },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  onClick={() => playTactileClick('click')}
                  className="grid h-11 w-11 place-items-center border border-white/15 bg-[#121215] text-[#b4b4bc] transition-colors hover:border-[#ff4d1a] hover:text-[#ff4d1a]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ff4d1a]">
              Sections
            </span>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Selected Work', href: '#field-notes' },
                { label: 'About & Craft', href: '#about' },
                { label: 'Experience Ledger', href: '#work' },
                { label: 'Off the Clock Sketchbook', href: '#gallery' },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[36px] items-center text-[#b4b4bc] transition-colors hover:text-[#f2efe9]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ff4d1a]">
              Direct
            </span>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={s.resume}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playTactileClick('click')}
                  className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[#f2efe9] transition-colors hover:text-[#ff4d1a]"
                >
                  <span>Résumé PDF</span>
                  <ArrowDownToLine className="h-3.5 w-3.5 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex min-h-[36px] items-center text-[#b4b4bc] transition-colors hover:text-[#f2efe9]"
                >
                  {email}
                </a>
              </li>
              <li className="font-mono-tech pt-1 text-xs text-[#94949e]">{HERO_DATA.locationTag}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright + Legal Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#94949e]">
          <span>© 2026 {HERO_DATA.name}</span>
          <span>Figma to Production React</span>
        </div>
      </div>

      {/* Monumental Outlined Bottom Watermark (matching teamapex.gg) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden pt-2 text-center"
      >
        <div className="font-display apex-watermark-outline whitespace-nowrap text-[clamp(3.1rem,13vw,11.2rem)] font-bold uppercase leading-[0.82] tracking-[-0.03em]">
          {HERO_DATA.name}
        </div>
      </div>
    </footer>
  );
}
