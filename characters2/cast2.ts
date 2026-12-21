// sujhaavsakha recurring cast + business owners. Every look is built from Person2.
// Bright, Indian clothing; each person has their own skin tone and colours (not tied to the palette).
// New owners for a reel = a new entry here (mix clothes, hair, props, age).
import type { Look2 } from "./Person2";
import type { Palette2 } from "../src2/palettes2";

export const SKIN2 = { fair: "#F2CDA8", wheat: "#E6B78E", medium: "#D49C6E", dusky: "#BC8156", deep: "#93603E" };
export const HAIR2 = { black: "#2A2220", brown: "#4E3428", grey: "#B9B4B0", white: "#ECE8E2" };

export type CastEntry2 = { id: string; name: string; role: string; look: (p: Palette2) => Look2 };

export const CAST2: CastEntry2[] = [
  // ---------- Everyday people ----------
  { id: "dadaji", name: "Dadaji", role: "Old man · kurta-dhoti, shawl", look: () => ({
    gender: "male", age: "old", skin: SKIN2.dusky, hair: HAIR2.white, hairStyle: "bald", mustache: true, glasses: true,
    shirt: "#FFF8EA", fullSleeves: true, longTop: true, scarf: "#B8323A", lower: "dhoti", pants: "#FFFDF7", prop: "stick" }) },
  { id: "dadi", name: "Dadi", role: "Old lady · silk saree, bangles", look: () => ({
    gender: "female", age: "old", skin: SKIN2.medium, hair: HAIR2.grey, hairStyle: "bun", glasses: true,
    shirt: "#F2B33D", lower: "saree", pants: "#D6336C", scarf: "#D6336C", border: "#F2B33D", bangles: "#E7B53C", prop: "jhola" }) },
  { id: "office-man", name: "Rohan", role: "Office-going man", look: () => ({
    gender: "male", skin: SKIN2.wheat, hair: HAIR2.black, hairStyle: "short",
    shirt: "#8EC5F0", fullSleeves: true, tie: "#C2185B", pants: "#2F4A7A", prop: "bag" }) },
  { id: "smart-woman", name: "Priya", role: "Smart working woman · kurti", look: () => ({
    gender: "female", skin: SKIN2.fair, hair: HAIR2.brown, hairStyle: "bob", jhumka: true,
    shirt: "#14A79D", fullSleeves: true, longTop: true, print: "buti", printColor: "#F7D774", pants: "#FFF6E8", prop: "none" }) },
  { id: "college-girl", name: "Ananya", role: "Student · kurti, dupatta", look: () => ({
    gender: "female", skin: SKIN2.medium, hair: HAIR2.black, hairStyle: "ponytail", jhumka: true, bangles: "#E64A7B",
    shirt: "#FFC93C", longTop: true, print: "dots", printColor: "#FFFFFF", dupatta: "#FF6F61", pants: "#3D6FB6", prop: "book" }) },
  { id: "kid-boy", name: "Chintu", role: "Kid (boy)", look: () => ({
    gender: "male", age: "kid", skin: SKIN2.dusky, hair: HAIR2.black, hairStyle: "spiky",
    shirt: "#FF8A3D", print: "stripes", printColor: "#FFE066", lower: "shorts", pants: "#2F6DB5", prop: "ball" }) },
  { id: "kid-girl", name: "Pinky", role: "Kid (girl) · frock", look: () => ({
    gender: "female", age: "kid", skin: SKIN2.wheat, hair: HAIR2.black, hairStyle: "pigtails",
    shirt: "#FF5C8A", print: "dots", printColor: "#FFFFFF", lower: "skirt", pants: "#FF5C8A", prop: "schoolbag" }) },

  // ---------- Business owners ----------
  { id: "chaiwala", name: "Ramesh", role: "Chai stall · vest, gamcha", look: () => ({
    gender: "male", skin: SKIN2.dusky, hair: HAIR2.black, mustache: true, shirt: "#FFF8EA",
    over: "#F28C28", overType: "vest", pants: "#7B5E48", scarf: "#D7263D", prop: "kettle" }) },
  { id: "salon-owner", name: "Sunita", role: "Salon · salwar-kameez", look: () => ({
    gender: "female", skin: SKIN2.wheat, hair: HAIR2.brown, hairStyle: "bun", jhumka: true, bangles: "#E7B53C",
    shirt: "#E83E8C", longTop: true, print: "buti", printColor: "#FFD166", dupatta: "#FFD166",
    over: "#5B4E6E", overType: "apron", pants: "#FFE3EE", prop: "scissors" }) },
  { id: "carwash", name: "Bunty", role: "Car wash · cap, overalls, gumboots", look: () => ({
    gender: "male", skin: SKIN2.deep, hair: HAIR2.black, headwear: "cap", headwearColor: "#E63946", stubble: true,
    shirt: "#FFD23F", over: "#2E86DE", overType: "overalls", pants: "#2E86DE", boots: "#2A2A33", patch: "BUNTY",
    shoulderCloth: "#F6A623", prop: "hose" }) },
  { id: "chhotu", name: "Chhotu", role: "Dhaaba boy · checked shirt, tray", look: () => ({
    gender: "male", age: "kid", skin: SKIN2.dusky, hair: HAIR2.black, hairStyle: "spiky",
    shirt: "#3FA7F5", print: "checks", printColor: "#FFFFFF", over: "#F3E9D2", overType: "apron", lower: "shorts", pants: "#5B4A3E",
    prop: "tray", leftProp: "pad" }) },
  { id: "furniture", name: "Gupta ji", role: "Furniture showroom · kurta, Nehru jacket", look: () => ({
    gender: "male", skin: SKIN2.wheat, hair: HAIR2.black, hairStyle: "short", mustache: true, glasses: true,
    shirt: "#FFFDF5", fullSleeves: true, longTop: true, over: "#8E2C48", overType: "vest", lower: "pants", pants: "#FFFDF5", prop: "tape" }) },
  { id: "chef", name: "Imran", role: "Restaurant · chef", look: () => ({
    gender: "male", skin: SKIN2.medium, hair: HAIR2.black, beard: true, headwear: "chef",
    shirt: "#FFFFFF", fullSleeves: true, over: "#E4572E", overType: "apron", pants: "#3E3A4F", prop: "ladle" }) },
  { id: "cycle-shop", name: "Harpal", role: "Cycle shop · turban", look: () => ({
    gender: "male", skin: SKIN2.wheat, hair: HAIR2.black, beard: true, headwear: "turban", headwearColor: "#F08A24",
    shirt: "#4FC3F7", over: "#56677D", overType: "overalls", pants: "#56677D", prop: "wrench" }) },
  { id: "bookstore", name: "Meera", role: "Book store · cotton saree", look: () => ({
    gender: "female", skin: SKIN2.medium, hair: HAIR2.black, hairStyle: "long", glasses: true, bangles: "#2E9E6E",
    shirt: "#FFC93C", lower: "saree", pants: "#2E9E6E", scarf: "#2E9E6E", border: "#FFC93C", prop: "book" }) },
  // ---------- Episode 3 (home tuition) ----------
  { id: "sangeeta", name: "Sangeeta ma'am", role: "Home tutor · cotton saree, glasses on a chain", look: () => ({
    gender: "female", age: "adult", skin: SKIN2.wheat, hair: "#3A2E2A", hairStyle: "bun", greyStreak: true, glasses: true, glassesChain: true, jhumka: true,
    shirt: "#E2A93B", lower: "saree", pants: "#2E7D5B", scarf: "#2E7D5B", border: "#E2A93B", prop: "chalk" }) },
  { id: "aarav", name: "Aarav", role: "Sangeeta ma'am's son (15) · coaching student", look: () => ({
    gender: "male", skin: SKIN2.wheat, hair: HAIR2.black, hairStyle: "short", glasses: true,
    shirt: "#3FA7F5", pants: "#2F3945", prop: "schoolbag" }) },
  { id: "riya", name: "Riya", role: "Student (12) · school uniform", look: () => ({
    gender: "female", age: "kid", skin: SKIN2.medium, hair: HAIR2.black, hairStyle: "pigtails",
    shirt: "#FFFFFF", lower: "skirt", pants: "#2F4A7A", prop: "book" }) },
  { id: "student-boy", name: "Chintu (uniform)", role: "Student · school uniform", look: () => ({
    gender: "male", age: "kid", skin: SKIN2.dusky, hair: HAIR2.black, hairStyle: "spiky",
    shirt: "#FFFFFF", lower: "shorts", pants: "#2F4A7A", prop: "none" }) },
  { id: "student-boy2", name: "Monu", role: "Student · uniform, specs", look: () => ({
    gender: "male", age: "kid", skin: SKIN2.wheat, hair: HAIR2.black, hairStyle: "short", glasses: true,
    shirt: "#FFFFFF", lower: "shorts", pants: "#2F4A7A", prop: "none" }) },
  { id: "student-girl2", name: "Tanu", role: "Student · uniform, ponytail", look: () => ({
    gender: "female", age: "kid", skin: SKIN2.dusky, hair: HAIR2.black, hairStyle: "ponytail",
    shirt: "#FFFFFF", lower: "skirt", pants: "#2F4A7A", prop: "none" }) },
  { id: "locksmith", name: "Chaabi wala", role: "Locksmith · street stall", look: () => ({
    gender: "male", age: "old", skin: SKIN2.dusky, hair: HAIR2.grey, hairStyle: "short", mustache: true,
    shirt: "#C9B8A0", fullSleeves: true, over: "#6B4F3A", overType: "vest", pants: "#5B5148", prop: "key" }) },
  // ---------- Episode 4 (highway dhaba · pratfall effect) ----------
  { id: "gupta-dhaba", name: "Gupta ji (dhaba)", role: "Dhaba owner (~58) · kurta-pyjama, checked gamcha", look: () => ({
    gender: "male", skin: SKIN2.medium, hair: HAIR2.grey, hairStyle: "short", greyStreak: true, mustache: true, stubble: true,
    shirt: "#F6EBD2", fullSleeves: true, longTop: true, over: "#7A4E2D", overType: "vest", lower: "pants", pants: "#FFF8EA",
    shoulderCloth: "#D7263D", prop: "ladle" }) },
  { id: "sonu", name: "Sonu", role: "Gupta ji's son (~24) · t-shirt, jeans", look: () => ({
    gender: "male", skin: SKIN2.medium, hair: HAIR2.black, hairStyle: "spiky", stubble: true,
    shirt: "#2EC4B6", print: "stripes", printColor: "#E9FFFB", pants: "#3D5A80", prop: "phone" }) },
  { id: "trucker", name: "Balwinder", role: "Truck driver · turban, checked shirt", look: () => ({
    gender: "male", skin: SKIN2.dusky, hair: HAIR2.black, beard: true, headwear: "turban", headwearColor: "#1F6FB2",
    shirt: "#E85D3A", print: "checks", printColor: "#FFD9A8", fullSleeves: true, pants: "#4A4A55", prop: "none" }) },  { id: "rahul-foodie", name: "Rahul", role: "Young reviewer · hoodie, specs, beard", look: () => ({
    gender: "male", skin: SKIN2.wheat, hair: HAIR2.black, hairStyle: "short", glasses: true, beard: true,
    shirt: "#FFFFFF", over: "#FF5E5B", overType: "sweater", fullSleeves: true, pants: "#2B4C7E", prop: "phone" }) },
  { id: "meenal", name: "Meenal", role: "Young woman · yellow kurti, jeans", look: () => ({
    gender: "female", skin: SKIN2.medium, hair: HAIR2.black, hairStyle: "long", jhumka: true, bangles: "#FF5E5B",
    shirt: "#FFD23F", longTop: true, print: "buti", printColor: "#FF5E5B", pants: "#3D6FB6", prop: "none" }) },
  { id: "family-papa", name: "Mr. Sethi", role: "Family man · green pathani suit", look: () => ({
    gender: "male", skin: SKIN2.fair, hair: HAIR2.black, hairStyle: "short", beard: true,
    shirt: "#2E9E6E", fullSleeves: true, longTop: true, pants: "#2E9E6E", prop: "none" }) },
  { id: "family-mummy", name: "Mrs. Sethi", role: "Family woman · pink saree", look: () => ({
    gender: "female", skin: SKIN2.fair, hair: HAIR2.brown, hairStyle: "bun", jhumka: true, bangles: "#FFD23F",
    shirt: "#FFD23F", lower: "saree", pants: "#FF4F8B", scarf: "#FF4F8B", border: "#FFD23F", prop: "none" }) },
  { id: "family-kid", name: "Bittu", role: "Kid · red t-shirt, shorts", look: () => ({
    gender: "male", age: "kid", skin: SKIN2.fair, hair: HAIR2.black, hairStyle: "short",
    shirt: "#E63946", print: "stripes", printColor: "#FFFFFF", lower: "shorts", pants: "#264653", prop: "ball" }) },
  { id: "biker", name: "Karan", role: "Biker · black jacket, cap back", look: () => ({
    gender: "male", skin: SKIN2.dusky, hair: HAIR2.black, headwear: "cap", headwearColor: "#7B2CBF", capBack: true, stubble: true,
    shirt: "#F1FAEE", over: "#22223B", overType: "blazer", fullSleeves: true, pants: "#457B9D", prop: "key" }) },
  { id: "aunty-traveller", name: "Kamla ji", role: "Older traveller · orange saree, specs", look: () => ({
    gender: "female", age: "old", skin: SKIN2.dusky, hair: HAIR2.grey, hairStyle: "bun", glasses: true, bangles: "#2E9E6E",
    shirt: "#2E9E6E", lower: "saree", pants: "#FF8C1A", scarf: "#FF8C1A", border: "#2E9E6E", prop: "jhola" }) },
  // ---- Episode 5 · Seema ki saree dukaan (all new) ----
  { id: "seema-saree", name: "Seema", role: "Saree shop owner (~40), Aminabad · maroon silk saree, gold border, measuring tape", look: () => ({
    gender: "female", age: "adult", skin: SKIN2.wheat, hair: HAIR2.black, hairStyle: "bun", jhumka: true, bangles: "#F2B705",
    shirt: "#F2B705", lower: "saree", pants: "#A1163A", scarf: "#A1163A", border: "#F2B705", prop: "tape" }) },
  { id: "seema-pati", name: "Rajesh (Seema's husband)", role: "Practical husband · checked shirt, specs, newspaper", look: () => ({
    gender: "male", skin: SKIN2.medium, hair: HAIR2.black, hairStyle: "short", mustache: true, glasses: true,
    shirt: "#7EC8E3", print: "checks", printColor: "#3D5A80", fullSleeves: true, pants: "#6B6F7A", prop: "newspaper" }) },
  { id: "cc-salesman", name: "Chandni Chowk salesman", role: "Big-shop salesman · white kurta, maroon Nehru jacket, tilak", look: () => ({
    gender: "male", skin: SKIN2.wheat, hair: HAIR2.black, hairStyle: "short", tilak: true, stubble: true,
    shirt: "#FFFFFF", fullSleeves: true, longTop: true, over: "#7B1E3A", overType: "vest", pants: "#FFF6E6", prop: "none" }) },
  { id: "mrs-kapoor", name: "Mrs. Kapoor", role: "Shocked customer · teal kurti, pink dupatta, glasses, handbag", look: () => ({
    gender: "female", skin: SKIN2.fair, hair: HAIR2.brown, hairStyle: "bob", glasses: true, bangles: "#FF6F91",
    shirt: "#1FB5A6", longTop: true, print: "dots", printColor: "#FFFFFF", dupatta: "#FF6F91", pants: "#FFF1F6", prop: "bag" }) },
  { id: "tanvi-bride", name: "Tanvi", role: "Bride-to-be · coral kurti, golden dupatta", look: () => ({
    gender: "female", skin: SKIN2.medium, hair: HAIR2.black, hairStyle: "long", jhumka: true, bangles: "#E63946",
    shirt: "#FF7F6E", longTop: true, print: "buti", printColor: "#FFE08A", dupatta: "#F2C14E", pants: "#FFF4E0", prop: "none" }) },
  { id: "bansal-mummy", name: "Mrs. Bansal", role: "Bride's mother · purple saree, green border", look: () => ({
    gender: "female", skin: SKIN2.dusky, hair: HAIR2.black, hairStyle: "bun", greyStreak: true, jhumka: true, bangles: "#2E9E6E",
    shirt: "#2E9E6E", lower: "saree", pants: "#7B2CBF", scarf: "#7B2CBF", border: "#2E9E6E", prop: "jhola" }) },
  { id: "pallavi-office", name: "Pallavi", role: "Young office-goer · lavender shirt, navy blazer, tote", look: () => ({
    gender: "female", skin: SKIN2.deep, hair: HAIR2.black, hairStyle: "ponytail", jhumka: true,
    shirt: "#C8B6FF", over: "#22336B", overType: "blazer", pants: "#22336B", prop: "bag" }) },
  { id: "nirmala-ji", name: "Nirmala ji", role: "Older regular · teal cotton saree, specs", look: () => ({
    gender: "female", age: "old", skin: SKIN2.medium, hair: HAIR2.white, hairStyle: "bun", glasses: true, bangles: "#FFD23F",
    shirt: "#FFD23F", lower: "saree", pants: "#0FA3B1", scarf: "#0FA3B1", border: "#FF6F91", prop: "none" }) },
  { id: "us-dealer", name: "Property dealer (America)", role: "Estate agent · grey suit, red tie, clipboard look", look: () => ({
    gender: "male", skin: SKIN2.fair, hair: HAIR2.brown, hairStyle: "short", glasses: true,
    shirt: "#FFFFFF", over: "#5A6478", overType: "blazer", tie: "#D7263D", pants: "#5A6478", prop: "book" }) },
  // ---------- Ep6 · Raju Hair Cutting Saloon (Kanpur) ----------
  { id: "raju-nai", name: "Raju", role: "Barber (~38), Govind Nagar Kanpur · teal shirt, white towel on shoulder, moustache, scissors", look: () => ({
    gender: "male", skin: SKIN2.dusky, hair: HAIR2.black, hairStyle: "short", mustache: true, watch: true,
    shirt: "#1FB5A6", shoulderCloth: "#FFFFFF", pants: "#4A4E69", prop: "scissors" }) },
  { id: "chhotu-saloon", name: "Chhotu", role: "Raju's teenage helper (drawn adult-proportioned, shorter) · yellow tee, blue shorts, spiky hair", look: () => ({
    gender: "male", skin: SKIN2.medium, hair: HAIR2.black, hairStyle: "spiky",
    shirt: "#FFC300", lower: "shorts", pants: "#3A86FF", prop: "none" }) },
  { id: "akhbaar-uncle", name: "Verma uncle", role: "Retired regular · white kurta, brown vest, specs, newspaper", look: () => ({
    gender: "male", age: "old", skin: SKIN2.wheat, hair: HAIR2.grey, hairStyle: "short", mustache: true, glasses: true,
    shirt: "#FFFFFF", fullSleeves: true, longTop: true, over: "#A0522D", overType: "vest", pants: "#FFFDF7", prop: "newspaper" }) },
  { id: "college-boy", name: "Bunty (college boy)", role: "College student · pink striped tee, jeans, phone", look: () => ({
    gender: "male", skin: SKIN2.fair, hair: HAIR2.black, hairStyle: "spiky", watch: true,
    shirt: "#FF4D6D", print: "stripes", printColor: "#FFFFFF", pants: "#3A6EA5", prop: "phone" }) },
  { id: "bike-bhaiya", name: "Bike wale bhaiya", role: "Impatient customer · purple checked shirt, stubble, bike key", look: () => ({
    gender: "male", skin: SKIN2.deep, hair: HAIR2.black, hairStyle: "short", stubble: true,
    shirt: "#7B2CBF", print: "checks", printColor: "#C77DFF", fullSleeves: true, pants: "#2B2D42", prop: "key" }) },
  { id: "sharma-papa", name: "Sharma ji", role: "Father with son · orange kurta, specs", look: () => ({
    gender: "male", skin: SKIN2.medium, hair: HAIR2.black, hairStyle: "short", glasses: true, mustache: true,
    shirt: "#FF8C1A", longTop: true, fullSleeves: true, pants: "#FFFDF7", prop: "none" }) },
  { id: "tiwari-ji", name: "Tiwari ji", role: "Customer in Raju's chair · sky-blue shirt, moustache", look: () => ({
    gender: "male", skin: SKIN2.wheat, hair: HAIR2.black, hairStyle: "short", mustache: true,
    shirt: "#48CAE4", pants: "#5C677D", prop: "none" }) },
  { id: "golu", name: "Golu", role: "Sharma ji's son (~7) · green tee, yellow shorts, ball", look: () => ({
    gender: "male", age: "kid", skin: SKIN2.medium, hair: HAIR2.black, hairStyle: "short",
    shirt: "#2E9E6E", lower: "shorts", pants: "#F2B705", prop: "ball" }) },
  // ---------- Ep7 · Tanya's Tin (home bakery, Kolkata · Christmas) ----------
  { id: "tanya-baker", name: "Tanya", role: "Home baker (~28), Kolkata · red top, cream apron with name patch, bun, jhumke", look: () => ({
    gender: "female", skin: SKIN2.wheat, hair: HAIR2.brown, hairStyle: "bun", jhumka: true, bangles: "#E7B53C",
    shirt: "#D62839", fullSleeves: true, over: "#FFF3E0", overType: "apron", patch: "TANYA", pants: "#3D405B", prop: "none" }) },
  { id: "tanya-maa", name: "Maa", role: "Tanya's mother (~58) · green saree with red border, cardigan, specs, grey bun", look: () => ({
    gender: "female", age: "old", skin: SKIN2.wheat, hair: HAIR2.grey, hairStyle: "bun", glasses: true, bangles: "#E7B53C",
    shirt: "#F4D35E", over: "#8C5A3C", overType: "sweater", lower: "saree", pants: "#2A9D8F", scarf: "#2A9D8F", border: "#D62839", prop: "none" }) },
  { id: "bakery-uncle", name: "D'Souza uncle", role: "Old Park Street baker · white hair, specs, white shirt, maroon vest, bow-tie look", look: () => ({
    gender: "male", age: "old", skin: SKIN2.fair, hair: HAIR2.white, hairStyle: "short", glasses: true, mustache: true,
    shirt: "#FFFFFF", fullSleeves: true, over: "#7A1F2B", overType: "vest", tie: "#1B4332", pants: "#3A3A48", prop: "none" }) },
  { id: "ghosh-aunty", name: "Ghosh aunty", role: "Neighbour / regular · red-white saree, shawl, bindi look", look: () => ({
    gender: "female", skin: SKIN2.medium, hair: HAIR2.black, hairStyle: "bun", bangles: "#D62839",
    shirt: "#D62839", lower: "saree", pants: "#FFFFFF", scarf: "#D62839", border: "#D62839", prop: "jhola" }) },
  { id: "dutta-dadu", name: "Dutta dadu", role: "Old man in the queue · cream kurta, brown shawl, monkey-cap look", look: () => ({
    gender: "male", age: "old", skin: SKIN2.wheat, hair: HAIR2.white, hairStyle: "bald", glasses: true,
    shirt: "#FFF8EA", fullSleeves: true, longTop: true, scarf: "#8C5A3C", lower: "dhoti", pants: "#FFFDF7", prop: "stick" }) },
  { id: "mitali", name: "Mitali", role: "College girl · mustard sweater, jeans, phone", look: () => ({
    gender: "female", skin: SKIN2.fair, hair: HAIR2.black, hairStyle: "long", jhumka: true,
    shirt: "#FFB703", fullSleeves: true, over: "#FFB703", overType: "sweater", pants: "#3A6EA5", prop: "phone" }) },
  { id: "arjun-xmas", name: "Arjun", role: "Young office man · green sweater, Santa-red scarf", look: () => ({
    gender: "male", skin: SKIN2.medium, hair: HAIR2.black, hairStyle: "short", stubble: true,
    shirt: "#2D6A4F", fullSleeves: true, over: "#2D6A4F", overType: "sweater", scarf: "#D62839", pants: "#2B2D42", prop: "none" }) },
  { id: "rimjhim", name: "Rimjhim", role: "Neighbour kid (~8) · red frock, pigtails", look: () => ({
    gender: "female", age: "kid", skin: SKIN2.medium, hair: HAIR2.black, hairStyle: "pigtails",
    shirt: "#E63946", print: "dots", printColor: "#FFFFFF", lower: "skirt", pants: "#E63946", prop: "none" }) },
];


export const castLook2 = (id: string, p: Palette2): Look2 => {
  const c = CAST2.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown cast id: ${id}`);
  return c.look(p);
};

export const CHAIWALA2 = (p: Palette2) => castLook2("chaiwala", p);
export const SALON_OWNER2 = (p: Palette2) => castLook2("salon-owner", p);
