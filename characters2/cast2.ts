// sujhaavsakha recurring cast + business owners. Every look is built from Person2.
// New owners for a reel = a new entry here (mix clothes, hair, props).
import type { Look2 } from "./Person2";
import type { Palette2 } from "../src2/palettes2";

const SKIN = { light: "#E8BE9A", wheat: "#E0B08C", medium: "#D9A47C", tan: "#C98F66", deep: "#A9714C" };
const HAIR = { black: "#2F2826", brown: "#4A3530", grey: "#B9B4B0", white: "#E4E1DC" };

export type CastEntry2 = { id: string; name: string; role: string; look: (p: Palette2) => Look2 };

export const CAST2: CastEntry2[] = [
  // ---------- Everyday people ----------
  { id: "dadaji", name: "Dadaji", role: "Old man / customer / elder", look: () => ({
    gender: "male", age: "old", skin: SKIN.tan, hair: HAIR.white, hairStyle: "bald", mustache: true, glasses: true,
    shirt: "#F6F0E2", fullSleeves: true, over: "#8F7A63", overType: "vest", lower: "dhoti", pants: "#FBF8F0", prop: "stick" }) },
  { id: "dadi", name: "Dadi", role: "Old lady / customer / elder", look: (p) => ({
    gender: "female", age: "old", skin: SKIN.medium, hair: HAIR.grey, hairStyle: "bun", glasses: true,
    shirt: "#E9D9C4", lower: "saree", pants: p.accent, scarf: p.accent }) },
  { id: "office-man", name: "Rohan", role: "Office-going man / young customer", look: (p) => ({
    gender: "male", skin: SKIN.wheat, hair: HAIR.black, hairStyle: "short",
    shirt: "#F4F7FB", fullSleeves: true, tie: p.primary, pants: "#5E6B7D", prop: "bag" }) },
  { id: "smart-woman", name: "Priya", role: "Smart working woman / entrepreneur", look: (p) => ({
    gender: "female", skin: SKIN.light, hair: HAIR.brown, hairStyle: "bob",
    shirt: "#FFFFFF", over: p.primary, overType: "blazer", pants: "#4F5566", prop: "phone" }) },
  { id: "college-girl", name: "Ananya", role: "Student / young customer", look: (p) => ({
    gender: "female", skin: SKIN.medium, hair: HAIR.black, hairStyle: "ponytail",
    shirt: p.accent, pants: "#5F7BA8", prop: "book" }) },
  { id: "kid-boy", name: "Chintu", role: "Kid (boy)", look: (p) => ({
    gender: "male", age: "kid", skin: SKIN.medium, hair: HAIR.black, hairStyle: "spiky",
    shirt: p.highlight, lower: "shorts", pants: p.primary, prop: "ball" }) },
  { id: "kid-girl", name: "Pinky", role: "Kid (girl)", look: (p) => ({
    gender: "female", age: "kid", skin: SKIN.wheat, hair: HAIR.black, hairStyle: "pigtails",
    shirt: "#FFFFFF", lower: "skirt", pants: p.accent, prop: "schoolbag" }) },

  // ---------- Business owners ----------
  { id: "chaiwala", name: "Ramesh", role: "Chai stall owner", look: (p) => ({
    gender: "male", skin: SKIN.medium, hair: HAIR.black, mustache: true, shirt: "#FBF5E9",
    over: p.accent, overType: "vest", pants: "#8A7462", scarf: "#D98C7A", prop: "kettle" }) },
  { id: "salon-owner", name: "Sunita", role: "Salon owner", look: (p) => ({
    gender: "female", skin: SKIN.wheat, hair: HAIR.brown, hairStyle: "bun", shirt: p.primary,
    over: "#8C8597", overType: "apron", pants: "#7A7486", prop: "scissors" }) },
  { id: "carwash", name: "Bunty", role: "Car wash owner", look: (p) => ({
    gender: "male", skin: SKIN.deep, hair: HAIR.black, headwear: "cap", headwearColor: p.accent,
    shirt: "#FFFFFF", over: p.primary, overType: "overalls", pants: p.primary, prop: "hose" }) },
  { id: "furniture", name: "Gupta ji", role: "Furniture showroom owner", look: (p) => ({
    gender: "male", skin: SKIN.wheat, hair: HAIR.black, hairStyle: "short", beard: true, glasses: true,
    shirt: "#F3EDE4", fullSleeves: true, over: "#8B6B4E", overType: "blazer", pants: "#5A4E45", prop: "tape" }) },
  { id: "chef", name: "Imran", role: "Restaurant owner / chef", look: (p) => ({
    gender: "male", skin: SKIN.tan, hair: HAIR.black, beard: true, headwear: "chef",
    shirt: "#FFFFFF", fullSleeves: true, over: p.accent, overType: "apron", pants: "#4D4A55", prop: "ladle" }) },
  { id: "cycle-shop", name: "Harpal", role: "Cycle shop mechanic", look: (p) => ({
    gender: "male", skin: SKIN.medium, hair: HAIR.black, mustache: true, headwear: "cap", headwearColor: "#7C8A99",
    shirt: p.highlight, over: "#6E7F94", overType: "overalls", pants: "#6E7F94", prop: "wrench" }) },
  { id: "bookstore", name: "Meera", role: "Book store owner", look: (p) => ({
    gender: "female", skin: SKIN.light, hair: HAIR.black, hairStyle: "long", glasses: true,
    shirt: "#FFFFFF", fullSleeves: true, over: p.primary, overType: "sweater", pants: "#6A5E73", prop: "book" }) },
];

export const castLook2 = (id: string, p: Palette2): Look2 => {
  const c = CAST2.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown cast id: ${id}`);
  return c.look(p);
};

// Back-compat for the earlier option sheets
export const CHAIWALA2 = (p: Palette2) => castLook2("chaiwala", p);
export const SALON_OWNER2 = (p: Palette2) => castLook2("salon-owner", p);
