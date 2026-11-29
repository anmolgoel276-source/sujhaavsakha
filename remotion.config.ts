// sujhaavsakha (channel "2") Remotion config — separate from hisaabdidi.
import { Config } from "@remotion/cli/config";

Config.setPublicDir("./public2"); // public2 links to characters2, backgrounds2, audio2, sfx2
Config.setVideoImageFormat("png"); // jpeg capture produced tiled glitch frames (see LESSONS2.md)
Config.setOverwriteOutput(true);

// In the cloud container, use the pre-installed Chromium (see LESSONS2.md).
import fs from "node:fs";
if (fs.existsSync("/opt/pw-browsers/chromium")) {
  Config.setBrowserExecutable("/opt/pw-browsers/chromium");
}
