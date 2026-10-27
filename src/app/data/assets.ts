// Centralized asset mapping for the Bharti & Bhavik Wedding Website
// All image paths and data in one place for easy updates

// ─── Decorative Assets (optimized WebP in /bg-images/) ───
export const DECOR = {
  startImage: "/bg-images/start-image.webp",
  ornateFrame: "/bg-images/004-bc47cf5328f4f236ae7aa362ef2da470.webp",
  envelope: "/bg-images/envelope.webp",
  envelopePaper: "/bg-images/002-e7c84432f8ccd7be34dc3a6bd9739fbd.webp",
  silverTray: "/bg-images/silver-tray.webp",
  tray: "/bg-images/tray.webp",
  trayButton: "/bg-images/tray-button.webp",
  seal: "/bg-images/stamp.webp",
  heart1: "/bg-images/heart1.webp",
  heartLocket: "/bg-images/heart-locket.webp",
  purpleHeart: "/bg-images/purple-heart.webp",
  lockKey: "/bg-images/lock-key.webp",
  musicDisc: "/bg-images/music-disc.webp",
  polaroid: "/bg-images/polaroid.webp",
  flower1: "/bg-images/flower1.webp",
  flower2: "/bg-images/flower2.webp",
  flower3: "/bg-images/flower3.webp",
  flower4: "/bg-images/flower4.webp",
  varmala1: "/bg-images/varmala1.webp",
  varmala2: "/bg-images/varmala2.webp",
  satinRibbon: "/bg-images/satin%20ribbon.webp",
  ring: "/bg-images/ring.webp",
  blackHoleShadow: "/bg-images/black-hole-shadow.webp",
  threePhotos: "/bg-images/3%20photos.webp",
  logo: "/bg-images/logo.webp",
} as const;

// ─── Timeline event icons (vector WebP) ───
export const ICONS = {
  baraat: "/bg-images/baarat-icon.webp",
  phere: "/bg-images/phere-icon.webp",
  varmala: "/bg-images/varmala-icon.webp",
  sangeet: "/bg-images/sangeet-icon.webp",
  dinner: "/bg-images/dinner-icon.webp",
  ring: "/bg-images/ring.webp",
} as const;

// ─── Numbered wedding photographs (optimized WebP) ───
export const photo = (n: number) => `/images/${n}.webp`;

// Total number of available couple photos
export const TOTAL_PHOTOS = 21;

// ─── Couple & Family Info ───
export const COUPLE = {
  bride: "Bharti",
  groom: "Bhavik",
  full: "Bharti & Bhavik",
  monogram: "B & B",
  brideFamily: "Anavadiya Family",
  groomFamily: "Vaviya Family",
} as const;

// ─── Venue (same for all events) ───
export const VENUE = {
  name: "Seven Eleven Club",
  address:
    "Seven Eleven Club, Kanakia Road, opposite Rahul International School, Kanakia Park, Mira Road East, Mira Bhayandar, Mumbai, Maharashtra 401107",
  mapsUrl:
    "https://maps.google.com/?q=Seven+Eleven+Club,+Kanakia+Road,+Mira+Road+East,+Mumbai",
} as const;

// ─── Event details & Timelines ───
export interface EventTimelineItem {
  id: string;
  time: string;
  title: string;
  description: string;
  icon: string;
}

export interface WeddingEvent {
  id: string;
  label: string;
  name: string;
  date: string;
  day: string;
  time: string;
  address: string;
  mapsUrl: string;
  tagline: string;
  bgPhoto: string;
  timeline: readonly EventTimelineItem[];
}

