// Candidate colour palettes for sujhaavsakha (pick one, then delete the others).
export type Palette2 = {
  name: string; bg: string; bgSoft: string; primary: string; accent: string;
  highlight: string; text: string; dark: string;
};

export const PALETTES2: Record<"P1" | "P2" | "P3", Palette2> = {
  P1: { name: "Chai Teal", bg: "#0F3D3E", bgSoft: "#FFF6E5", primary: "#1F7A7A", accent: "#D9653B", highlight: "#F2C14E", text: "#FFF6E5", dark: "#1A1A1A" },
  P2: { name: "Indigo Bazaar", bg: "#25275F", bgSoft: "#F4F1FF", primary: "#3D5AFE", accent: "#FF9F1C", highlight: "#2EC4B6", text: "#FDFFFC", dark: "#15162E" },
  P3: { name: "Hara Paisa", bg: "#1B4332", bgSoft: "#F8F1E5", primary: "#2D6A4F", accent: "#FF6B6B", highlight: "#B7E4C7", text: "#F8F1E5", dark: "#102A1F" },
};
