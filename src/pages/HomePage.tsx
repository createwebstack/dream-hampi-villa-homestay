import { PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react';
import {
  AirVent,
  ArrowRight,
  Bath,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Compass,
  Expand,
  ExternalLink,
  Fan,
  HeartHandshake,
  Home,
  Leaf,
  MapPin,
  MessageCircle,
  Play,
  Trees,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GalleryItem, propertyConfig, RoomPhotoItem } from '../config/propertyConfig';
import { SectionId } from '../types/navigation';
import { ImageReveal, Reveal } from '../components/ui/MotionPrimitives';
import { SafeImage } from '../components/ui/SafeImage';
import { BookingEnquiryForm } from '../components/booking/BookingEnquiryForm';

interface HomePageProps {
  onScrollToSection: (section: SectionId) => void;
  onBookStay: (roomName?: string) => void;
  preselectedRoom?: string;
}

const STAY_AMENITIES = [
  { icon: AirVent, label: 'Air Conditioning' },
  { icon: BedDouble, label: 'Clean Bedding' },
  { icon: Bath, label: 'Attached Bath' },
  { icon: Users, label: 'Family Rooms' },
  { icon: Fan, label: 'Ceiling Fan' },
  { icon: Coffee, label: 'Tea Kettle' },
  { icon: Trees, label: 'Balcony Sit-Out' },
  { icon: Compass, label: 'Hampi Access' },
];

export function HomePage({ onScrollToSection, onBookStay, preselectedRoom }: HomePageProps) {
  const prefersReduced = useReducedMotion() ?? false;

  // Sub-pixel non-stopping infinite marquee state for Our Rooms
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstSetRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const impulseVelocityRef = useRef(0);
  const draggingRef = useRef<{ active: boolean; startX: number; lastX: number; moved: boolean }>({
    active: false,
    startX: 0,
    lastX: 0,
    moved: false,
  });

  // Interactive amenity highlight
  const [activeAmenity, setActiveAmenity] = useState<string | null>(null);

  // Lightbox states
  const [activeRoomPhoto, setActiveRoomPhoto] = useState<RoomPhotoItem | null>(null);
  const [activeGalleryItem, setActiveGalleryItem] = useState<GalleryItem | null>(null);

  const slides = propertyConfig.roomsSection.items;
  const galleryItems = propertyConfig.gallery;

  const activeRoomIdx = activeRoomPhoto
    ? slides.findIndex((item) => item.id === activeRoomPhoto.id)
    : -1;

  const activeGalleryIdx = activeGalleryItem
    ? galleryItems.findIndex((item) => item.id === activeGalleryItem.id)
    : -1;

  // Non-stopping float-precision marquee loop (never pauses or stalls)
  useEffect(() => {
    if (prefersReduced) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 64) / 1000;
      lastTime = now;

      const setWidth = firstSetRef.current?.offsetWidth || 0;
      if (setWidth > 0 && trackRef.current) {
        if (!draggingRef.current.active) {
          const baseSpeed = 48; // smooth perpetual glide (px/sec)
          offsetRef.current += (baseSpeed + impulseVelocityRef.current) * dt;
          impulseVelocityRef.current *= Math.pow(0.06, dt);
          if (Math.abs(impulseVelocityRef.current) < 1) {
            impulseVelocityRef.current = 0;
          }
        }

        // Exact modulo wrap across [0, setWidth)
        offsetRef.current = ((offsetRef.current % setWidth) + setWidth) % setWidth;
        trackRef.current.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  const handleManualRoomScroll = (direction: 'prev' | 'next') => {
    impulseVelocityRef.current += direction === 'next' ? 680 : -680;
  };

  const handleTrackPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      moved: false,
    };
  };

  const handleTrackPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.lastX;
    if (Math.abs(e.clientX - draggingRef.current.startX) > 6) {
      draggingRef.current.moved = true;
    }
    draggingRef.current.lastX = e.clientX;
    offsetRef.current -= dx;
  };

  const handleTrackPointerUp = () => {
    draggingRef.current.active = false;
  };

  const showPrevRoom = () => {
    setActiveRoomPhoto(slides[activeRoomIdx <= 0 ? slides.length - 1 : activeRoomIdx - 1]);
  };

  const showNextRoom = () => {
    setActiveRoomPhoto(slides[activeRoomIdx >= slides.length - 1 ? 0 : activeRoomIdx + 1]);
  };

  const showPrevGallery = () => {
    if (galleryItems.length === 0) return;
    setActiveGalleryItem(
      galleryItems[activeGalleryIdx <= 0 ? galleryItems.length - 1 : activeGalleryIdx - 1]
    );
  };

  const showNextGallery = () => {
    if (galleryItems.length === 0) return;
    setActiveGalleryItem(
      galleryItems[activeGalleryIdx >= galleryItems.length - 1 ? 0 : activeGalleryIdx + 1]
    );
  };

  useEffect(() => {
    if (!activeRoomPhoto && !activeGalleryItem) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveRoomPhoto(null);
        setActiveGalleryItem(null);
      }
      if (e.key === 'ArrowLeft') {
        if (activeRoomPhoto) showPrevRoom();
        if (activeGalleryItem) showPrevGallery();
      }
      if (e.key === 'ArrowRight') {
        if (activeRoomPhoto) showNextRoom();
        if (activeGalleryItem) showNextGallery();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const googleMapsEmbedSrc =
    propertyConfig.contact.googleMapsEmbedUrl.trim() ||
    'https://maps.google.com/maps?q=Dream+Hampi+Villa+%26+Homestay,Hampi,Karnataka&t=&z=15&ie=UTF8&iwloc=&output=embed';

  return (
    <div>
      {/* =================================================================== */}
      {/* 1. HOME / CINEMATIC GOLDEN-HOUR HAMPI HERO                          */}
      {/* =================================================================== */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-28 pb-16 lg:pb-20 overflow-hidden bg-[#17261D]"
      >
        {/* Full-bleed golden-hour Hampi landscape with subtle cinematic entrance settle */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#1C3125] via-[#283B2A] to-[#4A3B28]"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0.72, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full will-change-transform"
          >
            <img
              src={propertyConfig.media.heroGoldenHour}
              alt="Golden-hour sunlight across Hampi granite boulder hills, palm groves, river mist, and a carved stone pavilion"
              loading="eager"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[66%_center] md:object-[60%_center] lg:object-center"
            />
          </motion.div>

          {/* Balanced left-side contrast scrim leaving right sunlit valley clear */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#111D16]/86 via-[#14231A]/54 lg:via-[#14231A]/36 to-transparent" />
          {/* Gentle top/bottom framing vignette for sticky navbar and section transition */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#101C15]/55 via-transparent to-[#101C15]/28" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs sm:text-sm uppercase text-[#E4CFA8] tracking-[0.22em] mb-3 drop-shadow-xs">
              Welcome To · {propertyConfig.brand.region}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] text-[#F8F5EF] leading-[1.08] font-normal text-balance drop-shadow-sm">
              {propertyConfig.brand.fullName}
            </h1>
            <p className="font-serif italic mt-4 text-lg sm:text-xl text-[#E8D7B5] leading-relaxed drop-shadow-xs">
              A peaceful stay. Beautiful memories in the heart of Hampi.
            </p>

            {/* Minimalist 3-Column Divider Feature Strip */}
            <div className="mt-8 grid grid-cols-3 divide-x divide-[#D8C5A5]/25 max-w-md border-y border-[#D8C5A5]/25 py-5">
              <div className="pr-3 flex flex-col items-center text-center">
                <span className="w-10 h-10 rounded-2xl border border-[#D8C5A5]/45 bg-[#192B21]/55 backdrop-blur-xs flex items-center justify-center text-[#E4CFA8] mb-2">
                  <Home className="w-4 h-4 stroke-[1.6]" />
                </span>
                <span className="text-xs text-[#F8F5EF]/95 leading-snug">
                  Comfortable Rooms
                </span>
              </div>

              <div className="px-3 flex flex-col items-center text-center">
                <span className="w-10 h-10 rounded-2xl border border-[#D8C5A5]/45 bg-[#192B21]/55 backdrop-blur-xs flex items-center justify-center text-[#E4CFA8] mb-2">
                  <Leaf className="w-4 h-4 stroke-[1.6]" />
                </span>
                <span className="text-xs text-[#F8F5EF]/95 leading-snug">
                  Peaceful Stay
                </span>
              </div>

              <div className="pl-3 flex flex-col items-center text-center">
                <span className="w-10 h-10 rounded-2xl border border-[#D8C5A5]/45 bg-[#192B21]/55 backdrop-blur-xs flex items-center justify-center text-[#E4CFA8] mb-2">
                  <HeartHandshake className="w-4 h-4 stroke-[1.6]" />
                </span>
                <span className="text-xs text-[#F8F5EF]/95 leading-snug">
                  Warm Hospitality
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                onClick={() => onBookStay()}
                whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#C89B54] via-[#E4C282] to-[#C89B54] text-[#122018] text-sm font-semibold tracking-wide hover:brightness-110 transition-all whitespace-nowrap shadow-[0_12px_28px_-8px_rgba(226,194,133,0.45)]"
              >
                <span>Book Your Stay</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => onScrollToSection('about')}
                whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-[#D8C5A5]/70 bg-[#15251C]/55 backdrop-blur-xs text-[#F8F5EF] text-sm font-medium tracking-wide hover:bg-[#D8C5A5]/15 hover:border-[#F8F5EF] transition-all whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 fill-current text-[#D4A95B]" />
                <span>Explore More</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. ABOUT OUR VILLA (Minimized & Photo Elevation Effects)            */}
      {/* =================================================================== */}
      <section id="about" className="scroll-mt-20 py-18 lg:py-24 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <Reveal>
                <p className="text-xs sm:text-sm font-bold text-[#9B7D48] tracking-[0.16em] uppercase">
                  About Our Villa · {propertyConfig.brand.region}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#233B2D] mt-2 leading-[1.12] text-balance">
                  Peaceful rest in the heart of Hampi
                </h2>
                <div className="w-14 h-px bg-[#B99A62] my-5" />
                <p className="text-base text-[#52524E] leading-[1.75] max-w-prose">
                  Nestled amidst Hampi’s tranquil granite hills, {propertyConfig.brand.fullName} offers spacious, spotless rooms and warm hospitality steps from living temples and scenic vistas.
                </p>

                <div className="mt-7 pt-5 border-t border-[#D8C5A5]/70 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onScrollToSection('rooms')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#233B2D] text-[#F8F5EF] text-sm font-medium hover:bg-[#192B21] transition-colors whitespace-nowrap"
                  >
                    <span>Explore Our Rooms</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onScrollToSection('explore')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#233B2D]/40 text-[#233B2D] text-sm font-medium hover:bg-[#EFE9DD] transition-colors whitespace-nowrap"
                  >
                    <span>Discover Hampi</span>
                  </button>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-7">
                <ImageReveal className="h-full min-h-[240px] lg:min-h-[340px] rounded-2xl border border-[#D8C5A5]/80 shadow-sm hover:border-[#B99A62] hover:shadow-[0_24px_48px_-12px_rgba(35,59,45,0.42)]">
                  <SafeImage
                    src={propertyConfig.media.villaExterior}
                    alt="Exterior view of DREAM HAMPI VILLA & HOMESTAY"
                    sizes="(max-width: 1024px) 60vw, 480px"
                    className="w-full h-full min-h-[240px] lg:min-h-[340px] transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </ImageReveal>
              </div>
              <div className="col-span-5">
                <ImageReveal
                  delay={0.08}
                  className="h-full min-h-[240px] lg:min-h-[340px] rounded-2xl border border-[#D8C5A5]/80 shadow-sm hover:border-[#B99A62] hover:shadow-[0_24px_48px_-12px_rgba(35,59,45,0.42)]"
                >
                  <SafeImage
                    src={propertyConfig.media.buddhaStoneWall}
                    alt="Serene stone wall relief inside DREAM HAMPI VILLA & HOMESTAY"
                    sizes="(max-width: 1024px) 40vw, 340px"
                    className="w-full h-full min-h-[240px] lg:min-h-[340px] transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </ImageReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. ROOMS & ACCOMMODATION (Unstoppable Infinite Loop + Photo Elevate) */}
      {/* =================================================================== */}
      <section
        id="rooms"
        className="scroll-mt-20 py-18 lg:py-24 bg-[#F3EDE2] border-y border-[#D8C5A5]/60 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="sm:max-w-2xl">
                <div className="flex items-center gap-4">
                  <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#233B2D] tracking-wide">
                    {propertyConfig.roomsSection.heading}
                  </h2>
                  <span className="hidden sm:inline-block w-14 h-px bg-[#B99A62]" aria-hidden="true" />
                </div>
                <p className="text-sm sm:text-base text-[#52524E] mt-2">
                  {propertyConfig.roomsSection.subtitle}
                </p>
              </div>

              {/* Two Interactive Manual Scroll Buttons */}
              <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto">
                <motion.button
                  type="button"
                  onClick={() => handleManualRoomScroll('prev')}
                  whileHover={prefersReduced ? undefined : { scale: 1.07 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.93 }}
                  aria-label="Scroll rooms backward"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#F8F5EF] border border-[#D8C5A5] text-[#233B2D] hover:bg-[#233B2D] hover:text-[#F8F5EF] hover:border-[#233B2D] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A62]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => handleManualRoomScroll('next')}
                  whileHover={prefersReduced ? undefined : { scale: 1.07 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.93 }}
                  aria-label="Scroll rooms forward"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#F8F5EF] border border-[#D8C5A5] text-[#233B2D] hover:bg-[#233B2D] hover:text-[#F8F5EF] hover:border-[#233B2D] transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A62]"
                >
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Unstoppable sub-pixel infinite marquee track */}
        <div
          className="relative mt-10 overflow-hidden select-none cursor-grab active:cursor-grabbing"
          onPointerDown={handleTrackPointerDown}
          onPointerMove={handleTrackPointerMove}
          onPointerUp={handleTrackPointerUp}
          onPointerCancel={handleTrackPointerUp}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-16 lg:w-28 z-10 bg-gradient-to-r from-[#F3EDE2] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 lg:w-28 z-10 bg-gradient-to-l from-[#F3EDE2] to-transparent"
          />

          <div
            ref={trackRef}
            className="flex w-max items-stretch py-4 will-change-transform"
          >
            {[0, 1, 2].map((copyIdx) => (
              <div
                key={copyIdx}
                ref={copyIdx === 0 ? firstSetRef : undefined}
                aria-hidden={copyIdx !== 0 ? true : undefined}
                className="flex items-stretch gap-5 pr-5 shrink-0"
              >
                {slides.map((room, roomIdx) => (
                  <motion.button
                    key={`${copyIdx}-${room.id}`}
                    type="button"
                    tabIndex={copyIdx !== 0 ? -1 : 0}
                    onClick={() => {
                      if (!draggingRef.current.moved) {
                        setActiveRoomPhoto(room);
                      }
                    }}
                    whileHover={prefersReduced ? undefined : { y: -8, scale: 1.02 }}
                    whileTap={prefersReduced ? undefined : { y: -3, scale: 0.985 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    aria-label={`Inspect ${room.label} photograph`}
                    className="group/card relative block w-[78vw] sm:w-[340px] lg:w-[380px] shrink-0 text-left overflow-hidden bg-[#F8F5EF] border border-[#D8C5A5] hover:border-[#B99A62] rounded-2xl shadow-sm hover:shadow-[0_22px_44px_-12px_rgba(35,59,45,0.42)] transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A62]"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <SafeImage
                        src={room.image}
                        alt={room.alt}
                        loading="eager"
                        sizes="(max-width: 640px) 78vw, 380px"
                        className="w-full h-full transition-transform duration-700 group-hover/card:scale-[1.05]"
                      />
                    </div>
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-xl bg-[#192B21]/75 backdrop-blur-xs text-[11px] font-medium tracking-wider text-[#F8F5EF] tabular-nums">
                      0{roomIdx + 1}
                    </span>
                    <span className="absolute bottom-3 right-3 w-9 h-9 rounded-2xl bg-[#F8F5EF]/90 text-[#233B2D] flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 shadow-xs">
                      <Expand className="w-4 h-4" />
                    </span>
                  </motion.button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. AMENITIES & SERVICES (Buttons with Radiant Under-Glow Effects)   */}
      {/* =================================================================== */}
      <section id="amenities" className="scroll-mt-20 py-18 lg:py-24 bg-[#F8F5EF]">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#233B2D] tracking-wide">
                Amenities &amp; Services
              </h2>
              <p className="text-sm sm:text-base text-[#52524E] mt-2">
                Everything you need for a relaxing stay
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6">
            {STAY_AMENITIES.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = activeAmenity === item.label;
              return (
                <Reveal key={item.label} delay={idx * 0.04}>
                  <div className="relative group">
                    {/* Radiant ambient under-glow underneath every button */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-2.5 inset-x-3 h-5 rounded-full blur-md transition-all duration-300 ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#C89B54]/75 via-[#E4C282] to-[#4E8E68]/75 opacity-100 scale-105'
                          : 'bg-gradient-to-r from-[#B99A62]/45 via-[#E2C285]/70 to-[#4E8E68]/45 opacity-60 group-hover:opacity-100 group-hover:scale-105'
                      }`}
                    />
                    <motion.button
                      type="button"
                      onClick={() =>
                        setActiveAmenity((prev) => (prev === item.label ? null : item.label))
                      }
                      whileHover={prefersReduced ? undefined : { y: -5, scale: 1.02 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      aria-pressed={isSelected}
                      className={`relative w-full flex flex-col items-center text-center p-5 sm:p-6 rounded-2xl border overflow-hidden transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A62] ${
                        isSelected
                          ? 'bg-[#233B2D] border-[#D4A95B] text-[#F8F5EF] shadow-[0_14px_30px_-8px_rgba(212,169,91,0.45)]'
                          : 'bg-[#EFE9DD]/85 border-[#D8C5A5] text-[#222222] hover:bg-[#233B2D] hover:border-[#D4A95B] hover:text-[#F8F5EF] hover:shadow-[0_14px_30px_-8px_rgba(185,154,98,0.45)]'
                      }`}
                    >
                      <span
                        className={`w-13 h-13 rounded-2xl flex items-center justify-center mb-3.5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                          isSelected
                            ? 'bg-[#D4A95B] text-[#14231A]'
                            : 'bg-[#F8F5EF] border border-[#D8C5A5]/80 text-[#233B2D] group-hover:bg-[#D4A95B] group-hover:text-[#14231A] group-hover:border-[#D4A95B]'
                        }`}
                      >
                        <Icon className="w-5 h-5 stroke-[1.8]" />
                      </span>
                      <span className="text-xs sm:text-sm font-medium leading-snug">
                        {item.label}
                      </span>
                    </motion.button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. EXPLORE HAMPI (Broad Headings & Elevating Heritage Photos)       */}
      {/* =================================================================== */}
      <section id="explore" className="scroll-mt-20 py-20 lg:py-28 bg-[#1C3125] text-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal>
            <div className="max-w-3xl pb-12 border-b border-[#D8C5A5]/20">
              <p className="text-sm sm:text-base font-bold text-[#B99A62] tracking-[0.22em] uppercase">
                Explore Hampi
              </p>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[3.35rem] text-[#F8F5EF] mt-2.5 leading-[1.12] tracking-wide text-balance">
                Iconic monuments &amp; timeless horizons nearby
              </h2>
              <p className="text-sm sm:text-base text-[#D8C5A5]/85 mt-4 leading-relaxed max-w-2xl">
                Step out from {propertyConfig.brand.fullName} into one of India’s most extraordinary UNESCO World Heritage landscapes—carved granite temples, stepped river tanks, and amber sunset ridges.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 space-y-16 lg:space-y-24">
            {propertyConfig.experiences.map((exp, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <div
                  key={exp.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                >
                  <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                    <ImageReveal className="aspect-[16/9] rounded-2xl border border-[#D8C5A5]/30 hover:border-[#D4A95B]/80 hover:shadow-[0_26px_52px_-12px_rgba(0,0,0,0.65)]">
                      <SafeImage
                        src={exp.image}
                        alt={exp.title}
                        sizes="(max-width: 1024px) 100vw, 720px"
                        className="w-full h-full transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </ImageReveal>
                  </div>

                  <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
                    <Reveal>
                      <div className="flex items-center gap-3 text-sm sm:text-base font-bold tracking-[0.16em] uppercase text-[#D4A95B]">
                        <span className="tabular-nums">{exp.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{exp.category}</span>
                      </div>
                      <h3 className="font-serif font-semibold text-3xl sm:text-4xl text-[#F8F5EF] mt-2.5 leading-tight tracking-wide">
                        {exp.title}
                      </h3>
                      <p className="font-serif italic text-lg text-[#D8C5A5]/85 mt-1">
                        {exp.subtitle}
                      </p>
                      <p className="text-sm sm:text-base text-[#F8F5EF]/85 mt-4 leading-relaxed">
                        {exp.description}
                      </p>

                      <ul className="mt-6 pt-5 border-t border-[#D8C5A5]/20 space-y-2.5 text-sm text-[#D8C5A5]/90">
                        {exp.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2.5">
                            <span className="w-7 h-7 rounded-xl bg-[#233B2D] border border-[#D8C5A5]/20 flex items-center justify-center shrink-0">
                              <Compass className="w-3.5 h-3.5 text-[#D4A95B]" />
                            </span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. PHOTO GALLERY (Broad Heading, 4 Elevating Property Photo Cards)  */}
      {/* =================================================================== */}
      <section id="gallery" className="scroll-mt-20 py-20 lg:py-28 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal>
            <div className="pb-10 border-b border-[#D8C5A5]">
              <p className="text-sm sm:text-base font-bold text-[#9B7D48] tracking-[0.22em] uppercase">
                Photo Gallery
              </p>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#233B2D] mt-2 tracking-wide text-balance">
                Inside {propertyConfig.brand.fullName}
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryItems.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <motion.article
                  whileHover={prefersReduced ? undefined : { y: -8, scale: 1.015 }}
                  whileTap={prefersReduced ? undefined : { y: -3, scale: 0.99 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="group bg-[#EFE9DD]/50 border border-[#D8C5A5] hover:border-[#B99A62] rounded-2xl overflow-hidden shadow-xs hover:shadow-[0_24px_48px_-12px_rgba(35,59,45,0.38)] transition-shadow duration-300 h-full will-change-transform"
                >
                  <button
                    type="button"
                    onClick={() => setActiveGalleryItem(item)}
                    className="w-full h-full flex flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A62]"
                  >
                    <div className={`relative overflow-hidden w-full ${item.aspectClass}`}>
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                        className="w-full h-full transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-end justify-end p-4">
                        <span className="w-10 h-10 rounded-2xl bg-[#F8F5EF]/90 text-[#233B2D] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Expand className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex-1">
                      <p className="text-[11px] font-medium text-[#9B7D48]">{item.category}</p>
                      <h3 className="font-serif text-xl text-[#233B2D] mt-1">{item.title}</h3>
                      <p className="text-xs text-[#52524E] mt-1.5 leading-relaxed">{item.caption}</p>
                    </div>
                  </button>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 7. LOCATION & CONTACT (No Photo, Broad Header, Expanded Google Map) */}
      {/* =================================================================== */}
      <section id="contact" className="scroll-mt-20 py-16 lg:py-22 bg-[#1C3125] text-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Dedicated Location & Contact */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <Reveal>
                <p className="text-sm sm:text-base font-bold text-[#D4A95B] tracking-[0.22em] uppercase">
                  Location &amp; Contact
                </p>
                <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#F8F5EF] mt-2.5 leading-tight tracking-wide">
                  {propertyConfig.brand.fullName}
                </h2>
                <div className="w-14 h-px bg-[#D4A95B] my-5" />

                <div className="space-y-5 text-sm text-[#D8C5A5]/90">
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-2xl bg-[#233B2D] border border-[#D8C5A5]/30 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#D4A95B]" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wider uppercase text-[#D4A95B]">
                        Address
                      </p>
                      <p className="mt-1 leading-relaxed text-[#F8F5EF]/90">
                        {propertyConfig.contact.addressLine1 ? (
                          <>
                            {propertyConfig.contact.addressLine1}
                            <br />
                          </>
                        ) : null}
                        {propertyConfig.contact.addressLine2}
                        {propertyConfig.contact.cityStatePin ? (
                          <>
                            <br />
                            {propertyConfig.contact.cityStatePin}
                          </>
                        ) : null}
                      </p>
                    </div>
                  </div>

                  {propertyConfig.contact.whatsappNumber && (
                    <div className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-2xl bg-[#233B2D] border border-[#D8C5A5]/30 flex items-center justify-center shrink-0">
                        <MessageCircle className="w-4 h-4 text-[#D4A95B]" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold tracking-wider uppercase text-[#D4A95B]">
                          WhatsApp
                        </p>
                        <a
                          href={`https://wa.me/${propertyConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                            propertyConfig.contact.whatsappDefaultMessage
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-block text-[#F8F5EF] hover:text-[#D4A95B] transition-colors tabular-nums"
                        >
                          {propertyConfig.contact.whatsappDisplay}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            </div>

            {/* Right: Enlarged, Longer Clickable Google Maps Redirect Panel */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <Reveal delay={0.08}>
                <h3 className="font-serif font-bold text-3xl text-[#F8F5EF] tracking-wide">
                  Our Location
                </h3>
                <p className="text-sm text-[#D8C5A5]/85 mt-1.5">
                  Click anywhere on the map below to open directions directly in Google Maps.
                </p>

                <div className="mt-5 relative rounded-2xl overflow-hidden border border-[#D4A95B]/50 bg-[#EFE9DD] shadow-xl group">
                  <iframe
                    title={`${propertyConfig.brand.fullName} Google Map`}
                    src={googleMapsEmbedSrc}
                    className="w-full h-72 sm:h-80 lg:h-[360px] border-0 pointer-events-none"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  {/* Clickable full-surface overlay redirecting straight to Google Maps */}
                  <a
                    href={propertyConfig.contact.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${propertyConfig.brand.fullName} in Google Maps`}
                    className="absolute inset-0 flex items-end justify-end p-4 bg-gradient-to-t from-[#122018]/70 via-transparent to-transparent transition-colors group-hover:from-[#122018]/80"
                  >
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#C89B54] via-[#E4C282] to-[#C89B54] text-[#14231A] text-xs sm:text-sm font-semibold shadow-lg group-hover:brightness-110 transition-all">
                      <MapPin className="w-4 h-4" />
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 8. BOOK YOUR STAY (Broad Header + Styled WhatsApp Form)             */}
      {/* =================================================================== */}
      <section id="book-your-stay" className="scroll-mt-20 py-20 lg:py-28 bg-[#EFE9DD]/55">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6 lg:pt-6">
              <Reveal>
                <p className="text-sm sm:text-base font-bold text-[#9B7D48] tracking-[0.22em] uppercase">
                  Book Your Stay
                </p>
                <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#233B2D] mt-2 leading-[1.1] tracking-wide text-balance">
                  Your Perfect Stay Awaits
                </h2>
                <div className="w-14 h-px bg-[#B99A62] my-5" />
                <p className="text-sm sm:text-base text-[#52524E] leading-relaxed max-w-md">
                  Select your check-in and check-out dates along with the number of guests. Submitting sends your complete enquiry directly to WhatsApp for fast confirmation.
                </p>

                <div className="pt-2 space-y-3 text-sm text-[#233B2D]">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-2xl bg-[#EFE9DD] border border-[#D8C5A5] flex items-center justify-center shrink-0">
                      <Home className="w-4 h-4 text-[#233B2D]" />
                    </span>
                    <span>Direct host response without middlemen</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-2xl bg-[#EFE9DD] border border-[#D8C5A5] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#233B2D]" />
                    </span>
                    <span>Convenient stay in {propertyConfig.brand.region}</span>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.06}>
                <BookingEnquiryForm preselectedRoom={preselectedRoom} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* LIGHTBOXES (Room & Gallery Full-Screen Inspection)                  */}
      {/* =================================================================== */}
      <AnimatePresence>
        {activeRoomPhoto && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#192B21]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeRoomPhoto.label}
          >
            <div className="flex items-center justify-between text-[#F8F5EF]">
              <div>
                <p className="text-xs text-[#D4A95B]">{propertyConfig.brand.fullName}</p>
                <h3 className="font-serif text-2xl mt-0.5">{activeRoomPhoto.label}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveRoomPhoto(null)}
                aria-label="Close room photo"
                className="w-11 h-11 rounded-2xl border border-[#D8C5A5]/40 text-[#F8F5EF] flex items-center justify-center hover:border-[#D4A95B] hover:text-[#D4A95B] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
              <button
                type="button"
                onClick={showPrevRoom}
                aria-label="Previous room photo"
                className="absolute left-0 sm:left-4 z-10 w-11 h-11 rounded-2xl bg-[#192B21]/80 border border-[#D8C5A5]/40 text-[#F8F5EF] flex items-center justify-center hover:border-[#D4A95B]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.img
                key={activeRoomPhoto.id}
                initial={prefersReduced ? false : { opacity: 0.4, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                src={activeRoomPhoto.image}
                alt={activeRoomPhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain rounded-2xl shadow-2xl"
              />

              <button
                type="button"
                onClick={showNextRoom}
                aria-label="Next room photo"
                className="absolute right-0 sm:right-4 z-10 w-11 h-11 rounded-2xl bg-[#192B21]/80 border border-[#D8C5A5]/40 text-[#F8F5EF] flex items-center justify-center hover:border-[#D4A95B]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#D8C5A5] border-t border-[#D8C5A5]/20 pt-4">
              <p>{activeRoomPhoto.alt}</p>
              <div className="flex items-center gap-4 shrink-0">
                <span className="tabular-nums">
                  {activeRoomIdx + 1} / {slides.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const label = activeRoomPhoto.label;
                    setActiveRoomPhoto(null);
                    onBookStay(label);
                  }}
                  className="px-5 py-2 rounded-full bg-[#D4A95B] text-[#14231A] font-semibold hover:bg-[#E4C282] transition-colors"
                >
                  Book This Stay
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeGalleryItem && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#192B21]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeGalleryItem.title}
          >
            <div className="flex items-center justify-between text-[#F8F5EF]">
              <div>
                <p className="text-xs text-[#D4A95B]">{activeGalleryItem.category}</p>
                <h3 className="font-serif text-2xl mt-0.5">{activeGalleryItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveGalleryItem(null)}
                aria-label="Close gallery lightbox"
                className="w-11 h-11 rounded-2xl border border-[#D8C5A5]/40 text-[#F8F5EF] flex items-center justify-center hover:border-[#D4A95B] hover:text-[#D4A95B] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
              {galleryItems.length > 1 && (
                <button
                  type="button"
                  onClick={showPrevGallery}
                  aria-label="Previous gallery image"
                  className="absolute left-0 sm:left-4 z-10 w-11 h-11 rounded-2xl bg-[#192B21]/80 border border-[#D8C5A5]/40 text-[#F8F5EF] flex items-center justify-center hover:border-[#D4A95B]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <motion.img
                key={activeGalleryItem.id}
                initial={prefersReduced ? false : { opacity: 0.4, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                src={activeGalleryItem.image}
                alt={activeGalleryItem.title}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain rounded-2xl shadow-2xl"
              />

              {galleryItems.length > 1 && (
                <button
                  type="button"
                  onClick={showNextGallery}
                  aria-label="Next gallery image"
                  className="absolute right-0 sm:right-4 z-10 w-11 h-11 rounded-2xl bg-[#192B21]/80 border border-[#D8C5A5]/40 text-[#F8F5EF] flex items-center justify-center hover:border-[#D4A95B]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#D8C5A5] border-t border-[#D8C5A5]/20 pt-4">
              <p>{activeGalleryItem.caption}</p>
              <p className="tabular-nums shrink-0">
                {activeGalleryIdx + 1} / {galleryItems.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
