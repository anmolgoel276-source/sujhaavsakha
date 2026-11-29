// Shared Whisper settings for sujhaavsakha. Kept in its own folder (whisper2/).
import path from "node:path";
export const WHISPER_PATH2 = path.join(process.cwd(), "whisper2");
export const WHISPER_VERSION2 = "1.5.5";
// "medium" handles Hindi/Hinglish well. Use "small" if speed matters more than accuracy.
export const WHISPER_MODEL2 = "medium";
