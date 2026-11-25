'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'framer-motion';

type Off = NonNullable<Parameters<typeof useScroll>[0]>['offset'];
const DEFAULT_OFF: Off = ['start 90%', 'start 40%'];

function useProgress<T extends HTMLElement>(offset: Off = DEFAULT_OFF) {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return { ref, p: scrollYProgress };
}

export function useIsFinePointer(): boolean {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  return fine;
}

/* 1. SplitCharReveal: Editorial & Precision character-by-character masked entrance */
export function SplitCharReveal({
  text,
  ready = true,
  delayOffset = 0,
  stagger = 0.022,
  interactive = false,
  className = '',
}: {
  text: string;
  ready?: boolean;
  delayOffset?: number;
  stagger?: number;
  interactive?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const isFinePointer = useIsFinePointer();

  if (reduce) {
    return <span className={`inline-block ${className}`}>{text}</span>;
  }

  const words = text.split(' ');
  const allowInteractiveHover = interactive && isFinePointer;
  let runningCharIdx = 0;

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {words.map((word, wIdx) => {
        const chars = Array.from(word);
        const startIdx = runningCharIdx;
        runningCharIdx += chars.length + (wIdx < words.length - 1 ? 1 : 0);

        return (
          <span key={`${wIdx}-${word}`} aria-hidden="true" className="inline-block whitespace-nowrap">
            {chars.map((char, cIdx) => {
              const charIdx = startIdx + cIdx;
              return (
                <motion.span
                  key={`${charIdx}-${char}`}
                  whileHover={
                    allowInteractiveHover
                      ? {
                          y: -6,
                          transition: { type: 'spring', stiffness: 420, damping: 22 },
                        }
                      : undefined
                  }
                  className="inline-block align-baseline"
                >
                  <span className="inline-block overflow-hidden align-baseline">
                    <motion.span
                      initial={{ y: '115%', opacity: 0, rotateX: -22 }}
                      animate={
                        ready
                          ? { y: '0%', opacity: 1, rotateX: 0 }
                          : { y: '115%', opacity: 0, rotateX: -22 }
                      }
                      transition={{
                        duration: 0.72,
                        delay: ready ? delayOffset + charIdx * stagger : 0,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ transformOrigin: 'bottom center', willChange: 'transform, opacity' }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  </span>
                </motion.span>
              );
            })}
            {wIdx < words.length - 1 && <span>{'\u00A0'}</span>}
          </span>
        );
      })}
    </span>
  );
}

/* 2. useScrollVelocitySkew: Subtle velocity-driven optical skew synced with Lenis smooth scroll */
export function useScrollVelocitySkew(maxDeg = 1.2): MotionValue<number> {
  const reduce = useReducedMotion();
  const isFinePointer = useIsFinePointer();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 180,
    damping: 30,
    mass: 0.4,
  });
  const mappedSkew = useTransform(smoothVelocity, [-1800, 1800], [-maxDeg, maxDeg]);

  return useTransform(mappedSkew, (val) => (reduce || !isFinePointer ? 0 : val));
}

