'use client';

import { useRef, type ReactNode } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;

export function SectionDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const reduce = Boolean(useReducedMotion());

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px">
      <motion.div
        initial={reduce ? false : { transform: 'scaleX(0)' }}
        animate={reduce || isInView ? { transform: 'scaleX(1)' } : { transform: 'scaleX(0)' }}
        transition={reduce ? { duration: 0 } : { duration: 0.5, ease: EASE_OUT }}
        className="h-full w-full origin-left bg-white/[0.08]"
      />
    </div>
  );
}

export function EyebrowReveal({
  children,
  className = '',
  delay = 0.04,
  as = 'span',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'span' | 'div';
}) {
  const reduce = Boolean(useReducedMotion());
  const Component = as === 'div' ? motion.div : motion.span;

  return (
    <Component
      initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(6px)' }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, amount: 'some' }}
      transition={reduce ? { duration: 0.18, ease: 'easeOut' } : { duration: 0.24, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </Component>
  );
}

export function MaskedRevealLine({
  children,
  className = '',
  delay = 0.05,
  inline = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  inline?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const reduce = Boolean(useReducedMotion());

  return (
    <span
      ref={ref}
      className={`${inline ? 'inline-block' : 'block'} overflow-hidden pb-[0.12em] -mb-[0.12em] ${className}`}
    >
      <motion.span
        initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(105%)' }}
        animate={
          isInView
            ? reduce
              ? { opacity: 1 }
              : { opacity: 1, transform: 'translateY(0%)' }
            : reduce
              ? { opacity: 0 }
              : { opacity: 0, transform: 'translateY(105%)' }
        }
        transition={reduce ? { duration: 0.2, ease: 'easeOut' } : { duration: 0.46, delay, ease: EASE_OUT }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function SubtitleReveal({
  children,
  className = '',
  delay = 0.1,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = Boolean(useReducedMotion());

  return (
    <motion.p
      initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(8px)' }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, amount: 'some' }}
      transition={reduce ? { duration: 0.2, ease: 'easeOut' } : { duration: 0.32, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.p>
  );
}

export function ScrollTextReveal({
  children,
  className = '',
  delay = 0,
  distance = 8,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });
  const reduce = Boolean(useReducedMotion());

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, transform: `translateY(${distance}px)` }}
        animate={
          isInView
            ? reduce
              ? { opacity: 1 }
              : { opacity: 1, transform: 'translateY(0px)' }
            : reduce
              ? { opacity: 0 }
              : { opacity: 0, transform: `translateY(${distance}px)` }
        }
        transition={reduce ? { duration: 0.18, ease: 'easeOut' } : { duration: 0.32, delay, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function BlurDissolvePanel({
  panelKey,
  children,
  className = '',
}: {
  panelKey: string | number;
  children: ReactNode;
  className?: string;
}) {
  const reduce = Boolean(useReducedMotion());

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={panelKey}
        initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(6px)', filter: 'blur(2px)' }}
        animate={
          reduce
            ? { opacity: 1, transition: { duration: 0.14, ease: 'easeOut' } }
            : {
                opacity: 1,
                transform: 'translateY(0px)',
                filter: 'blur(0px)',
                transition: { duration: 0.22, ease: EASE_OUT },
              }
        }
        exit={
          reduce
            ? { opacity: 0, transition: { duration: 0.14, ease: 'easeOut' } }
            : {
                opacity: 0,
                transform: 'translateY(-4px)',
                filter: 'blur(2px)',
                transition: { duration: 0.13, ease: EASE_OUT },
              }
        }
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
