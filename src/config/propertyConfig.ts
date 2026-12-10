/**
 * CENTRAL PROPERTY CONFIGURATION
 * ---------------------------------------------------------------------------
 * All property photographs use genuine 2x/4x upscaled, denoised, and
 * color-enhanced assets in AVIF, WebP, and JPEG under /assets/optimized/
 * while preserving original files in /assets/originals/.
 */

export interface RoomPhotoItem {
  id: string;
  label: string;
  image: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  guestName: string;
  origin: string;
  stayContext: string;
  quote: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Rooms' | 'Villa' | 'Hampi' | 'Heritage';
  caption: string;
  image: string;
  aspectClass: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  bestTime: string;
  image: string;
  highlights: string[];
}

export const propertyConfig = {
  brand: {
    // Strictly rendered as pure typography (no logo images, icons, or symbols)
    fullName: 'DREAM HAMPI VILLA & HOMESTAY',
    shortName: 'DREAM HAMPI VILLA & HOMESTAY',
    region: 'Hampi, Karnataka, India',
    establishedNote: 'Villa & Homestay',
  },

  contact: {
    // Add verified contact details below before publishing live
    phoneDisplay: '',
    phoneHref: '',
    email: '',
    whatsappNumber: '916364067964', // 06364067964 formatted with India country code for wa.me
    whatsappDisplay: '06364067964',
    whatsappDefaultMessage:
      'Hello DREAM HAMPI VILLA & HOMESTAY, I would like to enquire about room availability and stay details.',
    addressLine1: '',
    addressLine2: 'Hampi, Karnataka, India',
    cityStatePin: '',
    checkInOutNote: 'To be confirmed upon stay enquiry',
    googleMapsEmbedUrl: '',
    googleMapsDirectionsUrl: 'https://maps.google.com/?q=Dream+Hampi+Villa+%26+Homestay,Hampi,Karnataka',
  },

  booking: {
    externalBookingUrl: '',
    enquiryEndpoint: '',
  },

  social: {
    instagram: '',
    facebook: '',
  },

  media: {
    // 4x upscaled authentic photos of DREAM HAMPI VILLA & HOMESTAY (2056px wide)
    roomTerracotta: '/assets/optimized/room_terracotta_4x.jpg',
    roomCharcoalBed: '/assets/optimized/room_charcoal_bed_4x.jpg',
    roomCeilingGlow: '/assets/optimized/room_ceiling_glow_4x.jpg',
    roomFamilyHall: '/assets/optimized/room_family_hall_4x.jpg',
    villaExterior: '/assets/optimized/villa_exterior_4x.jpg',
    buddhaStoneWall: '/assets/optimized/buddha_stone_wall_4x.jpg',
    balconySitout: '/assets/optimized/balcony_sitout_4x.jpg',
    // High-resolution iconic Hampi monuments & golden-hour hero landscape
    heroGoldenHour: '/src/assets/images/hero_hampi_golden_hour_1796882059442.jpg',
    hampiTankSunset: '/src/assets/images/royal_pushkarani_hampi_1796879134121.jpg',
    hampiVirupaksha: '/src/assets/images/virupaksha_temple_hampi_1796879134839.jpg',
    hampiTemple: '/assets/optimized/hampi_stone_chariot_4x.jpg',
    hampiSunset: '/src/assets/images/matanga_sunset_hampi_1796879135938.jpg',
  },

  // Rooms showcase configuration (supports continuous auto + manual scrolling)
  roomsSection: {
    heading: 'Our Rooms',
    subtitle: 'Spacious, Clean and Comfortable Rooms for a Perfect Stay',
    tariffNote: 'Room availability and stay tariffs are shared directly upon enquiry.',
    featured: {
      id: 'hero-villa-exterior',
      label: 'DREAM HAMPI VILLA & HOMESTAY',
      image: '/assets/optimized/villa_exterior_4x.jpg',
      alt: 'Exterior view of DREAM HAMPI VILLA & HOMESTAY surrounded by lush greenery in Hampi',
    } as RoomPhotoItem,
    items: [
      {
        id: 'room-view-1',
        label: 'Room 01',
        image: '/assets/optimized/room_terracotta_4x.jpg',
        alt: 'Bedroom with terracotta accent wall, twin and double bed at DREAM HAMPI VILLA & HOMESTAY',
      },
      {
        id: 'room-view-2',
        label: 'Room 02',
        image: '/assets/optimized/room_charcoal_bed_4x.jpg',
        alt: 'Queen bedroom with charcoal feature wall and bedside table at DREAM HAMPI VILLA & HOMESTAY',
      },
      {
        id: 'room-view-3',
        label: 'Room 03',
        image: '/assets/optimized/room_ceiling_glow_4x.jpg',
        alt: 'Bedroom with geometric wooden ceiling and warm cove lighting at DREAM HAMPI VILLA & HOMESTAY',
      },
      {
        id: 'room-view-4',
        label: 'Room 04',
        image: '/assets/optimized/room_family_hall_4x.jpg',
        alt: 'Spacious family room opening onto a balcony swing at DREAM HAMPI VILLA & HOMESTAY',
      },
    ] as RoomPhotoItem[],
  },

  testimonials: [] as TestimonialItem[],

  gallery: [
    {
      id: 'gal-room-ceiling',
      title: 'Guest Room — Ambient Ceiling Suite',
      category: 'Rooms',
      caption: 'Hand-crafted geometric wood ceiling lighting at DREAM HAMPI VILLA & HOMESTAY.',
      image: '/assets/optimized/room_ceiling_glow_4x.jpg',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gal-room-family',
      title: 'Spacious Family Room & Swing Sit-Out',
      category: 'Rooms',
      caption: 'Expansive family accommodation opening onto a sunlit balcony swing.',
      image: '/assets/optimized/room_family_hall_4x.jpg',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gal-villa-exterior',
      title: 'DREAM HAMPI VILLA & HOMESTAY Exterior',
      category: 'Villa',
      caption: 'Two-storey homestay facade surrounded by greenery in Hampi.',
      image: '/assets/optimized/villa_exterior_4x.jpg',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'gal-buddha-wall',
      title: 'Serene Stone Relief Feature Wall',
      category: 'Villa',
      caption: 'Tranquil carved relief wall welcoming guests inside DREAM HAMPI VILLA & HOMESTAY.',
      image: '/assets/optimized/buddha_stone_wall_4x.jpg',
      aspectClass: 'aspect-[4/3]',
    },
  ] as GalleryItem[],

  experiences: [
    {
      id: 'vijaya-vittala',
      index: '01',
      category: 'Heritage & Architecture',
      title: 'Vijaya Vittala & Stone Chariot',
      subtitle: '15th-century Vijayanagara stone mastery',
      description:
        'Walk beneath soaring carved mandapas, the iconic Stone Chariot, and musical granite pillars that have stood at the heart of the Vijayanagara Empire for centuries.',
      bestTime: '',
      image: '/assets/optimized/hampi_stone_chariot_4x.jpg',
      highlights: [
        'Iconic Stone Chariot courtyard',
        'Queen’s Bath & Lotus Mahal nearby',
        'Peaceful morning walks before midday sun',
      ],
    },
    {
      id: 'sacred-temples',
      index: '02',
      category: 'Ancient Temples',
      title: 'Virupaksha Temple & Sacred Bazaar',
      subtitle: 'A living sanctuary of ritual and stone',
      description:
        'Begin at dawn as temple bells echo across the ancient Hampi Bazaar colonnade. Experience one of India’s oldest continuously active temples beside the Tungabhadra River.',
      bestTime: '',
      image: '/src/assets/images/virupaksha_temple_hampi_1796879134839.jpg',
      highlights: [
        'Towering eastern Gopuram',
        'Riverside ghats & stone pavilions',
        'Hemakuta Hill temple cluster',
      ],
    },
    {
      id: 'pushkarani-sunset',
      index: '03',
      category: 'Sacred Water Architecture',
      title: 'Royal Pushkarani & Temple Mandapas',
      subtitle: 'Evening reflections in carved granite',
      description:
        'Witness twilight turn Hampi’s stepped temple tanks into quiet mirrors reflecting pillared pavilions and luminous evening skies.',
      bestTime: '',
      image: '/src/assets/images/royal_pushkarani_hampi_1796879134121.jpg',
      highlights: [
        'Stepped Vijayanagara stone tanks',
        'Mirror-still sunset reflections',
        'Serene architectural photography',
      ],
    },
    {
      id: 'boulder-sunsets',
      index: '04',
      category: 'Sunset Viewpoints',
      title: 'Matanga Hill & Tungabhadra Ridges',
      subtitle: 'Golden hour across a timeless boulder sea',
      description:
        'Climb weathered granite steps above the valley as warm amber sunlight transforms Hampi’s boulder hills, banana plantations, and river bends into quiet gold.',
      bestTime: '',
      image: '/src/assets/images/matanga_sunset_hampi_1796879135938.jpg',
      highlights: [
        '360° panoramic ridge vistas',
        'Achyutaraya Temple valley views',
        'Contemplative evening atmosphere',
      ],
    },
  ] as ExperienceItem[],

  replacementChecklist: [
    'Add verified street address, email, and voice phone number in src/config/propertyConfig.ts',
    'Paste your Google Maps iframe embed URL in propertyConfig.contact.googleMapsEmbedUrl',
    'Optionally add room tariffs, check-in/out timings, or externalBookingUrl in propertyConfig.ts',
    'Add Instagram/Facebook links in propertyConfig.social if applicable',
  ],
};