/* 3. MaskedLines: clean whole-line masked slide-up */
function MaskLine({
  p,
  i,
  n,
  children,
}: {
  p: MotionValue<number>;
  i: number;
  n: number;
  children: ReactNode;
}) {
  const s = (i / n) * 0.4;
  const end = Math.min(s + 0.6, 1);
  const y = useTransform(p, [s, end], ['115%', '0%']);
  const opacity = useTransform(p, [s, s + 0.15, end], [0, 0.7, 1]);

  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block"
        style={{ y, opacity, willChange: 'transform, opacity' }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function MaskedLines({
  lines,
  className = '',
  offset = DEFAULT_OFF,
}: {
  lines: ReactNode[];
  className?: string;
  offset?: Off;
}) {
  const { ref, p } = useProgress<HTMLHeadingElement>(offset);
  const reduce = useReducedMotion();

  return (
    <h2 ref={ref} className={className}>
      {lines.map((l, i) =>
        reduce ? (
          <span key={i} className="block">
            {l}
          </span>
        ) : (
          <MaskLine key={i} p={p} i={i} n={lines.length}>
            {l}
          </MaskLine>
        )
      )}
    </h2>
  );
}

/* 4. ParallaxFade: clean whole-block drift for paragraphs and card groups */
export function ParallaxFade({
  children,
  className = '',
  distance = 40,
  offset = ['start 95%', 'start 55%'],
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
  offset?: Off;
}) {
  const { ref, p } = useProgress<HTMLDivElement>(offset);
  const reduce = useReducedMotion();
  const y = useTransform(p, [0, 1], [distance, 0]);
  const opacity = useTransform(p, [0, 1], [0, 1]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce ? undefined : { y, opacity, willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
}

/* 5. CounterParallaxWatermark: smooth multi-plane ghost watermark */
export function CounterParallaxWatermark({
  text,
  progress,
  range = ['0%', '-35%'],
}: {
  text: string;
  progress: MotionValue<number>;
  range?: [string, string];
}) {
  const x = useTransform(progress, [0, 1], range);
  const opacity = useTransform(progress, [0, 0.5, 1], [0.03, 0.08, 0.03]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, opacity, willChange: 'transform' }}
      className="pointer-events-none select-none absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[14vw] font-black uppercase tracking-widest text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.15)]"
    >
      {text}
    </motion.div>
  );
}

/* 6. WordScrubHighlight: Apple/Linear-style scrubbed word-by-word scroll illumination */
function WordItem({
  p,
  start,
  end,
  word,
  accentColor,
  italic = false,
}: {
  p: MotionValue<number>;
  start: number;
  end: number;
  word: string;
  accentColor?: string;
  italic?: boolean;
}) {
  const opacity = useTransform(p, [start, end], [0.48, 1]);
  const y = useTransform(p, [start, end], [4, 0]);
  const isAccent = !!accentColor;

  return (
    <span className="relative inline-block">
      <motion.span
        style={{
          opacity,
          y,
          willChange: 'opacity, transform',
          color: isAccent ? accentColor : undefined,
        }}
        className={`inline-block ${isAccent ? 'font-semibold' : ''} ${italic ? 'italic font-serif-editorial tracking-normal' : ''}`}
      >
        {word}
      </motion.span>
    </span>
  );
}

export function WordScrubHighlight({
  text,
  accents = {},
  italics = [],
  className = '',
  offset = ['start 92%', 'end 68%'],
  as: Component = 'p',
}: {
  text: string;
  accents?: Record<string, string>;
  italics?: string[];
  className?: string;
  offset?: Off;
  as?: any;
}) {
  const { ref, p } = useProgress<HTMLElement>(offset);
  const reduce = useReducedMotion();

  const words = text.split(/\s+/).filter(Boolean);
  const total = words.length;

  if (reduce) {
    return (
      <Component className={className}>
        {words.map((w, i) => {
          const clean = w.replace(/[^a-zA-Z0-9-]/g, '');
          const accentColor = accents[clean] || accents[w];
          const isItalic = italics.includes(clean) || italics.includes(w);
          return (
            <span key={i}>
              <span
                className={`${accentColor ? 'font-semibold' : ''} ${isItalic ? 'italic font-serif-editorial' : ''}`}
                style={{ color: accentColor }}
              >
                {w}
              </span>
              {i < total - 1 ? ' ' : ''}
            </span>
          );
        })}
      </Component>
    );
  }

  return (
    <Component ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true" className="inline">
        {words.map((w, i) => {
          const clean = w.replace(/[^a-zA-Z0-9-]/g, '');
          const accentColor = accents[clean] || accents[w];
          const isItalic = italics.includes(clean) || italics.includes(w);
          const start = i / total;
          const end = Math.min(start + 1.2 / total, 1);
          return (
            <span key={i}>
              <WordItem
                p={p}
                start={start}
                end={end}
                word={w}
                accentColor={accentColor}
                italic={isItalic}
              />
              {i < total - 1 ? ' ' : ''}
            </span>
          );
        })}
      </span>
    </Component>
  );
}
