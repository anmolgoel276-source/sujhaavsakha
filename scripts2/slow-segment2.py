# Slow down one stretch of a voiceover (pitch kept) and shift the word timings to match.
# Usage: python3 scripts2/slow-segment2.py audio.mp3 words2.json <startMs> <endMs> <factor e.g. 0.75> [pauseAfterMs]
import subprocess, sys, json, os, tempfile
audio, wfile, a, b, factor = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), float(sys.argv[5])
pause = int(sys.argv[6]) if len(sys.argv) > 6 else 0
tmp = tempfile.mkdtemp()
def run(*args): subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)
run("-i", audio, "-to", f"{a/1000}", "-ar", "44100", "-ac", "1", f"{tmp}/p1.wav")
run("-i", audio, "-ss", f"{a/1000}", "-to", f"{b/1000}", "-af", f"atempo={factor}", "-ar", "44100", "-ac", "1", f"{tmp}/p2.wav")
run("-f", "lavfi", "-i", f"anullsrc=r=44100:cl=mono", "-t", f"{max(pause,1)/1000}", f"{tmp}/p3.wav")
run("-i", audio, "-ss", f"{b/1000}", "-ar", "44100", "-ac", "1", f"{tmp}/p4.wav")
open(f"{tmp}/list.txt", "w").write("".join(f"file '{tmp}/p{i}.wav'\n" for i in (1, 2, 3, 4)))
out = audio.replace(".mp3", ".slow.mp3")
run("-f", "concat", "-safe", "0", "-i", f"{tmp}/list.txt", "-b:a", "192k", out)
os.replace(out, audio)
stretch = (b - a) / factor - (b - a)
delta = stretch + max(pause, 1)
words = json.load(open(wfile, encoding="utf-8"))
for w in words:
    for k in ("startMs", "endMs"):
        t = w[k]
        if t >= b: w[k] = int(t + delta)
        elif t > a: w[k] = int(a + (t - a) / factor)
json.dump(words, open(wfile, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"slowed {a}-{b} ms by x{factor}, added {pause} ms pause; later words shifted by {int(delta)} ms")