export const EVENTS: Record<string, WeddingEvent> = {
  haldiCarnival: {
    id: "haldiCarnival",
    label: "Haldi & Carnival",
    name: "HALDI & CARNIVAL",
    date: "February 08, 2027",
    day: "Monday",
    time: "12 PM onwards",
    tagline: "A vibrant afternoon of golden turmeric blessings, carnival games, and sunshine laughter.",
    bgPhoto: photo(7),
    address: VENUE.address,
    mapsUrl: VENUE.mapsUrl,
    timeline: [
      {
        id: "haldi-welcome",
        time: "12:00 PM",
        title: "Carnival Welcome & High Tea",
        description: "Welcome coolers, carnival games, and festive treats as guests arrive.",
        icon: ICONS.dinner,
      },
      {
        id: "haldi-ceremony",
        time: "1:00 PM",
        title: "Phoolon Ki Haldi Ceremony",
        description: "Traditional turmeric ritual showered with fresh yellow marigold and rose petals.",
        icon: ICONS.varmala,
      },
      {
        id: "haldi-dance",
        time: "2:30 PM",
        title: "Dhol Beats & Festive Celebration",
        description: "Energetic dhol rhythms and music as families unite on the dance floor.",
        icon: ICONS.sangeet,
      },
      {
        id: "haldi-lunch",
        time: "3:30 PM",
        title: "Carnival Delicacies Feast",
        description: "A lavish spread of live chaat, delicacies, and afternoon refreshments.",
        icon: ICONS.dinner,
      },
    ],
  },
  garbaNight: {
    id: "garbaNight",
    label: "Garba Night",
    name: "GARBA NIGHT",
    date: "February 08, 2027",
    day: "Monday",
    time: "7 PM onwards",
    tagline: "Twirl under the stars to the rhythmic clatter of dandiya and traditional folk beats.",
    bgPhoto: photo(8),
    address: VENUE.address,
    mapsUrl: VENUE.mapsUrl,
    timeline: [
      {
        id: "garba-aarti",
        time: "7:00 PM",
        title: "Traditional Welcome & Aarti",
        description: "Auspicious traditional welcome and Maa Ambe Aarti to inaugurate the night.",
        icon: ICONS.phere,
      },
      {
        id: "garba-raas",
        time: "7:30 PM",
        title: "Dandiya & Raas Whirl Begins",
        description: "Pick up your dandiya sticks for concentric circles of high-energy Raas Garba.",
        icon: ICONS.sangeet,
      },
      {
        id: "garba-dinner",
        time: "9:30 PM",
        title: "Gujarati Royal Feast",
        description: "An authentic Gujarati banquet with traditional delicacies and festive sweets.",
        icon: ICONS.dinner,
      },
      {
        id: "garba-late-night",
        time: "11:00 PM",
        title: "Late Night Garba Beats",
        description: "Non-stop upbeat rhythm, fast footwork, and celebration until midnight.",
        icon: ICONS.ring,
      },
    ],
  },
  engagement: {
    id: "engagement",
    label: "Engagement",
    name: "ENGAGEMENT",
    date: "February 09, 2027",
    day: "Tuesday",
    time: "7 AM",
    tagline: "A sacred sunrise promise of eternal companionship, blessings, and rings.",
    bgPhoto: photo(3),
    address: VENUE.address,
    mapsUrl: VENUE.mapsUrl,
    timeline: [
      {
        id: "engagement-puja",
        time: "7:00 AM",
        title: "Manglik Puja & Auspicious Vidhi",
        description: "Sacred Vedic mantras and traditional ceremonies seeking blessings for the union.",
        icon: ICONS.phere,
      },
      {
        id: "engagement-exchange",
        time: "8:00 AM",
        title: "Exchange of Rings",
        description: "Bharti & Bhavik seal their promise of a lifetime surrounded by family love.",
        icon: ICONS.ring,
      },
      {
        id: "engagement-breakfast",
        time: "8:30 AM",
        title: "Celebratory Breakfast Banquet",
        description: "A sumptuous morning breakfast banquet and sharing of auspicious sweets.",
        icon: ICONS.dinner,
      },
    ],
  },
  sangeetNight: {
    id: "sangeetNight",
    label: "Sangeet Night",
    name: "SANGEET NIGHT",
    date: "February 09, 2027",
    day: "Tuesday",
    time: "7 PM onwards",
    tagline: "An electrifying night of glamorous performances, high spirits, and endless music.",
    bgPhoto: photo(12),
    address: VENUE.address,
    mapsUrl: VENUE.mapsUrl,
    timeline: [
      {
        id: "sangeet-welcome",
        time: "7:00 PM",
        title: "Red Carpet Welcome & Cocktails",
        description: "Glamorous arrivals, photo-ops, appetizers, and signature cocktails.",
        icon: ICONS.dinner,
      },
      {
        id: "sangeet-performances",
        time: "8:00 PM",
        title: "Family Dance Showcases & Couple Feature",
        description: "Choreographed spectacles by loved ones and a special duet by Bharti & Bhavik.",
        icon: ICONS.sangeet,
      },
      {
        id: "sangeet-dinner",
        time: "9:30 PM",
        title: "Gala Dinner Buffet",
        description: "A lavish culinary spread featuring world cuisines and decadent desserts.",
        icon: ICONS.dinner,
      },
      {
        id: "sangeet-dj",
        time: "10:30 PM",
        title: "DJ & Dance Floor Celebration",
        description: "The DJ turns up the volume as everyone hits the floor for an all-night party.",
        icon: ICONS.ring,
      },
    ],
  },
  wedding: {
    id: "wedding",
    label: "Auspicious Union",
    name: "WEDDING",
    date: "February 10, 2027",
    day: "Wednesday",
    time: "4 PM",
    tagline: "Two souls, two families, bound together for seven lifetimes by sacred vows.",
    bgPhoto: photo(1),
    address: VENUE.address,
    mapsUrl: VENUE.mapsUrl,
    timeline: [
      {
        id: "wedding-baraat-assembly",
        time: "4:00 PM",
        title: "Baraat Assembly",
        description: "The groom's side gathers in royal finery for the grand wedding procession.",
        icon: ICONS.baraat,
      },
      {
        id: "wedding-baraat-commences",
        time: "4:30 PM",
        title: "Baraat Commences",
        description: "Bhavik's grand procession moves with live brass band and dhol rhythms.",
        icon: ICONS.phere,
      },
      {
        id: "wedding-varmala",
        time: "6:00 PM",
        title: "Grand Varmala Ceremony",
        description: "The enchanting garland exchange under a cascade of floral blessings.",
        icon: ICONS.varmala,
      },
      {
        id: "wedding-pheres",
        time: "8:30 PM",
        title: "Sacred Pheres & Seven Vows",
        description: "Seven holy rounds around the sacred fire, sealing eternal promises.",
        icon: ICONS.phere,
      },
      {
        id: "wedding-dinner",
        time: "9:00 PM",
        title: "Royal Wedding Banquet",
        description: "A grand feast celebrating the newly married couple Bharti & Bhavik.",
        icon: ICONS.dinner,
      },
      {
        id: "wedding-vidaai",
        time: "11:30 PM",
        title: "Vidaai & New Beginnings",
        description: "Heartfelt tears, endless blessings, and stepping together into forever.",
        icon: ICONS.ring,
      },
    ],
  },
} as const;

