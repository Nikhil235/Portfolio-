'use client';

import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import Preloader, { shouldSkipPreloader } from './components/Preloader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PhilosophySection from './components/PhilosophySection';
import ExperienceSection, { FieldNotesGrid } from './components/ExperienceSection';
import GallerySection, { Footer } from './components/GallerySection';

export default function App() {
  const [loading, setLoading] = useState(() => !shouldSkipPreloader());

  const { scrollTo } = useLenis(!loading);
  const done = useCallback(() => setLoading(false), []);

  return (
    <div className="min-h-dvh overflow-x-clip bg-[#0b0b0c] text-[#f2efe9]">
      <AnimatePresence>{loading && <Preloader onDone={done} />}</AnimatePresence>
      <Navbar onNav={scrollTo} />
      <main>
        <HeroSection onNav={scrollTo} ready={!loading} />
        <FieldNotesGrid />
        <PhilosophySection />
        <ExperienceSection />
        <GallerySection />
      </main>
      <Footer />
    </div>
  );
}
