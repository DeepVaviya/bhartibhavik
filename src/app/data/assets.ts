// Centralized asset mapping for the Bharti & Bhavik Wedding Website
// All image paths and data in one place for easy updates

// ─── Decorative Assets (transparent PNGs in /bg-images/) ───
export const DECOR = {
  startImage: "/bg-images/start-image.jpg",
  ornateFrame: "/bg-images/004-bc47cf5328f4f236ae7aa362ef2da470.png",
  envelope: "/bg-images/envelope.png",
  envelopePaper: "/bg-images/002-e7c84432f8ccd7be34dc3a6bd9739fbd.png",
  silverTray: "/bg-images/silver-tray.png",
  tray: "/bg-images/tray.png",
  trayButton: "/bg-images/tray-button.png",
  seal: "/bg-images/seal.png",
  heart1: "/bg-images/heart1.png",
  heartLocket: "/bg-images/heart-locket.png",
  purpleHeart: "/bg-images/purple-heart.png",
  lockKey: "/bg-images/lock-key.png",
  musicDisc: "/bg-images/music-disc.png",
  polaroid: "/bg-images/polaroid.png",
  flower1: "/bg-images/flower1.png",
  flower2: "/bg-images/flower2.png",
  flower3: "/bg-images/flower3.png",
  flower4: "/bg-images/flower4.png",
  varmala1: "/bg-images/varmala1.png",
  varmala2: "/bg-images/varmala2.png",
  satinRibbon: "/bg-images/satin%20ribbon.png",
  ring: "/bg-images/ring.png",
  blackHoleShadow: "/bg-images/black-hole-shadow.png",
  threePhotos: "/bg-images/3%20photos.png",
} as const;

// ─── Timeline event icons ───
export const ICONS = {
  baraat: "/bg-images/baarat-icon.png",
  phere: "/bg-images/phere-icon.png",
  varmala: "/bg-images/varmala-icon.png",
  sangeet: "/bg-images/sangeet-icon.png",
  dinner: "/bg-images/dinner-icon.png",
  ring: "/bg-images/ring.png",
} as const;

// ─── Numbered wedding photographs ───
export const photo = (n: number) => `/images/${n}.jpeg`;

// ─── Couple & Family Info ───
export const COUPLE = {
  bride: "Bharti",
  groom: "Bhavik",
  full: "Bharti & Bhavik",
  monogram: "B & B",
  brideFamily: "Anavadiya Family",
  groomFamily: "Vaviya Family",
} as const;

// ─── Event details ───
export const EVENTS = {
  cocktail: {
    label: "Celebration",
    name: "COCKTAIL",
    date: "October 30, 2026",
    day: "Friday",
    time: "8 PM at Upper Hse by Tivoli",
    address:
      "Farm No.1, Sultanpur Estate, Mandi Rd, Westend DLF Chhatarpur Farms, DLF Farms, New Delhi - 110030",
    mapsUrl:
      "https://maps.google.com/?q=Farm+No.1,+Sultanpur+Estate,+Mandi+Rd,+Westend+DLF+Chhatarpur+Farms,+DLF+Farms,+New+Delhi+-+110030",
  },
  wedding: {
    label: "Auspicious Union",
    name: "WEDDING",
    date: "November 01, 2026",
    day: "Sunday",
    time: "6 PM at Sanskriti Greens",
    address: "Bandh Rd, Jaunapur, New Delhi 110030",
    mapsUrl:
      "https://maps.google.com/?q=Bandh+Rd,+Jaunapur,+New+Delhi+110030",
  },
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
