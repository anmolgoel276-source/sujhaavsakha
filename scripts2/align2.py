# Align Whisper word timings (Devanagari) to our script, then give each Roman caption word its time.
# Usage: python3 scripts2/align2.py <whisper words json> audio2/epNNN_2_vo.txt episodes2/epNNN_2/words2.json
# Best input: raw whisper.cpp JSON from `main -l hi -ml 1 -sow -oj` (whole Hindi words; token mode breaks Devanagari).
import json, re, sys, difflib, unicodedata
wfile, vofile, out = sys.argv[1:4]
t = open(vofile, encoding="utf-8").read()
dev = t.split("========== DEVANAGARI (paste this) ==========")[1].split("========== ROMAN")[0].strip().split("\n\n")
rom = t.split("========== ROMAN (captions) ==========")[1].strip().split("\n\n")

def words(p):  # same splitting for both scripts (keeps punctuation on the word)
    return [w for w in re.split(r"\s+", p.replace("—", " ").replace("...", "… ").strip()) if re.search(r"\w", w)]

def norm(w):
    w = unicodedata.normalize("NFC", w)
    w = w.replace("़", "")  # drop nukta
    return re.sub(r"[^\w]", "", w)

D, R, P = [], [], []
for pi, (d, r) in enumerate(zip(dev, rom)):
    dw, rw = words(d), words(r)
    assert len(dw) == len(rw), f"paragraph {pi+1}: {len(dw)} vs {len(rw)}"
    D += dw; R += rw; P += [pi] * len(dw)

caps = json.load(open(wfile, encoding="utf-8", errors="replace"))
if isinstance(caps, dict) and "words" in caps:  # output of scripts2/chunk-transcribe2.py (recommended)
    caps = caps["words"]
elif isinstance(caps, dict) and "transcription" in caps:  # raw whisper.cpp -oj output (-ml 1 -sow = one word per segment)
    caps = [{"text": seg["text"].strip(), "startMs": seg["offsets"]["from"], "endMs": seg["offsets"]["to"]} for seg in caps["transcription"]]
W = [c for c in caps if norm(c["text"])]
wn = [norm(c["text"]) for c in W]
dn = [norm(x) for x in D]

# character-level fuzzy alignment: map each whisper word to script words via matching blocks on joined strings
starts = [None] * len(D); ends = [None] * len(D)
sm = difflib.SequenceMatcher(None, dn, wn, autojunk=False)
for a, b, n in sm.get_matching_blocks():
    for k in range(n):
        starts[a + k] = W[b + k]["startMs"]; ends[a + k] = W[b + k]["endMs"]
# fuzzy pass for unmatched words: nearest whisper word with high similarity within a window
for i in range(len(D)):
    if starts[i] is not None: continue
    prev = max([j for j in range(i) if starts[j] is not None], default=None)
    lo = 0 if prev is None else next(k for k, c in enumerate(W) if c["startMs"] >= starts[prev])
    best, bk = 0, None
    for k in range(lo, min(lo + 6, len(W))):
        r = difflib.SequenceMatcher(None, dn[i], wn[k]).ratio()
        if r > best: best, bk = r, k
    if bk is not None and best >= 0.5 and (prev is None or W[bk]["startMs"] >= starts[prev]):
        starts[i] = W[bk]["startMs"]; ends[i] = W[bk]["endMs"]
# interpolate anything still missing
known = [i for i in range(len(D)) if starts[i] is not None]
for i in range(len(D)):
    if starts[i] is not None: continue
    a = max([k for k in known if k < i], default=None); b = min([k for k in known if k > i], default=None)
    if a is None: starts[i] = 0; ends[i] = starts[b]
    elif b is None: starts[i] = ends[a]; ends[i] = ends[a] + 300
    else:
        frac = (i - a) / (b - a); starts[i] = int(ends[a] + (starts[b] - ends[a]) * frac); ends[i] = starts[i] + 250
# enforce monotonic
for i in range(1, len(D)):
    if starts[i] < starts[i - 1]: starts[i] = starts[i - 1] + 1
    ends[i] = max(ends[i], starts[i] + 80)
matched = sum(1 for i in range(len(D)) if i in known)
res = [{"text": R[i], "dev": D[i], "para": P[i], "startMs": int(starts[i]), "endMs": int(ends[i])} for i in range(len(D))]
json.dump(res, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"{len(D)} words, {matched} matched directly/fuzzy, {len(D)-matched} interpolated -> {out}")

# ---- post-fix: spread words that Whisper squashed onto (almost) the same start time ----
words = json.load(open(out, encoding="utf-8"))
i = 0
while i < len(words):
    j = i
    while j + 1 < len(words) and abs(words[j + 1]["startMs"] - words[i]["startMs"]) <= 30: j += 1
    if j > i:
        lo = words[i - 1]["endMs"] + 60 if i > 0 else words[i]["startMs"]
        hi = max(words[j]["endMs"], (words[j + 1]["startMs"] - 40) if j + 1 < len(words) else words[j]["endMs"])
        lens = [len(x["text"]) for x in words[i:j + 1]]; t = lo
        for k, x in enumerate(words[i:j + 1]):
            d = (hi - lo) * lens[k] / sum(lens); x["startMs"] = int(t); x["endMs"] = int(t + d); t += d
    i = j + 1
json.dump(words, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("post-fix: spread squashed word runs")
