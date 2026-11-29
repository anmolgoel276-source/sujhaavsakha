// Candidate colour palettes for sujhaavsakha: light, soft, eye-soothing.
// (Pick one, then delete the others.)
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

export const PALETTES2: Record<"P1" | "P2" | "P3", Palette2> = {
  P1: { name: "Sandal & Sage", bg: "#F4EDE1", bgSoft: "#E6DCC8", primary: "#A8C3A0", accent: "#E8B4A0", highlight: "#F3D88E", text: "#4A4036", dark: "#3A322A" },
  P2: { name: "Powder Blue Chai", bg: "#E9F1F2", bgSoft: "#D3E2E6", primary: "#9DBAD5", accent: "#F2C6A0", highlight: "#F6E3A1", text: "#3E4A57", dark: "#2F3945" },
  P3: { name: "Rose Mitti", bg: "#F7ECE8", bgSoft: "#EBD8D0", primary: "#D9A5A0", accent: "#9FB8AD", highlight: "#EED9A4", text: "#5A4540", dark: "#45332F" },
};
