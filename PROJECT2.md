# PROJECT2 — sujhaavsakha

**Separation rule:** This project has nothing to do with hisaabdidi (the other channel). Don't reuse its characters, colours, layouts, backgrounds, music or files. Everything here ends in `2`.

## Channel
- **Name:** sujhaavsakha (Instagram)
- **Topic:** Short animated reels about what businesses get wrong, and what they can change to get more revenue, more customers walking in, and lower costs.
- **Format:** Vertical reel, 1080 × 1920, 30 fps. Composition IDs end in `-2` (e.g. `Ep001-2`; Remotion forbids underscores).
- **Language:** Mostly Hindi / Hinglish. On-screen text in simple Hinglish (Roman script) so it reads fast; key numbers in digits (₹, %).
- **Target viewer:** Small business owners in India and people planning to start one. Age 20–45 (core 25–40).
- **Typical length:** 60–120 s. Aim for ~75–90 s unless the story needs more.
- **Businesses we cover:** Chai stall, car wash, furniture showroom, restaurant, salon, cycle shop, book store, and more local small businesses.

## Goals (in order)
1. Build followers.
2. Get collaborations with businesses/brands.
3. Get paid advertisements.
4. Later: launch our own product and sell it through the channel.

## Episode structure (every reel)
1. **Hook (0–3 s):** A shocking line or visible loss, e.g. "Ye chai wala roz ₹800 gawa raha hai…"
2. **Problem (≈10–20 s):** What the business is doing wrong, shown in action.
3. **Story (≈20–40 s):** Mini story of the owner + customers and the impact (lost money, fewer customers, higher cost).
4. **Concept (≈15–25 s):** The simple business idea behind the fix (e.g. upselling, queue time, display).
5. **Solution (≈15–25 s):** Step-by-step fix + before/after numbers.
6. **CTA (last 3–5 s):** Follow / comment your business type / share with a shop owner.
- Show a small re-hook every ~20 s (new visual, number pop, or question) so people don't swipe away.

