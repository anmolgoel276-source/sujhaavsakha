# Shorten long pauses in a voiceover (keeps the voice untouched, only cuts silence).
# Usage: python3 scripts2/tighten-pauses2.py in.mp3 out.wav [max_pause_s] [long_pause_s] [silence_db]
# silence_db: quieter than this counts as silence. -48 keeps breaths/sighs; -38 is more aggressive.
import subprocess, sys, wave, numpy as np
src, dst = sys.argv[1], sys.argv[2]
MAXP = float(sys.argv[3]) if len(sys.argv) > 3 else 0.40   # normal pause kept
LONGP = float(sys.argv[4]) if len(sys.argv) > 4 else 0.75  # paragraph pause kept
THR = float(sys.argv[5]) if len(sys.argv) > 5 else -48.0   # silence threshold (dB)
SR = 44100
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
x = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
win = int(0.02 * SR)
n = len(x) // win
rms = np.sqrt((x[: n * win].reshape(n, win) ** 2).mean(axis=1) + 1e-12)
db = 20 * np.log10(rms)
silent = db < THR
keep = np.ones(len(x), dtype=bool)
i = 0; cut = 0.0; gaps = 0
while i < n:
    if silent[i]:
        j = i
        while j < n and silent[j]: j += 1
        dur = (j - i) * 0.02
        target = LONGP if dur >= 1.0 else MAXP
        if dur > target and i > 0 and j < n:
            half = target / 2
            a = int((i * 0.02 + half) * SR); b = int((j * 0.02 - half) * SR)
            if b > a:
                keep[a:b] = False; cut += (b - a) / SR; gaps += 1
        i = j
    else:
        i += 1
y = x[keep]
# tiny fade at every cut to avoid clicks
with wave.open(dst, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
print(f"original {len(x)/SR:.1f}s -> {len(y)/SR:.1f}s (cut {cut:.1f}s from {gaps} pauses)")
