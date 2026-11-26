'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownToLine, Mail, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';
import { HERO_DATA } from '../data/portfolioData';
import { playTactileClick, toggleSound, isSoundEnabled } from '../hooks/useSound';

export const NAV_LINKS = [
  { label: 'Work', href: '#field-notes' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#work' },
  { label: 'Sketchbook', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onNav }: { onNav: (href: string) => void }) {
  const [active, setActive] = useState('');
  const [soundOn, setSoundOn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLButtonElement>(null);

  const reduceMotion = useReducedMotion();
  const s = HERO_DATA.socials;

  useEffect(() => {
    setSoundOn(isSoundEnabled());
  }, []);

  // Scroll-spy: synchronize active nav item with the section currently in view
  useEffect(() => {
    const computeActiveSection = () => {
      if (window.scrollY < 220) {
        setActive('');
        return;
      }

      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 120) {
        setActive('#contact');
        return;
      }

      const triggerLine = window.innerHeight * 0.35;
      let current = '';

      for (const link of NAV_LINKS) {
        const id = link.href.slice(1);
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          current = link.href;
        }
      }
      setActive(current);
    };

    computeActiveSection();
    window.addEventListener('scroll', computeActiveSection, { passive: true });
    window.addEventListener('resize', computeActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', computeActiveSection);
      window.removeEventListener('resize', computeActiveSection);
    };
  }, []);

  // Keyboard Escape handling & focus management for mobile drawer
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const timer = setTimeout(() => {
      firstMobileLinkRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#0b0b0c]/92 backdrop-blur-md">
      {/* Main Architectural Nav Row */}
      <div className="border-b border-white/[0.10]">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-4 py-2 md:px-8 md:py-2.5">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              playTactileClick('click');
              onNav('#home');
            }}
            aria-label="Scroll to top"
            className="inline-flex min-h-[44px] items-center gap-3 text-left transition-opacity hover:opacity-85 lg:min-h-[36px]"
          >
            <span className="inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[-0.02em] text-[#f2efe9] sm:text-base">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-[#ff4d1a]" />
              <span>{HERO_DATA.name}</span>
            </span>
          </button>

          {/* Uppercase Mono Navigation (md and up) */}
          <LayoutGroup id="primary-nav">
            <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((l) => {
                const isActive = active === l.href;
                return (
                  <button
                    key={l.href}
                    type="button"
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => {
                      playTactileClick('thock');
                      setActive(l.href);
                      onNav(l.href);
                    }}
                    className={`relative min-h-[44px] px-3 py-2 font-mono-tech text-[11.5px] font-medium uppercase tracking-[0.12em] transition-colors lg:min-h-[36px] ${
                      isActive ? 'text-[#f2efe9]' : 'text-[#b4b4bc] hover:text-[#f2efe9]'
                    }`}
                  >
                    {l.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        aria-hidden="true"
                        initial={reduceMotion ? false : { opacity: 0, scaleX: 0.6 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', duration: 0.3, bounce: 0 }
                        }
                        className="absolute inset-x-3 bottom-1 h-[2px] bg-[#ff4d1a]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </LayoutGroup>

          {/* Right Utility Cluster & Mobile Drawer Toggle */}
          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href={s.resume}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Résumé PDF"
              onClick={() => playTactileClick('click')}
              className="hidden min-h-[44px] items-center gap-1.5 border border-white/20 px-3 py-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f2efe9] transition-colors hover:border-[#ff4d1a] hover:text-[#ff4d1a] sm:inline-flex lg:min-h-[36px]"
            >
              <span>Résumé</span>
              <ArrowDownToLine className="h-3.5 w-3.5 shrink-0" />
            </a>

            <button
              type="button"
              onClick={() => {
                const next = toggleSound();
                setSoundOn(next);
              }}
              aria-label={soundOn ? 'Mute sound' : 'Enable sound'}
              aria-pressed={soundOn}
              title={soundOn ? 'Tactile WebAudio sound ON (click to mute)' : 'Sound is muted (click to enable)'}
              className="grid h-11 w-11 place-items-center border border-transparent text-[#b4b4bc] transition-colors hover:border-white/15 hover:bg-white/[0.04] hover:text-[#f2efe9] lg:h-9 lg:w-9"
            >
              {soundOn ? (
                <Volume2 className="h-4 w-4 text-[#ff4d1a]" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>

            {[
              { href: s.github, Icon: GithubIcon, label: 'GitHub' },
              { href: s.linkedin, Icon: LinkedinIcon, label: 'LinkedIn' },
              { href: `mailto:${s.email}`, Icon: Mail, label: 'Email' },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
                aria-label={label}
                onClick={() => playTactileClick('click')}
                className="hidden h-9 w-9 place-items-center border border-transparent text-[#b4b4bc] transition-colors hover:border-white/15 hover:bg-white/[0.04] hover:text-[#f2efe9] lg:grid"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}

            <button
              ref={menuBtnRef}
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => {
                playTactileClick('thock');
                setMobileMenuOpen((prev) => !prev);
              }}
              className="grid h-11 w-11 place-items-center border border-white/15 text-[#f2efe9] transition-colors hover:border-[#ff4d1a] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Sharp Collapsible Mobile Drawer (< md) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-b border-white/[0.10] bg-[#121215] px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((l, idx) => {
                const isActive = active === l.href;
                return (
                  <button
                    key={l.href}
                    ref={idx === 0 ? firstMobileLinkRef : undefined}
                    type="button"
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => {
                      playTactileClick('thock');
                      setActive(l.href);
                      setMobileMenuOpen(false);
                      onNav(l.href);
                    }}
                    className={`flex min-h-[46px] w-full items-center justify-between px-3.5 py-2.5 text-left font-mono-tech text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'border-l-2 border-[#ff4d1a] bg-white/[0.06] text-[#f2efe9]'
                        : 'text-[#b4b4bc] hover:bg-white/[0.04] hover:text-[#f2efe9]'
                    }`}
                  >
                    <span>{l.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 bg-[#ff4d1a]" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-3">
              {[
                { href: s.resume, Icon: ArrowDownToLine, label: 'Résumé' },
                { href: s.github, Icon: GithubIcon, label: 'GitHub' },
                { href: s.linkedin, Icon: LinkedinIcon, label: 'LinkedIn' },
                { href: `mailto:${s.email}`, Icon: Mail, label: 'Email' },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
                  aria-label={label}
                  onClick={() => {
                    playTactileClick('click');
                    setMobileMenuOpen(false);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 px-2 py-2 font-mono-tech text-xs font-medium uppercase tracking-[0.1em] text-[#b4b4bc] hover:text-[#ff4d1a]"
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export { InstagramIcon };
