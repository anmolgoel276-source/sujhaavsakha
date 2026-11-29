# Slow down one stretch of a voiceover (pitch kept) and shift the word timings to match.
# Cuts by exact sample positions (ffmpeg -ss/-to seeking on mp3 cut the WRONG stretches → repeated words).
# Usage: python3 scripts2/slow-segment2.py in.mp3 out.mp3 words2.json <startMs> <endMs> <factor e.g. 0.75> [pauseAfterMs] [--audio-only]
import subprocess, sys, json, tempfile, wave, numpy as np
src, dst, wfile, a, b, factor = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5]), float(sys.argv[6])
pause = int(sys.argv[7]) if len(sys.argv) > 7 and not sys.argv[7].startswith("--") else 0
audio_only = "--audio-only" in sys.argv
SR = 44100
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
x = np.frombuffer(raw, dtype=np.int16)
ia, ib = int(a / 1000 * SR), int(b / 1000 * SR)
tmp = tempfile.mkdtemp()
with wave.open(f"{tmp}/mid.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(x[ia:ib].tobytes())
slow = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{tmp}/mid.wav", "-af", f"atempo={factor}", "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
mid = np.frombuffer(slow, dtype=np.int16)
gap = np.zeros(int(pause / 1000 * SR), dtype=np.int16)
y = np.concatenate([x[:ia], mid, gap, x[ib:]])
with wave.open(f"{tmp}/out.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{tmp}/out.wav", "-b:a", "192k", dst], check=True)
delta = (len(mid) - (ib - ia) + len(gap)) / SR * 1000
if not audio_only:
    words = json.load(open(wfile, encoding="utf-8"))
    for wd in words:
        for k in ("startMs", "endMs"):
            t = wd[k]
            if t >= b: wd[k] = int(t + delta)
            elif t > a: wd[k] = int(a + (t - a) / factor)
    json.dump(words, open(wfile, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"slowed {a}-{b} ms x{factor} + {pause} ms pause; later audio shifted by {int(delta)} ms; length {len(y)/SR:.2f}s")