## Owner / business details
- _TBD (owner's name, contact for collaborations, product ideas)._

## Brand logo (files in /brand2) — CHOSEN: Option B · Advice Bubble
- Icon: teal circle + cream speech bubble + yellow bulb with a coral growth-arrow filament (`IconB` in `brand2/Logo2.tsx`). Profile picture: `brand2/logo-dp-b2.png`.
- Lockup (icon + name): `Lockup2` → "sujhaav" (plum #3D3355) + "sakha" (coral #FF8A5C), Baloo 2 ExtraBold; optional tagline "BUSINESS KA DOST" (teal). Files: `brand2/logo-lockup2.png`, `brand2/logo-lockup-tagline2.png`.
- Hindi wordmark: "सुझाव सखा" (`brand2/logo-wordmark2.png`).
- **Use in every reel:**
  1. Watermark: small pill (icon + name) top-left at y≈230, whole reel (`Watermark2` in `brand2/Outro2.tsx`). Keep scene titles clear of it.
  2. End card: 3-second animated outro (`Outro2`, 96 frames) after the CTA — icon pops, name slides in, tagline, "Follow karo".
  3. Reel cover (`brand2/CoverTemplate2.tsx`, one `COVER_EPNNN` entry per episode → `brand2/cover-epNNN_2.png`): cream background with soft mango sun-rays → logo lockup at top → 3-line hook from the episode's first 3 seconds (last line = the hard number, big coral with plum outline) → main character in a teal circle with the matching mood → plum episode pill "EP NN · title". All key content inside the middle 1080×1440 (profile-grid crop). Same layout idea as hisaabdidi, but sujhaavsakha colours only (never hisaabdidi's dark green/yellow).
- Rejected options (kept for reference): A · Kulhad Bulb, C · Vintage Stamp.

## Characters (files live in /characters2)
- **Sakha (main guide, male) — VOICE ONLY, never shown on screen.** Explains every episode from start to finish. Voice: warm, natural, human-sounding male Hindi/Hinglish voice, like a friendly elder brother / business dost. Voice is generated with **ElevenLabs** (AI). On screen he appears only through captions — **no "Sakha" label or icon**.
- **Business owner (new every episode):** Male or female. Clothes, props and personality match their business (e.g. chai wala: vest/gamcha, kettle; salon owner: apron, scissors; furniture showroom: formal shirt; car wash: rubber boots, hose).
- **Recurring cast** (`characters2/cast2.ts`, preview: `storyboards2/options2/cast-sheet2.png`):
  - Everyday people: Dadaji (old man), Dadi (old lady), Rohan (office-going man), Priya (smart working woman), Ananya (student), Chintu (kid boy), Pinky (kid girl).
  - Business owners: Ramesh (chai stall), Sunita (salon), Bunty (car wash), Gupta ji (furniture showroom), Imran (restaurant/chef), Harpal (cycle shop), Meera (book store).
  - Use as many characters as a reel needs. New owners/customers are added to cast2.ts per reel (mix hair, clothes, props, age: kid/adult/old).
- **Character colour rules:** bright, vibrant clothes; every person has their own skin tone (fair / wheatish / medium / dusky / deep) and own colours — clothes are NOT tied to the episode palette.
- **Indian look:** dress and props match Indian life — kurta, kurti, salwar-kameez with dupatta, saree with border, dhoti, Nehru jacket, gamcha, turban, frock; bangles, jhumkas, bindi, jhola, newspaper, walking stick.
- No wristwatches on any character (user rule).
- Tilak is not a default accessory — only when asked or the story needs it.
- All on-screen characters share one simple cartoon style. Code: `characters2/Person2.tsx`. Style: C (`style="vintage"`).

## Style rules
- **Character look:** perfectly round faces, THIN outlines (never thick/bold), nostalgic feel (rosy cheeks, gentle smiles, soft ink colour instead of pure black, light paper grain). Rejected: flat no-outline, bold thick-outline, doodle-offset styles.
- **Colours:** light backgrounds + a bit vibrant/cheerful accents, still eye-soothing. No dark backgrounds, no pure black text. Rejected: dark teal/indigo/deep green sets, and the too-muted pastel sets (Sandal & Sage, Powder Blue Chai, Rose Mitti).
- **Chosen character style: C · "90s TV Cartoon"** — `Person2 style="vintage"`: plum-grey thin ink, oval shiny eyes, soft side shadows, rosy cheeks.
- **Palettes: all 4 kept, chosen by business category** (code: `paletteFor2(category)` in `src2/palettes2.ts`):
  | Palette | Category | Examples |
  |---|---|---|
  | 1 · Mango Lassi | food | chai stall, restaurant, sweet shop, juice centre |
  | 2 · Holi Pastel | lifestyle | salon, boutique, gift shop, tailor |
  | 3 · Nimbu Pani | retail | cycle shop, book store, kirana, stationery |
  | 4 · Aasmaan | services | car wash, furniture showroom, mobile repair, gym |
- Brand stays consistent across palettes: same character style, caption style, font and layout in every episode. **Background style (chosen): Illustrated + Storybook depth** — detailed shop drawings, far layer softly blurred, warm light wash, paper grain, soft vignette; no big blurry foreground blobs. Shop signs/text always on the sharp (near) layer. Code: `backgrounds2/scenes2.tsx` (chai stall, salon, car wash, furniture, restaurant, cycle shop, book store); preview: `storyboards2/options2/background-set2.png`. Fonts, music/SFX mood: _TBD_.
- Captions: word-by-word, timed with Whisper, Baloo 2 ExtraBold 56 px in a cream rounded box (not bigger).
- Safe zones: keep text out of the top ~220 px and bottom ~380 px (Instagram UI covers them).

## Script rules (every episode)
- **Language:** Hinglish that is mostly Hindi (~80% Hindi words: grahak, dukaan, saamaan, kamai, daam). English only where people really say it (cafe, photo, Instagram, packing). Concept names may stay in English but always get a Hindi meaning (e.g. Expectation Effect — "ummeed ka asar").
- **Voiceover file:** Devanagari version for ElevenLabs + Roman version for captions, in `audio2/epNNN_2_vo.txt`.
- **1 · Hook (first 3 seconds):** open on the main character's specific pain with a hard number, so scrollers stop. Pattern: *"[X saal] se [kaam] kar raha hai [Naam]... aur munafa? Roz ka sirf ₹[Y]."* Big number on screen + strong sound hit. No intro, no general questions to the viewer, no gimmicks.
- **Make it touchy:** give the owner a human stake (loan/EMI, family, sleepless nights) and a relatable "aha" moment the viewer has lived themselves (e.g. picking the middle thaali).
- **2 · Story — pehle:** the owner's daily struggle, what's good about the business, what's going wrong, the maths behind the low profit (bikri − kharcha = munafa), then tension (competitor, loss, a question in the owner's mind) and a turning point (a customer/character gives the insight).
- **Order (user rule from Ep2):** Hook → Pehle → Turning point (aha) → **Concept right here** (it answers the aha question) → Badlaav (owner applies it) → Result → Closing line + CTA.
- **3 · Story — badlaav:** what exactly changed (numbered), what did NOT change, cost of the change, and the result with numbers.
- **4 · Concept:** name → simple Hindi meaning → **who coined/discovered it** (name + institution, e.g. "Stanford ke professor Itamar Simonson") → one punchy line on the customer's psychology (e.g. "Log mehenga nahi — samajhdaar dikhna chahte hain") → the real study told as a 2–3 beat mini-story (before → change → result). Cite the paper + year in the storyboard.
- **5 · No step-by-step solution section** (no "Aap bhi ye teen kaam kijiye" cards) — user rule from Ep2. The story itself shows the fix; put the honesty point inside the story; end with one warm, emotional takeaway line.
- **6 · Closing line + CTA:** one heartfelt takeaway (e.g. "Grahak ko sasta nahi… sahi option chahiye hota hai") → a question the viewer can answer in comments → follow.
- Numbers are example figures unless the user gives real ones; mark them "example" in the storyboard. Never invent statistics like "90% dukaandaar".
- Length: **90–100 s max** (user rule from Ep2). Measured ≈ 2.9 Roman words per second after the usual speed-up → aim for 260–285 words. Count words before sharing a script.

