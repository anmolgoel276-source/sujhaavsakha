# LESSONS2 — sujhaavsakha

Read this file before starting any new episode. Add one line each time we fix a mistake.
Format: `- YYYY-MM-DD — what went wrong → what to do instead`

- 2026-11-29 — Whisper model download failed (blocked server us.gcp.cdn.hf.co) → download it with curl from huggingface.co into whisper2/, then re-run `npm run whisper:install`.
- 2026-11-29 — Remotion couldn't find a browser in the cloud container → remotion.config.ts uses /opt/pw-browsers/chromium when it exists.
- 2026-11-29 — Tilak was added to several characters by default → tilak is NOT a default; use it only when the user asks or the story needs it.
- 2026-11-29 — Ep1 script v1 rejected: gimmicky hook, problem not explained at the start, story/concept unclear, too much English → follow "Script rules" in PROJECT2.md (real problem first, clear pehle → badlaav story, concept with Hindi meaning + why, 3 steps, mostly Hindi).
- 2026-11-29 — Ep1 script v2 rejected: opened with a general question to the viewer, not the character's pain → first 3 s = main character + specific pain + hard number (e.g. "12 saal se chai bech raha hai Ramesh… munafa sirf ₹300 roz"), then straight into the story.
- 2026-11-29 — Ep1 ElevenLabs v3 voice came out 3:06 (limit 2:00): [long pause]/[short pause] tags added ~1–2 s each and the voice read slowly → use NO pause tags (rely on "..." and "—"), set ElevenLabs Speed ~1.1–1.15, and check length; scripts2/tighten-pauses2.py can trim leftover long pauses.
- 2026-11-29 — Remotion rejected composition id "Ep001_2" (underscores not allowed) → use "Ep001-2" style ids.
- 2026-11-29 — Whisper on the whole Hindi file gave broken Devanagari tokens (token mode) and drifting timings (small model) → use `python3 scripts2/chunk-transcribe2.py audio2/epNNN_2.mp3 whisper2/epNNN_chunks.json small hi` (short chunks split at pauses, whole-word mode) then `python3 scripts2/align2.py whisper2/epNNN_chunks.json audio2/epNNN_2_vo.txt episodes2/epNNN_2/words2.json` (Ep1: 346/362 words matched).
- 2026-11-29 — Ep1 render had 61 tiled/scrambled glitch frames → capture frames as PNG (remotion.config.ts), never put CSS `filter: blur()` or `transform: scale()` on a full-screen background scene (blur/zoom characters or small layers only), and scan renders for one-frame glitches before sharing; leftover single bad frames can be patched with `python3 scripts2/fix-frames2.py in.mp4 out.mp4 <frame numbers>`.
- 2026-11-29 — Ep1 v1: backgrounds flickered (SVG blur/grain filters re-drawn every frame, far buildings appearing/disappearing) → render every background ONCE to a PNG (`episodes2/epNNN_2/backgrounds.tsx` + `node scripts2/render-bgs2.mjs epNNN`) and use `<Img>` in the episode; never draw filtered SVG backgrounds live.
- 2026-11-29 — Ep1 v1: screen blinked to an empty background at every scene change (each scene faded in from nothing) → overlap scenes and cross-fade (next scene starts on top while the previous one keeps playing ~10 frames).
- 2026-11-29 — Ep1 v1: characters looked like they were floating (feet above the floor line, no shadow, up-down bobbing) → customers stand ON the ground (feet ≈ y 1575) with a soft shadow; shop owners stand BEHIND their counter (back layer → owner → counter front layer); use gentle breathing instead of bobbing.
- 2026-11-29 — Ep1 v1: clock scene jumped from night straight to day → fade overlays (night, dim) out before a scene ends.
- 2026-11-29 — Share a LOW-RES preview first (`--scale=0.5 --crf=28`, renders2/epNNN_2_preview.mp4) for approval; render full quality only after the user approves.
- 2026-11-29 — Ep1 review: brand logo was missing → every reel shows the Watermark2 pill (icon + "sujhaavsakha") top-left at y≈140, and all top text/cards start below y≈280 so nothing overlaps or gets cut.
- 2026-11-29 — Ep1 review: "phir bhi lambi line" felt rushed after the 1.2× speed-up → slow key punchlines back down with `python3 scripts2/slow-segment2.py audio2/epNNN_2.mp3 episodes2/epNNN_2/words2.json <startMs> <endMs> 0.75 250` (it also shifts all later word timings).
- 2026-11-29 — Ep1 review: Priya held a phone for no reason → props only when the story needs them (cast default for Priya is now no prop).
- 2026-11-29 — Ep1 review: price change just swapped ₹10→₹20 → show the old price, strike it through on the spoken word, then pop the new price (before → after must be visible).
- 2026-11-29 — Ep1 review: "5×" stamp came late and step 2 card came early — Whisper mis-timed "Paanch" and squashed "Ek…ko" onto one timestamp → after aligning, check the timing of every word that triggers an animation (numbers, steps, punchlines); align2.py now spreads squashed word runs automatically; fix individual words in words2.json if needed.
- 2026-11-29 — Ep1 review: captions were too big → caption font 56 px (box padding 10/26, 3 px border); keep this size for all episodes.
- 2026-11-29 — Ep1 review: "₹20" popped on the last word of a scene and was cut off by the next scene → when a reveal lands on the last word of a paragraph, delay the next scene cut ~0.8 s (paraStart(n) + 26) so the reveal stays on screen.
- 2026-11-29 — Ep1 review: after slowing "phir bhi lambi line", the audio replayed "cheeni, gas" and repeated "meri chai sasti…" — ffmpeg -ss/-to seeking on mp3 cut the wrong stretches → scripts2/slow-segment2.py now cuts by exact sample positions; ALWAYS re-transcribe the edited stretch (whisper on ~10 s around it) to confirm no words are repeated or missing.
- 2026-11-29 — Ep1 review: "₹20" felt late because Sakha pauses before "bees" ("daam kiya… bees") → reveals should land at the START of a dramatic pause, not after it.
- 2026-11-29 — Ep1 review: "Chai wahi thi" screen changed late (an extra delay was left on the scene cut) → scene cuts sit exactly on the first word of their line; only add a hold when a reveal would otherwise be cut off.
- 2026-11-29 — Cover hook text: CSS -webkit-text-stroke drew stray lines inside Baloo 2 letters (r, k, y, s) → outline big text with 8 text-shadows instead.
- 2026-12-05 — Words-per-second estimate was too high (3.2) → Ep1 measured ≈ 2.9 Roman words/s after the usual speed-up; 1:30 reel ≈ 260–280 words.
