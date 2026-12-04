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
  ScrollTextReveal,
  SectionDivider,
  SubtitleReveal,
} from './EditorialMotion';

function ViewfinderCorners({ className = 'border-white/35' }: { className?: string }) {
  return (
    <>
      <span aria-hidden="true" className={`pointer-events-none absolute left-2 top-2 z-10 h-2.5 w-2.5 border-l border-t ${className}`} />
      <span aria-hidden="true" className={`pointer-events-none absolute right-2 top-2 z-10 h-2.5 w-2.5 border-r border-t ${className}`} />
      <span aria-hidden="true" className={`pointer-events-none absolute bottom-2 left-2 z-10 h-2.5 w-2.5 border-b border-l ${className}`} />
      <span aria-hidden="true" className={`pointer-events-none absolute bottom-2 right-2 z-10 h-2.5 w-2.5 border-b border-r ${className}`} />
    </>
  );
}

function ExperienceList() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeItem = EXPERIENCE_ITEMS[activeIdx] ?? EXPERIENCE_ITEMS[0];

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="min-w-0 lg:col-span-7">
        <p className="mb-4 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#a3a3ad]">
          Select any chapter (click, tap, or press Enter) to preview
        </p>

        <div className="space-y-4">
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
                className={`group relative cursor-pointer border bg-[#121215] p-6 transition-colors sm:p-7 ${
                  isSelected
                    ? 'border-[#ff4d1a] shadow-[4px_4px_0_0_#ff4d1a]'
                    : 'border-white/[0.12] hover:border-white/35'
                }`}
              >
                <ScrollTextReveal delay={i * 0.055}>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs uppercase leading-[1.5] tracking-[0.1em] text-[#a3a3ad]">
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 ${isSelected ? 'bg-[#ff4d1a]' : 'bg-white/30'}`}
                      />
                      <span>
                        {e.index} · {e.organization}
                      </span>
                    </span>
                    <span>{e.period}</span>
                  </div>

                  <div className="mt-3.5 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-sans-tight text-[21px] font-bold leading-[1.3] tracking-[0em] text-[#f2efe9]">
                        {e.role}
                      </h3>
                      <p className="mt-1.5 font-mono-tech text-xs uppercase tracking-[0.1em] text-[#a3a3ad]">
                        {e.location}
                      </p>
                    </div>

                    {e.liveUrl && (
                      <a
                        href={e.liveUrl}
                        target={e.liveUrl.startsWith('http') ? '_blank' : undefined}
                        rel={e.liveUrl.startsWith('http') ? 'noreferrer' : undefined}
                        onClick={(ev) => {
                          ev.stopPropagation();
                          playTactileClick('thock');
                        }}
                        aria-label={
                          e.liveUrl.startsWith('http')
                            ? `Visit ${e.organization} live project`
                            : `Jump to section for ${e.role}`
                        }
                        title={e.liveUrl.startsWith('http') ? 'Open live client project' : 'Jump to section'}
                        className="grid h-11 w-11 shrink-0 place-items-center border border-white/20 text-[#c4c4cc] transition-colors hover:border-[#ff4d1a] hover:text-[#ff4d1a]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  <p className="mt-3.5 text-base leading-[1.7] text-[#c4c4cc]">{e.impact}</p>

                  <div className="mt-4 border-t border-white/[0.08] pt-3.5 font-mono-tech text-xs uppercase leading-[1.6] tracking-[0.08em] text-[#a3a3ad]">
                    {e.stack.join(' · ')}
                  </div>
                </ScrollTextReveal>
              </div>
            );
          })}
        </div>
      </div>

      {/* Beside-Row Viewfinder Preview Card */}
      <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
        <BlurDissolvePanel
          panelKey={activeItem.id}
          className="border border-white/[0.14] bg-[#121215]"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.10] bg-[#141418]">
            <ViewfinderCorners className="border-white/40" />
            <SafeImage
              src={activeItem.previewImage}
              alt={`${activeItem.role} preview`}
              loading="lazy"
              className={`h-full w-full ${
                activeItem.id === 'exp-01' || activeItem.id === 'exp-02'
                  ? 'object-contain bg-[#101013] p-2'
                  : 'object-cover object-top'
              }`}
            />
          </div>

          <div className="p-6 sm:p-7">
            <h4 className="font-sans-tight text-lg font-bold leading-[1.35] tracking-[0em] text-[#f2efe9]">
              {activeItem.role}
            </h4>
            <p className="mt-2.5 text-base leading-[1.7] text-[#c4c4cc]">{activeItem.description}</p>

            {/* Key-Value Spec Table */}
            <dl className="mt-5 divide-y divide-white/[0.08] border-t border-white/[0.10] text-sm">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[#a3a3ad]">
                  Organization
                </dt>
                <dd className="text-right leading-[1.5] text-[#f2efe9]">{activeItem.organization}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[#a3a3ad]">
                  Period
                </dt>
                <dd className="text-right font-mono-tech text-xs leading-[1.5] text-[#f2efe9]">
                  {activeItem.period}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono-tech text-xs uppercase tracking-[0.1em] text-[#a3a3ad]">
                  Location
                </dt>
                <dd className="text-right leading-[1.5] text-[#f2efe9]">{activeItem.location}</dd>
              </div>
            </dl>
          </div>
        </BlurDissolvePanel>
      </div>
    </div>
  );
}

function CaseStudyCard({
  b,
  index,
  isSelected,
  isWide = false,
  onSelect,
}: {
  b: BlogPost;
  index: number;
  isSelected: boolean;
  isWide?: boolean;
  onSelect: () => void;
}) {
  const isRepo = Boolean(b.liveUrl?.includes('github.com'));

  return (
    <article
      onClick={() => {
        playTactileClick('thock');
        onSelect();
      }}
      className={`group flex min-w-0 cursor-pointer flex-col border bg-[#121215] transition-colors ${
        isWide ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
      } ${isSelected ? 'border-[#ff4d1a]' : 'border-white/[0.12] hover:border-white/35'}`}
    >
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.10] ${
          isWide ? 'md:col-span-7 md:aspect-auto md:h-full md:border-b-0 md:border-r' : ''
        } ${b.darkSurface ? 'bg-[#1c1c22] p-2.5 sm:p-3' : 'bg-[#0b0b0c]'}`}
      >
        <ViewfinderCorners className="border-white/40 opacity-60 transition-opacity group-hover:border-[#ff4d1a] group-hover:opacity-100" />
        <span className="pointer-events-none absolute right-2.5 top-2.5 z-10 border border-white/20 bg-[#0b0b0c]/95 px-2.5 py-0.5 font-mono-tech text-xs uppercase tracking-[0.1em] text-[#f2efe9]">
          NO. {String(index + 1).padStart(2, '0')}
        </span>

        <div
          className={`h-full w-full overflow-hidden ${
            b.darkSurface ? 'border border-white/15 bg-[#101013]' : ''
          }`}
        >
          <SafeImage
            src={b.image}
            accent={b.accentColor}
            alt={b.title}
            width={1280}
            height={720}
            loading="lazy"
            className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${
              b.darkSurface ? 'object-contain' : 'object-cover object-top'
            }`}
          />
        </div>
      </div>

      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${isWide ? 'md:col-span-5' : ''}`}
      >
        <ScrollTextReveal delay={(index % 2) * 0.06}>
          <div className="mb-3 font-mono-tech text-xs uppercase leading-[1.5] tracking-[0.1em] text-[#a3a3ad]">
            {b.tag} · {b.projectType} · {b.date}
          </div>
          <h3 className="font-sans-tight text-[21px] font-bold leading-[1.32] tracking-[0em] text-[#f2efe9] sm:text-[22px]">
            {b.title}
          </h3>
          <p className="mt-3 text-base leading-[1.7] text-[#c4c4cc]">{b.excerpt}</p>

          {/* Horizontal Hairline Proof Table (Stack + Outcome) */}
          <dl className="mt-5 divide-y divide-white/[0.08] border-t border-white/[0.10] text-sm leading-[1.5]">
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="shrink-0 font-mono-tech text-xs uppercase tracking-[0.1em] text-[#a3a3ad]">
                Stack
              </dt>
              <dd className="text-right font-mono-tech text-xs leading-[1.55] text-[#e4e4e7]">
                {b.stack.slice(0, 4).join(' · ')}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="shrink-0 font-mono-tech text-xs uppercase tracking-[0.1em] text-[#a3a3ad]">
                Outcome
              </dt>
              <dd className="text-right leading-[1.55] text-[#f2efe9]">{b.outcome}</dd>
            </div>
          </dl>
        </ScrollTextReveal>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
          <button
            type="button"
            aria-pressed={isSelected}
            aria-label={`Read case study for ${b.title}`}
            onClick={(e) => {
              e.stopPropagation();
              playTactileClick('thock');
              onSelect();
            }}
            className="inline-flex min-h-[44px] items-center border border-white/25 px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.1em] text-[#f2efe9] transition-colors hover:border-[#ff4d1a] hover:bg-[#ff4d1a] hover:text-[#0b0b0c]"
          >
            <span>{isSelected ? 'Reading' : 'Read case study'}</span>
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
              className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 font-mono-tech text-xs font-medium uppercase tracking-[0.1em] text-[#f2efe9] transition-colors hover:text-[#ff4d1a]"
            >
              <span>{isRepo ? 'GitHub' : 'Live site'}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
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
            <EyebrowReveal className="mb-3 inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#a3a3ad]">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#ff4d1a]" />
              <span>01 · The Archive</span>
            </EyebrowReveal>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.6rem)] font-semibold uppercase leading-[1.1] tracking-[0.02em] text-[#f2efe9]">
              <MaskedRevealLine>
                Selected work
                <span
                  aria-hidden="true"
                  className="ml-2 inline-block h-[0.17em] w-[0.17em] bg-[#ff4d1a] align-baseline"
                />
              </MaskedRevealLine>
            </h2>
          </div>

          <SubtitleReveal className="max-w-md text-base leading-[1.7] text-[#c4c4cc]">
            Self-initiated to shipping standards—built end-to-end without a client brief, from tokens and UI
            state machines to live deployment.
          </SubtitleReveal>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {FEATURED_BLOGS.map((b, idx) => (
            <CaseStudyCard
              key={b.id}
              b={b}
              index={idx}
              isSelected={b.id === activeStudyId}
              isWide={total % 2 === 1 && idx === total - 1}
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
        className="liquid-glass m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto overscroll-contain border border-white/15 p-5 text-[#f2efe9] sm:max-h-[90dvh] sm:p-6 md:p-8"
      >
        {activeStudy && (
          <>
            <div aria-hidden="true" className="mx-auto mb-4 h-1 w-10 bg-white/20" />

            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <BlurDissolvePanel panelKey={activeStudy.id} className="min-w-0">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[#ff4d1a]">
                    {activeStudy.tag} · {activeStudy.projectType} · {activeStudy.date}
                  </span>
                  <h3
                    id={dialogTitleId}
                    className="font-sans-tight mt-2 text-xl font-bold leading-[1.3] tracking-[0em] text-[#f2efe9] sm:text-2xl md:text-3xl"
                  >
                    {activeStudy.title}
                  </h3>
                  <p className="mt-2 font-mono-tech text-xs leading-[1.5] text-[#c4c4cc]">
                    {activeStudy.outcome}
                  </p>
                </BlurDissolvePanel>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Close Case Study"
                className="grid h-11 w-11 shrink-0 place-items-center border border-white/20 bg-[#121215] text-[#f2efe9] transition-colors hover:border-[#ff4d1a] hover:text-[#ff4d1a]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <BlurDissolvePanel panelKey={activeStudy.id}>
              <div className="overflow-hidden border border-white/15 bg-[#0b0b0c]">
                <SafeImage
                  src={activeStudy.image}
                  alt={activeStudy.title}
                  accent={activeStudy.accentColor}
                  width={1280}
                  height={720}
                  className={`max-h-[42dvh] w-full ${
                    activeStudy.darkSurface ? 'object-contain bg-[#101013]' : 'object-cover object-top'
                  }`}
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="border border-white/[0.12] bg-[#121215] p-5">
                  <span className="font-mono-tech block text-xs uppercase tracking-[0.1em] text-[#a3a3ad]">
                    Problem
                  </span>
                  <p className="mt-2 text-base leading-[1.7] text-[#d4d4d8]">{activeStudy.problem}</p>
                </div>
                <div className="border border-white/[0.12] bg-[#121215] p-5">
                  <span className="font-mono-tech block text-xs uppercase tracking-[0.1em] text-[#a3a3ad]">
                    Design decision
                  </span>
                  <p className="mt-2 text-base leading-[1.7] text-[#d4d4d8]">
                    {activeStudy.designDecision}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4">
                {activeStudy.content.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-base leading-[1.7] text-[#d4d4d8]">
                    <span aria-hidden="true" className="font-mono-tech mt-0.5 shrink-0 text-[#ff4d1a]">
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 font-mono-tech text-xs uppercase tracking-[0.08em] text-[#a3a3ad]">
                Stack: {activeStudy.stack.join(' · ')}
              </div>
            </BlurDissolvePanel>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.10] pt-4">
              {activeStudy.liveUrl ? (
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={activeStudy.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playTactileClick('thock')}
                    className="apex-chamfer inline-flex min-h-[44px] items-center gap-2 bg-[#f2efe9] px-5 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-[#0b0b0c] transition-colors hover:bg-[#ff4d1a] hover:text-[#0b0b0c]"
                  >
                    <span>
                      {activeStudy.liveUrl.includes('github.com')
                        ? 'View Repository'
                        : 'Launch Live Project'}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                  <span className="font-mono-tech text-xs text-[#a3a3ad]">
                    {new URL(activeStudy.liveUrl).host}
                  </span>
                </div>
              ) : (
                <span />
              )}

              {total > 1 && (
                <div className="flex items-center gap-2 font-mono-tech text-xs">
                  <span className="tabular-nums text-[#c4c4cc]">
                    {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous Case Study"
                    className="grid h-11 w-11 place-items-center border border-white/20 bg-[#121215] text-[#f2efe9] transition-colors hover:border-[#ff4d1a] hover:text-[#ff4d1a]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next Case Study"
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

export default function ExperienceSection() {
  return (
    <section id="work" className="relative scroll-mt-24 py-16 md:py-24">
      <SectionDivider />
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        <div className="mb-10">
          <EyebrowReveal className="mb-3 inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#a3a3ad]">
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#ff4d1a]" />
            <span>03 · Career Ledger</span>
          </EyebrowReveal>
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.6rem)] font-semibold uppercase leading-[1.1] tracking-[0.02em] text-[#f2efe9]">
            <MaskedRevealLine>
              Experience
              <span
                aria-hidden="true"
                className="ml-2 inline-block h-[0.17em] w-[0.17em] bg-[#ff4d1a] align-baseline"
              />
            </MaskedRevealLine>
          </h2>
        </div>
        <ExperienceList />
      </div>
    </section>
  );
}
