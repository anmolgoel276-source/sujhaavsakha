// Candidate colour palettes for sujhaavsakha: light backgrounds + brighter, cheerful accents.
// All four are in use: see CATEGORY_PALETTE2 at the bottom.
export type Palette2 = {
  name: string;
  bg: string;        // main background (light)
  bgSoft: string;    // floor / cards
  primary: string;   // main clothing / shapes
  accent: string;    // secondary clothing / bubbles
  highlight: string; // caption highlight / small details
  text: string;      // caption text (soft dark, never pure black)
  dark: string;      // deepest tone
};

export const PALETTES2: Record<"P1" | "P2" | "P3" | "P4", Palette2> = {
  P1: { name: "Mango Lassi", bg: "#FFF4DC", bgSoft: "#FFE2A8", primary: "#4FB3A9", accent: "#FF8A5C", highlight: "#FFD23F", text: "#3D3355", dark: "#2E2640" },
  P2: { name: "Holi Pastel", bg: "#FDF0F5", bgSoft: "#F8D6E4", primary: "#7B9CFF", accent: "#FF6F91", highlight: "#FFC75F", text: "#3B3355", dark: "#2C2640" },
  P3: { name: "Nimbu Pani", bg: "#F1FAE9", bgSoft: "#D3EFBF", primary: "#3DBE8B", accent: "#FF9F45", highlight: "#FFE45E", text: "#2F4038", dark: "#22302A" },
  P4: { name: "Aasmaan", bg: "#EAF6FF", bgSoft: "#C9E8FF", primary: "#3FA7F5", accent: "#FF7A59", highlight: "#FFD84D", text: "#263A4F", dark: "#1C2B3B" },
};

// All 4 palettes are kept. Each episode uses the palette for its business category.
export type Category2 = "food" | "lifestyle" | "retail" | "services" | "education";

export const CATEGORY_PALETTE2: Record<Category2, keyof typeof PALETTES2> = {
  food: "P1",      // Mango Lassi  — chai stall, restaurant, sweet shop, juice centre
  lifestyle: "P2", // Holi Pastel  — salon, boutique, gift shop, tailor
  retail: "P3",    // Nimbu Pani   — cycle shop, book store, kirana, stationery
  services: "P4",  // Aasmaan      — car wash, furniture showroom, mobile repair, gym
  education: "P3", // Nimbu Pani   — tuition, coaching, teachers (chalkboard green)
};

export const paletteFor2 = (category: Category2): Palette2 => PALETTES2[CATEGORY_PALETTE2[category]];
