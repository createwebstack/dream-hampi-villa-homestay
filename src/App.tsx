/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { SectionId } from './types/navigation';
import { propertyConfig } from './config/propertyConfig';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';

const SECTION_ORDER: SectionId[] = [
  'home',
  'about',
  'rooms',
  'amenities',
  'explore',
  'gallery',
  'contact',
  'book-your-stay',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [preselectedRoom, setPreselectedRoom] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.title = `${propertyConfig.brand.fullName} | Peaceful Stay in Hampi, Karnataka`;
  }, []);

  // Scrollspy tracking active section along the single long-scroll homepage
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current: SectionId = 'home';

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((sectionId: SectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBookStay = useCallback(
    (roomName?: string) => {
      const externalUrl = propertyConfig.booking.externalBookingUrl.trim();
      if (externalUrl) {
        window.location.assign(externalUrl);
        return;
      }
      if (roomName) {
        setPreselectedRoom(roomName);
      }
      scrollToSection('book-your-stay');
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#222222] overflow-x-clip">
        <Navbar
          activeSection={activeSection}
          onScrollToSection={scrollToSection}
          onBookClick={() => handleBookStay()}
        />

        <main className="flex-1">
          <HomePage
            onScrollToSection={scrollToSection}
            onBookStay={handleBookStay}
            preselectedRoom={preselectedRoom}
          />
        </main>

        <Footer
          onScrollToSection={scrollToSection}
          onBookClick={() => handleBookStay()}
        />
      </div>
    </MotionConfig>
  );
}
