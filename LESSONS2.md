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
