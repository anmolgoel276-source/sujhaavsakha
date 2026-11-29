import { installWhisperCpp, downloadWhisperModel } from "@remotion/install-whisper-cpp";
import { WHISPER_PATH2, WHISPER_VERSION2, WHISPER_MODEL2 } from "./whisper-settings2.mjs";

await installWhisperCpp({ to: WHISPER_PATH2, version: WHISPER_VERSION2 });
await downloadWhisperModel({ model: WHISPER_MODEL2, folder: WHISPER_PATH2 });
console.log("Whisper ready in", WHISPER_PATH2);
