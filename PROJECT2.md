# PROJECT2 — sujhaavsakha

**Separation rule:** This project has nothing to do with hisaabdidi (the other channel). Don't reuse its characters, colours, layouts, backgrounds, music or files. Everything here ends in `2`.

## Channel
- **Name:** sujhaavsakha (Instagram)
- **Topic:** Short animated reels about what businesses get wrong, and what they can change to get more revenue, more customers walking in, and lower costs.
- **Format:** Vertical reel, 1080 × 1920, 30 fps. Composition IDs end in `2` (e.g. `Ep001_2`).
- **Language:** _TBD (Hindi / Hinglish / English?)_
- **Target viewer:** _TBD (e.g. small shop owners, restaurants, salons, D2C brands)_
- **Typical length:** _TBD (e.g. 30–60 s)_

## Owner / business details
- _TBD — to be filled from your prompts._

## Characters (files live in /characters2)
- _TBD — no characters designed yet._

## Style rules
- _TBD — colours, fonts, caption style, background style, music/SFX mood._
- Safe zones: keep text out of the top ~220 px and bottom ~380 px (Instagram UI covers them).

## Episode workflow
1. Read LESSONS2.md.
2. Script + storyboard → /storyboards2/epNNN2.md
3. Voiceover → /audio2/epNNN2.mp3, then `npm run transcribe -- audio2/epNNN2.mp3` → word timings (`.words2.json`)
4. Build scene code → /episodes2/epNNN2/
5. Render → /renders2/epNNN2.mp4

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
