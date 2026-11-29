import subprocess, numpy as np, sys
W,H=54,96
raw=subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-vf",f"scale={W}:{H}","-f","rawvideo","-pix_fmt","gray","-"],capture_output=True,check=True).stdout
fr=np.frombuffer(raw,dtype=np.uint8).reshape(-1,H,W).astype(np.float32)
d=np.abs(np.diff(fr,axis=0)).mean(axis=(1,2))
bad=[i for i in range(1,len(fr)-1) if d[i-1]>12 and d[i]>12 and np.abs(fr[i-1]-fr[i+1]).mean()<d[i-1]*0.5]
print(sys.argv[1].split('/')[-1], "frames:",len(fr),"glitches:",len(bad), bad[:10])
