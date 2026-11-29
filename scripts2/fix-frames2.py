# Replace single glitched frames in a rendered video with the previous frame (keeps original audio).
# Usage: python3 scripts2/fix-frames2.py in.mp4 out.mp4 2274 2287 ...
import subprocess, sys
src, dst, *bad = sys.argv[1:]
bad = set(int(b) for b in bad)
W, H = 1080, 1920; size = W * H * 3
dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", src, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "30", "-i", "-",
                        "-i", src, "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", dst], stdin=subprocess.PIPE)
prev = None; i = 0
while True:
    fr = dec.stdout.read(size)
    if len(fr) < size: break
    if i in bad and prev is not None: fr = prev
    enc.stdin.write(fr); prev = fr; i += 1
enc.stdin.close(); enc.wait(); dec.wait()
print(f"wrote {i} frames, replaced {len(bad)} -> {dst}")