## Episode workflow
1. Read LESSONS2.md.
2. Script FIRST (captions + ElevenLabs text) → user reviews/finalises → ONLY THEN storyboard `storyboards2/epNNN_2.md` (detailed characters, props and backgrounds in every scene); voiceover text → `audio2/epNNN_2_vo.txt` (Devanagari + Roman, same word count per paragraph) and `audio2/epNNN_2_elevenlabs.txt` (Devanagari + emotion tags, no pause tags).
3. User generates the voice in ElevenLabs (Eleven v3) → save as `audio2/epNNN_2_raw.mp3`.
4. Fit to length: `python3 scripts2/tighten-pauses2.py audio2/epNNN_2_raw.mp3 /tmp/x.wav 0.40 0.75 -48` (keeps sighs) → `ffmpeg -i /tmp/x.wav -af atempo=1.2 audio2/epNNN_2.mp3` (pick the factor that lands within 90–100 s; skip the pause-trim if pauses are already short) and always add `loudnorm=I=-16:TP=-1.5:LRA=11` for phone loudness.
5. Word timings: `python3 scripts2/chunk-transcribe2.py audio2/epNNN_2.mp3 whisper2/epNNN_chunks.json small hi` → `python3 scripts2/align2.py whisper2/epNNN_chunks.json audio2/epNNN_2_vo.txt episodes2/epNNN_2/words2.json`.
6. Build scenes → `episodes2/epNNN_2/EpNNN_2.tsx` (animations triggered by spoken words), register in `src2/Root2.tsx` as `EpNNN-2`.
7. Check stills, then render → `renders2/epNNN_2.mp4`.

## Folders
| Folder | What goes in it |
|---|---|
| characters2/ | Character art and character components |
| backgrounds2/ | Background images / scenes |
| episodes2/ | Code for each episode |
| audio2/ | Voiceovers (+ their word-timing files) |
| sfx2/ | Sound effects and music |
| storyboards2/ | Scripts and scene-by-scene plans |
| renders2/ | Finished MP4 reels |
| src2/ | Shared project code (Root2.tsx, config2.ts) |
| scripts2/ | Helper tools (Whisper install, transcribe) |
| whisper2/ | Whisper.cpp program + model (not saved to git, ~1.5 GB) |
