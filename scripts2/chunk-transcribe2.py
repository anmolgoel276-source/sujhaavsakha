# Word timings for a voiceover by transcribing short chunks (split at silences) with whisper.cpp.
# Avoids timing drift that whole-file transcription shows on long Hindi audio.
# Usage: python3 scripts2/chunk-transcribe2.py audio2/ep001_2.mp3 whisper2/ep001_chunks.json [model] [lang]
import subprocess, sys, json, os, numpy as np, wave
src, out = sys.argv[1], sys.argv[2]
model = sys.argv[3] if len(sys.argv) > 3 else "small"
lang = sys.argv[4] if len(sys.argv) > 4 else "hi"
SR = 16000
tmp = os.path.join(os.path.dirname(out), "chunks2"); os.makedirs(tmp, exist_ok=True)
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
x = np.frombuffer(raw, dtype=np.int16)
xf = x.astype(np.float32) / 32768
win = int(0.01 * SR); n = len(xf) // win
db = 20 * np.log10(np.sqrt((xf[: n * win].reshape(n, win) ** 2).mean(1) + 1e-12))
sil = db < -45
# split at the middle of silences >= 0.25 s, keeping chunks between ~2 and ~12 s
cuts = [0.0]; i = 0
while i < n:
    if sil[i]:
        j = i
        while j < n and sil[j]: j += 1
        if (j - i) >= 25:
            mid = (i + j) / 2 / 100
            if mid - cuts[-1] >= 2.0: cuts.append(mid)
        i = j
    else: i += 1
cuts.append(len(xf) / SR)
words = []
for k in range(len(cuts) - 1):
    a, b = cuts[k], cuts[k + 1]
    seg = x[int(a * SR): int(b * SR)]
    p = os.path.join(tmp, f"c{k:03d}.wav")
    with wave.open(p, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(seg.tobytes())
    subprocess.run(["./whisper2/main", "-m", f"whisper2/ggml-{model}.bin", "-f", p, "-l", lang, "-ml", "1", "-sow", "-oj", "-of", p[:-4], "-t", "4"], capture_output=True, check=True)
    d = json.load(open(p[:-4] + ".json", encoding="utf-8", errors="replace"))
    for s in d["transcription"]:
        t = s["text"].strip()
        if t:
            words.append({"text": t, "startMs": int(a * 1000 + s["offsets"]["from"]), "endMs": int(a * 1000 + s["offsets"]["to"]), "chunk": k})
    print(f"chunk {k+1}/{len(cuts)-1}: {a:.1f}-{b:.1f}s  {' '.join(s['text'].strip() for s in d['transcription'])[:70]}", flush=True)
json.dump({"chunks": cuts, "words": words}, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"saved {len(words)} words from {len(cuts)-1} chunks -> {out}")
