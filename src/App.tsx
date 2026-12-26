/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { CAMPUS_GALLERY } from './config/school';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { AdmissionsBannerSection } from './components/AdmissionsBannerSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PhotoLightbox } from './components/PhotoLightbox';

export default function App() {
  const contactCtaRef = useRef<HTMLAnchorElement | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const handleNavigateContact = useCallback(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      contactCtaRef.current?.focus({ preventScroll: true });
    }, 450);
  }, []);

  const handleOpenPhoto = useCallback((index: number) => {
    setActivePhotoIndex(index);
  }, []);

  const handleClosePhoto = useCallback(() => {
    setActivePhotoIndex(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#15241C]">
      <Navbar onNavigateContact={handleNavigateContact} />
      <main className="flex-1">
        <HeroSection
          onNavigateContact={handleNavigateContact}
          onOpenPhoto={handleOpenPhoto}
        />
        <AboutSection onOpenPhoto={handleOpenPhoto} />
        <WhyChooseSection
          onNavigateContact={handleNavigateContact}
          onOpenPhoto={handleOpenPhoto}
        />
        <AdmissionsBannerSection onNavigateContact={handleNavigateContact} />
        <ContactSection ctaButtonRef={contactCtaRef} />
      </main>
      <Footer onNavigateContact={handleNavigateContact} />
      <PhotoLightbox
        photos={CAMPUS_GALLERY}
        activeIndex={activePhotoIndex}
        onClose={handleClosePhoto}
        onSelectIndex={setActivePhotoIndex}
      />
      <Analytics />
    </div>
  );
}
