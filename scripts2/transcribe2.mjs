// Usage: npm run transcribe -- audio2/ep001.mp3 [language]   (language default: auto, e.g. "hi" or "en")
// Writes audio2/ep001.words2.json with word-by-word timings (milliseconds).
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { transcribe, toCaptions } from "@remotion/install-whisper-cpp";
import { WHISPER_PATH2, WHISPER_VERSION2, WHISPER_MODEL2 } from "./whisper-settings2.mjs";

const input = process.argv[2];
const language = process.argv[3] ?? "auto";
if (!input) { console.error("Give an audio file, e.g. audio2/ep001.mp3"); process.exit(1); }

// Whisper needs 16 kHz mono WAV, so convert first with Remotion's bundled ffmpeg.
const wav = path.join(WHISPER_PATH2, "tmp2.wav");
execSync(`npx remotion ffmpeg -y -i "${input}" -ar 16000 -ac 1 "${wav}"`, { stdio: "ignore" });

const result = await transcribe({
  inputPath: wav, whisperPath: WHISPER_PATH2, whisperCppVersion: WHISPER_VERSION2,
  model: WHISPER_MODEL2, tokenLevelTimestamps: true, language,
});
const { captions } = toCaptions({ whisperCppOutput: result });
const out = input.replace(/\.[^.]+$/, ".words2.json");
fs.writeFileSync(out, JSON.stringify(captions, null, 2));
console.log(`Saved ${captions.length} words to ${out}`);