// Helper: all events as an array for iteration
export const ALL_EVENTS = [
  EVENTS.haldiCarnival,
  EVENTS.garbaNight,
  EVENTS.engagement,
  EVENTS.sangeetNight,
  EVENTS.wedding,
] as const;

// ─── Song / Music ───
export const SONG = {
  title: "Those Eyes",
  artist: "New West",
  portraitMessage: "Hit play... our forever soundtrack begins here.",
} as const;

// ─── Timeline data ───
export const TIMELINE = [
  { id: "baraat-assembly",  time: "4:00 PM",  title: "Baraat Assembly",  side: "right" as const, icon: ICONS.baraat },
  { id: "baraat-commences", time: "4:30 PM",  title: "Baraat Commences", side: "left"  as const, icon: ICONS.phere },
  { id: "varmala",          time: "6:00 PM",  title: "Varmala",          side: "right" as const, icon: ICONS.varmala },
  { id: "sagan",            time: "8:30 PM",  title: "Sagan Ceremony",   side: "left"  as const, icon: ICONS.sangeet },
  { id: "party",            time: "9:00 PM",  title: "Let the party begin!", side: "right" as const, icon: ICONS.ring },
  { id: "cocktails",        time: "10:00 PM", title: "Don't be seen without a cocktail!", side: "left" as const, icon: ICONS.dinner },
  { id: "dance",            time: "10:30 PM", title: "Dance Performances", side: "right" as const, icon: ICONS.sangeet },
  { id: "revelries",        time: "11:00 PM", title: "Prepare for a long night of revelries!", side: "left" as const, icon: ICONS.ring },
] as const;

// ─── Dress code palette ───
export const PALETTE = [
  { hex: "#1a1a2e", label: "Dark Navy" },
  { hex: "#2d3a4a", label: "Blue Gray" },
  { hex: "#4a5568", label: "Slate" },
  { hex: "#6b7c5e", label: "Olive" },
  { hex: "#8b7355", label: "Warm Tan" },
  { hex: "#a0522d", label: "Sienna" },
  { hex: "#380116", label: "Burgundy" },
] as const;
