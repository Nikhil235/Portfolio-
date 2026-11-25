'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { EXPERIENCE_ITEMS, FEATURED_BLOGS, type BlogPost } from '../data/portfolioData';
import SafeImage from './SafeImage';
import { playTactileClick } from '../hooks/useSound';
import {
  BlurDissolvePanel,
  EyebrowReveal,
  MaskedRevealLine,
  SectionDivider,
  SubtitleReveal,
} from './EditorialMotion';

function ExperienceList() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeItem = EXPERIENCE_ITEMS[activeIdx] ?? EXPERIENCE_ITEMS[0];

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="min-w-0 lg:col-span-7">
        {EXPERIENCE_ITEMS.map((e, i) => {
          const isSelected = activeIdx === i;
          return (
            <div
              key={e.id}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              onMouseEnter={() => {
                if (activeIdx !== i) {
                  setActiveIdx(i);
                  playTactileClick('click');
                }
              }}
              onClick={() => {
                setActiveIdx(i);
                playTactileClick('thock');
              }}
              onKeyDown={(ev) => {
                if (ev.key === 'Enter' || ev.key === ' ') {
                  ev.preventDefault();
                  setActiveIdx(i);
                  playTactileClick('thock');
                }
              }}
              className={`group relative cursor-pointer border-t border-white/[0.08] px-4 py-6 transition-colors last:border-b sm:px-5 ${
                isSelected ? 'bg-white/[0.03]' : 'hover:bg-white/[0.015]'
              }`}
            >
              <span
                className={`absolute inset-y-0 left-0 w-0.5 transition-opacity ${
                  isSelected ? 'bg-[#d9a441] opacity-100' : 'bg-white/25 opacity-0 group-hover:opacity-60'
                }`}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs text-[#71717a]">
                <span>
                  {e.index} · {e.organization}
                </span>
                <span>{e.period}</span>
              </div>

              <div className="mt-2.5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-sans-tight text-xl font-semibold tracking-tight text-[#f2efe9]">
                    {e.role}
                  </h3>
                  <p className="mt-0.5 font-mono-tech text-xs text-[#71717a]">{e.location}</p>
                </div>

                {e.liveUrl && (
                  <a
                    href={e.liveUrl}
                    onClick={(ev) => {
                      ev.stopPropagation();
                      playTactileClick('thock');
                    }}
                    aria-label={`View Selected Work from ${e.role}`}
                    title="Jump to Selected Work"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-white/10 text-[#a1a1aa] transition-colors hover:border-white/30 hover:text-[#f2efe9] lg:h-9 lg:w-9"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>

              <p className="mt-3 text-[15px] leading-relaxed text-[#a1a1aa]">{e.impact}</p>

              <p className="mt-3 font-mono-tech text-xs text-[#71717a]">
                {e.stack.join(' · ')}
              </p>
            </div>
          );
        })}
      </div>

      {/* Beside-Row Preview Card */}
      <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
        <BlurDissolvePanel
          panelKey={activeItem.id}
          className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#131316]"
        >
          <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#0b0b0c]">
            <SafeImage
              src={activeItem.previewImage}
              alt={`${activeItem.role} preview`}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="p-5 sm:p-6">
            <div className="font-mono-tech text-xs text-[#71717a]">
              {activeItem.organization} · {activeItem.period}
            </div>
            <h4 className="font-sans-tight mt-1.5 text-lg font-semibold text-[#f2efe9]">
              {activeItem.role}
            </h4>
            <p className="mt-2 text-[15px] leading-relaxed text-[#a1a1aa]">{activeItem.description}</p>
          </div>
        </BlurDissolvePanel>
      </div>
    </div>
  );
}

function CaseStudyCard({
  b,
  isSelected,
  onSelect,
}: {
  b: BlogPost;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const isRepo = Boolean(b.liveUrl?.includes('github.com'));

  return (
    <article
      onClick={() => {
        playTactileClick('thock');
        onSelect();
      }}
      className={`group flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border bg-[#131316] transition-colors ${
        isSelected ? 'border-[#d9a441]/60' : 'border-white/[0.08] hover:border-white/20'
      }`}
    >
      <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#0b0b0c]">
        <SafeImage
          src={b.image}
          accent={b.accentColor}
          alt={b.title}
          width={1280}
          height={720}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="mb-2.5 font-mono-tech text-xs text-[#71717a]">
            {b.tag} · {b.date}
          </div>
          <h3 className="font-sans-tight text-xl font-semibold leading-snug tracking-tight text-[#f2efe9]">
            {b.title}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-[#a1a1aa]">{b.excerpt}</p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-4">
          <button
            type="button"
            aria-pressed={isSelected}
            aria-label={`Inspect spec for ${b.title}`}
            onClick={(e) => {
              e.stopPropagation();
              playTactileClick('thock');
              onSelect();
            }}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-white/12 px-3.5 py-2 font-sans-tight text-sm font-medium text-[#f2efe9] transition-colors hover:border-white/30"
          >
            <span>{isSelected ? 'Inspecting' : 'Inspect spec'}</span>
          </button>

          {b.liveUrl && (
            <a
              href={b.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => {
                e.stopPropagation();
                playTactileClick('thock');
              }}
              aria-label={`Visit ${b.title} live`}
              className="inline-flex min-h-[44px] items-center gap-1.5 px-2 py-2 font-sans-tight text-sm font-medium text-[#f2efe9] transition-colors hover:text-[#d9a441]"
            >
              <span>{isRepo ? 'GitHub' : 'Live site'}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function FieldNotesGrid() {
  const [activeStudyId, setActiveStudyId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();
  const total = FEATURED_BLOGS.length;
  const activeIdx = activeStudyId ? FEATURED_BLOGS.findIndex((b) => b.id === activeStudyId) : -1;
  const activeStudy = activeIdx >= 0 ? FEATURED_BLOGS[activeIdx] : null;

  const handlePrev = () => {
    if (total <= 1 || activeIdx < 0) return;
    playTactileClick('click');
    const prevIdx = (activeIdx - 1 + total) % total;
    setActiveStudyId(FEATURED_BLOGS[prevIdx].id);
  };

  const handleNext = () => {
    if (total <= 1 || activeIdx < 0) return;
    playTactileClick('click');
    const nextIdx = (activeIdx + 1) % total;
    setActiveStudyId(FEATURED_BLOGS[nextIdx].id);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeStudy && !dialog.open) {
      dialog.showModal();
    } else if (!activeStudy && dialog.open) {
      dialog.close();
    }
  }, [activeStudy]);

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
    <section
      id="field-notes"
      aria-label="Selected Work and Case Studies"
      className="relative scroll-mt-24 py-16 md:py-24"
    >
      <SectionDivider />
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <div>
            <EyebrowReveal className="font-mono-tech mb-2.5 block text-xs tracking-[0.14em] text-[#71717a]">
              Work
            </EyebrowReveal>
            <h2 className="font-sans-tight text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#f2efe9]">
              <MaskedRevealLine>Selected work</MaskedRevealLine>
            </h2>
          </div>
          <SubtitleReveal className="max-w-md text-[15px] leading-relaxed text-[#a1a1aa]">
            Five live shipped web apps and a three-tier token system. Inspect any build or open the live site.
          </SubtitleReveal>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {FEATURED_BLOGS.map((b) => (
            <CaseStudyCard
              key={b.id}
              b={b}
              isSelected={b.id === activeStudyId}
              onSelect={() => setActiveStudyId(b.id)}
            />
          ))}
        </div>
      </div>

      {/* Native Top-Layer Case Study Sheet */}
      <dialog
        ref={dialogRef}
        aria-labelledby={activeStudy ? dialogTitleId : undefined}
        onClose={() => setActiveStudyId(null)}
        onKeyDown={(e) => {
          if (total <= 1) return;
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
        {activeStudy && (
          <>
            <div aria-hidden="true" className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20" />

            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <BlurDissolvePanel panelKey={activeStudy.id} className="min-w-0">
                  <span className="font-mono-tech text-xs text-[#d9a441]">
                    {activeStudy.tag} · {activeStudy.date}
                  </span>
                  <h3
                    id={dialogTitleId}
                    className="font-sans-tight mt-1 text-xl font-semibold text-[#f2efe9] sm:text-2xl md:text-3xl"
                  >
                    {activeStudy.title}
                  </h3>
                </BlurDissolvePanel>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Close Case Study"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-[#131316] text-[#f2efe9] hover:border-white/40"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <BlurDissolvePanel panelKey={activeStudy.id}>
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0c]">
                <SafeImage
                  src={activeStudy.image}
                  alt={activeStudy.title}
                  accent={activeStudy.accentColor}
                  width={1280}
                  height={720}
                  className="max-h-[42dvh] w-full object-cover object-top"
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-[#131316] p-4">
                  <span className="font-mono-tech block text-xs text-[#71717a]">Problem</span>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#d4d4d8]">{activeStudy.problem}</p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#131316] p-4">
                  <span className="font-mono-tech block text-xs text-[#71717a]">Design decision</span>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#d4d4d8]">
                    {activeStudy.designDecision}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
                {activeStudy.content.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#d4d4d8]">
                    <span aria-hidden="true" className="font-mono-tech mt-0.5 shrink-0 text-[#d9a441]">
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 font-mono-tech text-xs text-[#71717a]">
                Stack: {activeStudy.stack.join(' · ')}
              </div>
            </BlurDissolvePanel>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
              {activeStudy.liveUrl ? (
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={activeStudy.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playTactileClick('thock')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#f2efe9] px-5 py-2.5 font-sans-tight text-sm font-semibold text-[#0b0b0c] transition-colors hover:bg-white"
                  >
                    <span>
                      {activeStudy.liveUrl.includes('github.com')
                        ? 'View Repository'
                        : 'Launch Live Project'}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                  <span className="font-mono-tech text-xs text-[#71717a]">
                    {new URL(activeStudy.liveUrl).host}
                  </span>
                </div>
              ) : (
                <span />
              )}

              {total > 1 && (
                <div className="flex items-center gap-2 font-mono-tech text-xs">
                  <span className="tabular-nums text-[#a1a1aa]">
                    {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous Case Study"
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#131316] text-[#f2efe9] transition-colors hover:border-[#d9a441] hover:text-[#d9a441]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next Case Study"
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

export default function ExperienceSection() {
  return (
    <section id="work" className="relative scroll-mt-24 py-16 md:py-24">
      <SectionDivider />
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <div>
            <EyebrowReveal className="font-mono-tech mb-2.5 block text-xs tracking-[0.14em] text-[#71717a]">
              Timeline
            </EyebrowReveal>
            <h2 className="font-sans-tight text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#f2efe9]">
              <MaskedRevealLine>Experience</MaskedRevealLine>
            </h2>
          </div>
          <SubtitleReveal className="max-w-md text-[15px] leading-relaxed text-[#a1a1aa]">
            Select any chapter to preview the work behind it.
          </SubtitleReveal>
        </div>
        <ExperienceList />
      </div>
    </section>
  );
}
