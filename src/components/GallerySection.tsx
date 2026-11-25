'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Mail, X } from 'lucide-react';
import { GALLERY_ITEMS, HERO_DATA, type GalleryItem } from '../data/portfolioData';
import SafeImage from './SafeImage';
import { playTactileClick } from '../hooks/useSound';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';
import {
  BlurDissolvePanel,
  EASE_OUT,
  EyebrowReveal,
  MaskedRevealLine,
  SectionDivider,
  SubtitleReveal,
} from './EditorialMotion';

const CATEGORIES = ['All', 'Traditional Art', 'Design System', 'Methodology'] as const;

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
        className={`polaroid-trigger polaroid-paper group relative block w-full cursor-pointer rounded-[3px] p-2.5 pb-3.5 text-left transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d9a441] sm:p-3 sm:pb-4 ${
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
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();
  const reduceMotion = Boolean(useReducedMotion());

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const sketchItems = filteredItems.filter((item) => item.category === 'Traditional Art');
  const systemItems = filteredItems.filter((item) => item.category !== 'Traditional Art');

  const activeIndex = activeItemId ? filteredItems.findIndex((item) => item.id === activeItemId) : -1;
  const activeItem = activeIndex >= 0 ? filteredItems[activeIndex] : null;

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
    if (filteredItems.length <= 1 || activeIndex < 0) return;
    playTactileClick('click');
    const prevIdx = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
    setActiveItemId(filteredItems[prevIdx].id);
  };

  const handleNext = () => {
    if (filteredItems.length <= 1 || activeIndex < 0) return;
    playTactileClick('click');
    const nextIdx = (activeIndex + 1) % filteredItems.length;
    setActiveItemId(filteredItems[nextIdx].id);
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
    <section id="gallery" className="relative scroll-mt-24 py-16 md:py-24">
      <SectionDivider />
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 lg:flex-row lg:items-end">
          <div>
            <EyebrowReveal className="font-mono-tech mb-2.5 block text-xs font-medium tracking-[0.18em] text-[#d9a441]">
              ~/SKETCHBOOK
            </EyebrowReveal>
            <h2 className="font-sans-tight relative inline-block text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-[#f2efe9]">
              <MaskedRevealLine delay={0.05}>Off the clock</MaskedRevealLine>
              <svg
                viewBox="0 0 280 14"
                fill="none"
                aria-hidden="true"
                className="mt-1.5 block h-3 w-full max-w-[260px] overflow-visible"
              >
                <motion.path
                  d="M2 10C72 3.5 196 2 278 7.5"
                  stroke="#d9a441"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={reduceMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.7, delay: 0.14, ease: EASE_OUT }}
                />
              </svg>
            </h2>
            <SubtitleReveal className="mt-3.5 max-w-xl text-[16px] leading-relaxed text-[#a1a1aa]">
              Pen, graphite and the occasional watercolour. Where I practice seeing before I practice building.
            </SubtitleReveal>
          </div>

          <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <div
              role="tablist"
              aria-label="Filter sketchbook and architecture studies"
              className="flex flex-wrap items-center gap-1 border-b border-white/[0.08]"
            >
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      playTactileClick('click');
                      setSelectedCategory(cat);
                    }}
                    className={`relative min-h-[44px] min-w-[44px] px-3 py-2 font-sans-tight text-xs font-medium transition-colors lg:min-h-[38px] ${
                      isSelected ? 'text-[#f2efe9]' : 'text-[#a1a1aa] hover:text-[#f2efe9]'
                    }`}
                  >
                    <span>{cat}</span>
                    {isSelected && (
                      <motion.span
                        layoutId="sketchbook-segment"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-x-2 -bottom-px h-0.5 bg-[#d9a441]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <a
              href={HERO_DATA.socials.instagram}
              target="_blank"
              rel="noreferrer"
              onClick={() => playTactileClick('thock')}
              className="inline-flex min-h-[44px] items-center gap-1 px-2 py-2 font-sans-tight text-xs font-medium text-[#a1a1aa] transition-colors hover:text-[#d9a441] lg:min-h-[38px]"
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

        {/* System Architecture & Methodology Studies */}
        {systemItems.length > 0 && (
          <div className={sketchItems.length > 0 ? 'mt-16 border-t border-white/[0.08] pt-12' : ''}>
            {selectedCategory === 'All' && (
              <span className="font-mono-tech mb-6 block text-xs text-[#71717a]">
                System architecture &amp; notes
              </span>
            )}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {systemItems.map((g) => (
                <article
                  key={g.id}
                  onClick={() => {
                    playTactileClick('thock');
                    setActiveItemId(g.id);
                  }}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#131316] transition-colors hover:border-white/20"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#0b0b0c]">
                    <SafeImage
                      src={g.image}
                      alt={g.title}
                      accent={g.accent}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="mb-2 font-mono-tech text-xs text-[#71717a]">
                        {g.category} · {g.date}
                      </div>
                      <h3 className="font-sans-tight text-xl font-semibold leading-snug text-[#f2efe9]">
                        {g.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#a1a1aa]">{g.subtitle}</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs">
                      <span className="font-mono-tech text-[#71717a]">{g.issuerOrEvent}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          playTactileClick('thock');
                          setActiveItemId(g.id);
                        }}
                        className="inline-flex min-h-[44px] items-center gap-1 font-sans-tight text-sm font-medium text-[#f2efe9] transition-colors group-hover:text-[#d9a441]"
                      >
                        <span>Inspect study</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Native Top-Layer Lightbox Modal Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={activeItem ? dialogTitleId : undefined}
        onClose={() => setActiveItemId(null)}
        onKeyDown={(e) => {
          if (filteredItems.length <= 1) return;
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            handlePrev();
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            handleNext();
          }
        }}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="liquid-glass m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto overscroll-contain rounded-2xl p-5 text-[#f2efe9] sm:max-h-[90dvh] sm:p-6 md:p-8"
      >
        {activeItem && (
          <>
            <div aria-hidden="true" className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20" />

            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <BlurDissolvePanel panelKey={activeItem.id} className="min-w-0">
                  <span className="font-mono-tech text-xs text-[#d9a441]">
                    {activeItem.mediumLabel ?? activeItem.category} · {activeItem.date}
                  </span>
                  <h3
                    id={dialogTitleId}
                    className="font-sans-tight mt-1 text-xl font-semibold text-[#f2efe9] sm:text-2xl md:text-3xl"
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
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-[#131316] text-[#f2efe9] hover:border-white/40"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <BlurDissolvePanel panelKey={activeItem.id}>
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0c]">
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
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 font-mono-tech text-xs text-[#71717a]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>{activeItem.issuerOrEvent}</span>
                {activeItem.credentialId && <span>{activeItem.credentialId}</span>}
              </div>

              {filteredItems.length > 1 && (
                <div className="flex items-center gap-2">
                  <span className="tabular-nums text-[#a1a1aa]">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous study"
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#131316] text-[#f2efe9] transition-colors hover:border-[#d9a441] hover:text-[#d9a441]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next study"
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#131316] text-[#f2efe9] transition-colors hover:border-[#d9a441] hover:text-[#d9a441]"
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
      className="relative scroll-mt-24 bg-[#0b0b0c] px-4 pb-12 pt-16 md:px-8 md:pt-24"
    >
      <SectionDivider />
      <div className="mx-auto w-full max-w-[1200px]">
        <EyebrowReveal as="div" className="flex flex-wrap items-center gap-2.5 text-sm text-[#a1a1aa]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
          <span>Open to Frontend &amp; Design Engineering roles</span>
        </EyebrowReveal>

        <h2 className="font-sans-tight mt-4 max-w-3xl text-[clamp(2.15rem,5vw,4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#f2efe9]">
          <MaskedRevealLine delay={0.05}>
            Let&apos;s build something <span className="text-[#a1a1aa]">together.</span>
          </MaskedRevealLine>
        </h2>

        <SubtitleReveal className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#a1a1aa]">
          Have a design system to scale, a React interface to build, or a role open on your team? Copy my email
          address or open your mail client below.
        </SubtitleReveal>

        {/* Visible Email Address + Matched-Size Button Pair */}
        <div className="mt-8 w-full max-w-3xl">
          <div className="flex flex-col gap-4 rounded-xl border border-white/[0.08] bg-[#131316] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-[#71717a]" />
              <span className="font-mono-tech select-all break-all text-sm font-medium text-[#f2efe9] sm:break-normal md:text-base">
                {email}
              </span>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className={`inline-flex min-h-[48px] w-full shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-sans-tight text-sm font-semibold transition-colors sm:w-auto sm:flex-1 lg:flex-none ${
                  copied
                    ? 'bg-emerald-400 text-[#0b0b0c]'
                    : 'bg-[#f2efe9] text-[#0b0b0c] hover:bg-white'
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

              <a
                href={`mailto:${email}`}
                onClick={() => playTactileClick('click')}
                className="inline-flex min-h-[48px] w-full shrink-0 whitespace-nowrap items-center justify-center gap-1.5 rounded-lg border border-white/15 px-5 py-2.5 font-sans-tight text-sm font-medium text-[#f2efe9] transition-colors hover:border-white/35 sm:w-auto sm:flex-1 lg:flex-none"
              >
                <span>Open in Mail App</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#a1a1aa]" />
              </a>
            </div>
          </div>
          <p className="mt-3 font-mono-tech text-xs text-[#71717a]">
            Typically replies within 24 hours · Open to full-time &amp; product engineering collaborations.
          </p>
        </div>

        {/* Bottom Bar with Plain Text Links */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 font-mono-tech text-xs text-[#71717a] md:mt-16 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="text-[#a1a1aa]">© 2026 {HERO_DATA.name}</span>
            <span>{HERO_DATA.locationTag}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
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
                onClick={() => playTactileClick('click')}
                className="inline-flex min-h-[44px] items-center gap-1.5 font-sans-tight text-xs font-medium text-[#a1a1aa] transition-colors hover:text-[#f2efe9] lg:min-h-0"
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
