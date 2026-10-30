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
  direction: "/bg-images/direction.webp",
  topFlower: "/bg-images/top-flower.webp",
} as const;

// ─── Timeline event icons (vector WebP) ───
export const ICONS = {
  baraat: "/bg-images/baarat-o-clock.webp",
  haldi: "/bg-images/phool-ki-haldi.webp",
  guestArrival: "/bg-images/guest-arrival.webp",
  garba: "/bg-images/garba.webp",
  phere: "/bg-images/phere-icon.webp",
  varmala: "/bg-images/varmala-icon.webp",
  sangeet: "/bg-images/sangeet-icon.webp",
  dinner: "/bg-images/dinner-icon.webp",
  ring: "/bg-images/ring.webp",
} as const;

// ─── Numbered wedding photographs (optimized WebP) ───
export const photo = (n: number) => `/images/${n}.webp`;

// Total number of available couple photos
export const TOTAL_PHOTOS = 25;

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
    label: "Day 01 • Morning & Afternoon",
    name: "HALDI & CARNIVAL",
    date: "February 08, 2027",
    day: "Monday",
    time: "10:00 AM onwards",
    tagline: "A vibrant afternoon of golden turmeric blessings, carnival games, and sunshine laughter.",
    bgPhoto: photo(7),
    address: VENUE.address,
    mapsUrl: VENUE.mapsUrl,
    timeline: [
      {
        id: "d1-arrival",
        time: "10:00 AM",
        title: "Guest Arrival & Check-In",
        description: "Warm traditional welcome, check-in, and welcome refreshments as guests arrive.",
        icon: ICONS.guestArrival,
      },
      {
        id: "d1-haldi",
        time: "12:00 PM",
        title: "Phool Ki Haldi - petal party",
        description: "Auspicious turmeric ritual showered with fresh yellow marigold and rose petals.",
        icon: ICONS.haldi,
      },
      {
        id: "d1-carnival",
        time: "1:00 PM",
        title: "Carnival- The Masti Mania",
        description: "Fun carnival games, lively beats, cheerful stalls, and endless festive masti.",
        icon: ICONS.sangeet,
      },
      {
        id: "d1-lunch",
        time: "2:00 PM",
        title: "Lunch,laughs & Love",
        description: "A sumptuous celebratory feast filled with laughter, great food, and togetherness.",
        icon: ICONS.dinner,
      },
    ],
  },
  garbaNight: {
    id: "garbaNight",
    label: "Day 01 • Evening",
    name: "GARBA & GLITZ",
    date: "February 08, 2027",
    day: "Monday",
    time: "7:00 PM onwards",
    tagline: "Twirl under the stars in glamorous ethnic wear to traditional folk beats and dandiya raas.",
    bgPhoto: photo(8),
    address: VENUE.address,
    mapsUrl: VENUE.mapsUrl,
    timeline: [
      {
        id: "d1-garba",
        time: "7:00 PM",
        title: "Garba & Glitz",
        description: "Pick up your dandiya sticks for concentric circles of high-energy Raas Garba swirls.",
        icon: ICONS.garba,
      },
      {
        id: "d1-dinner",
        time: "8:00 PM",
        title: "Dinner Shinner",
        description: "An authentic royal dinner banquet to feast, celebrate, and relish together.",
        icon: ICONS.dinner,
      },
    ],
  },
  engagement: {
    id: "engagement",
    label: "Day 02 • Morning & Afternoon",
    name: "THE B&B LOVE STORY",
    date: "February 09, 2027",
    day: "Tuesday",
    time: "7:00 AM onwards",
    tagline: "The hard launch of Bharti & Bhavik's forever with ring exchange, luncheon, and traditional Mameru.",
    bgPhoto: photo(3),
    address: VENUE.address,
    mapsUrl: VENUE.mapsUrl,
    timeline: [
      {
        id: "d2-breakfast",
        time: "7:00 AM",
        title: "The breakfast club",
        description: "A delicious morning breakfast spread to kick off day two celebrations.",
        icon: ICONS.dinner,
      },
      {
        id: "d2-story",
        time: "8:00 AM",
        title: "The B&B love story 💍 // Hard launch: Bhavik & Bharti",
        description: "The official engagement & ring exchange — Bharti & Bhavik seal their love story with family blessings.",
        icon: ICONS.ring,
      },
      {
        id: "d2-lunch",
        time: "1:00 PM",
        title: "Lunch : Jamva no jalso",
        description: "An authentic and mouthwatering Gujarati feast — Jamva no jalso!",
        icon: ICONS.dinner,
      },
      {
        id: "d2-mameru",
        time: "2:00 PM",
        title: "Laad, Lagan & Mameru",
        description: "Traditional Mameru ceremony with heartfelt gifts and auspicious maternal blessings.",
        icon: ICONS.phere,
      },
    ],
  },
  sangeetNight: {
    id: "sangeetNight",
    label: "Day 02 • Evening",
    name: "FAMILY SANGEET",
    date: "February 09, 2027",
    day: "Tuesday",
    time: "7:00 PM onwards",
    tagline: "An electrifying night of spectacular family dance performances, naach gaana, awards & nominations!",
    bgPhoto: photo(12),
    address: VENUE.address,
    mapsUrl: VENUE.mapsUrl,
    timeline: [
      {
        id: "d2-sangeet",
        time: "7:00 PM",
        title: "Family Sangeet - Naach Gaana & Nominations",
        description: "Choreographed spectacles by loved ones, exciting family nominations, and non-stop dancing!",
        icon: ICONS.sangeet,
      },
      {
        id: "d2-dinner",
        time: "8:00 PM",
        title: "The Dinner edit",
        description: "A lavish dinner feast following the celebratory sangeet performances.",
        icon: ICONS.dinner,
      },
    ],
  },
  wedding: {
    id: "wedding",
    label: "Day 03 • The Auspicious Union",
    name: "THE WEDDING",
    date: "February 10, 2027",
    day: "Wednesday",
    time: "2:00 PM onwards",
    tagline: "Two souls, two families, bound together for seven lifetimes by sacred vows.",
    bgPhoto: photo(1),
    address: VENUE.address,
    mapsUrl: VENUE.mapsUrl,
    timeline: [
      {
        id: "d3-baraat-clock",
        time: "2:00 PM",
        title: "Baraat O'clock",
        description: "The groom's side gathers in royal finery as the wedding celebrations commence.",
        icon: ICONS.baraat,
      },
      {
        id: "d3-baraat-on",
        time: "3:00 PM",
        title: "Baraat mode: ON",
        description: "Bhavik's grand procession rolls with live brass band, energetic dhol, and vibrant dancing.",
        icon: ICONS.sangeet,
      },
      {
        id: "d3-varmala",
        time: "4:00 PM",
        title: "The Royal Varmala",
        description: "The enchanting garland exchange under a celestial cascade of floral blessings.",
        icon: ICONS.varmala,
      },
      {
        id: "d3-phera",
        time: "5:00 PM",
        title: "Phera",
        description: "Seven holy pheras around the sacred fire, taking vows of seven lifetimes together.",
        icon: ICONS.phere,
      },
      {
        id: "d3-dinner",
        time: "8:00 PM",
        title: "The Grand dinner",
        description: "A celebratory royal wedding banquet honoring the newly wedded couple Bharti & Bhavik.",
        icon: ICONS.dinner,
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

// ─── 3-Day Wedding Timeline Itinerary (Official Schedule) ───
export interface WeddingDayTimeline {
  id: string;
  dayNumber: string;
  date: string;
  dayName: string;
  title: string;
  events: readonly {
    id: string;
    time: string;
    title: string;
    icon: string;
    side: "left" | "right";
  }[];
}

export const WEDDING_DAYS: readonly WeddingDayTimeline[] = [
  {
    id: "feb-08",
    dayNumber: "Day 01",
    date: "08th Feb 2027",
    dayName: "Monday",
    title: "Haldi & Garba",
    events: [
      { id: "d1-arrival", time: "10:00 AM", title: "Guest Arrival & Check-In", side: "right", icon: ICONS.guestArrival },
      { id: "d1-haldi",   time: "12:00 PM", title: "Phool Ki Haldi - petal party", side: "left",  icon: ICONS.haldi },
      { id: "d1-carnival", time: "1:00 PM",  title: "Carnival- The Masti Mania", side: "right", icon: ICONS.sangeet },
      { id: "d1-lunch",   time: "2:00 PM",  title: "Lunch,laughs & Love", side: "left",  icon: ICONS.dinner },
      { id: "d1-garba",   time: "7:00 PM",  title: "Garba & Glitz", side: "right", icon: ICONS.garba },
      { id: "d1-dinner",  time: "8:00 PM",  title: "Dinner Shinner", side: "left",  icon: ICONS.dinner },
    ],
  },
  {
    id: "feb-09",
    dayNumber: "Day 02",
    date: "09th Feb 2027",
    dayName: "Tuesday",
    title: "Engagement & Sangeet",
    events: [
      { id: "d2-breakfast", time: "7:00 AM",  title: "The breakfast club", side: "right", icon: ICONS.dinner },
      { id: "d2-story",     time: "8:00 AM",  title: "The B&B love story 💍 // Hard launch: Bhavik & Bharti", side: "left",  icon: ICONS.ring },
      { id: "d2-lunch",     time: "1:00 PM",  title: "Lunch : Jamva no jalso", side: "right", icon: ICONS.dinner },
      { id: "d2-mameru",    time: "2:00 PM",  title: "Laad, Lagan & Mameru", side: "left",  icon: ICONS.phere },
      { id: "d2-sangeet",   time: "7:00 PM",  title: "Family Sangeet - Naach Gaana & Nominations", side: "right", icon: ICONS.sangeet },
      { id: "d2-dinner",    time: "8:00 PM",  title: "The Dinner edit", side: "left",  icon: ICONS.dinner },
    ],
  },
  {
    id: "feb-10",
    dayNumber: "Day 03",
    date: "10th Feb 2027",
    dayName: "Wednesday",
    title: "The Wedding Day",
    events: [
      { id: "d3-baraat-clock", time: "2:00 PM", title: "Baraat O'clock", side: "right", icon: ICONS.baraat },
      { id: "d3-baraat-on",    time: "3:00 PM", title: "Baraat mode: ON", side: "left",  icon: ICONS.sangeet },
      { id: "d3-varmala",     time: "4:00 PM", title: "The Royal Varmala", side: "right", icon: ICONS.varmala },
      { id: "d3-phera",       time: "5:00 PM", title: "Phera", side: "left",  icon: ICONS.phere },
      { id: "d3-dinner",      time: "8:00 PM", title: "The Grand dinner", side: "right", icon: ICONS.dinner },
    ],
  },
] as const;

// ─── Timeline data for main page (10th Feb 2027 - Wedding Day) ───
export const TIMELINE = [
  { id: "baraat-clock", time: "2:00 PM", title: "Baraat O'clock", side: "right" as const, icon: ICONS.baraat },
  { id: "baraat-on",    time: "3:00 PM", title: "Baraat mode: ON", side: "left"  as const, icon: ICONS.sangeet },
  { id: "varmala",      time: "4:00 PM", title: "The Royal Varmala", side: "right" as const, icon: ICONS.varmala },
  { id: "phera",        time: "5:00 PM", title: "Phera", side: "left"  as const, icon: ICONS.phere },
  { id: "dinner",       time: "8:00 PM", title: "The Grand dinner", side: "right" as const, icon: ICONS.dinner },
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
