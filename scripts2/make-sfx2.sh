#!/usr/bin/env bash
# Generates simple, original sound effects for sujhaavsakha into sfx2/ (no downloads, no licences needed).
set -e
cd "$(dirname "$0")/../sfx2"
F="ffmpeg -y -v error"
# soft whoosh: filtered noise swelling in and out
$F -f lavfi -i "anoisesrc=d=0.5:c=pink:a=0.5" -af "highpass=f=400,lowpass=f=3000,afade=t=in:d=0.2,afade=t=out:st=0.25:d=0.25,volume=0.6" whoosh2.wav
# ding: bright bell
$F -f lavfi -i "aevalsrc='0.5*sin(2*PI*1320*t)*exp(-4*t)+0.25*sin(2*PI*2640*t)*exp(-6*t)':d=1.0" ding2.wav
# pop: quick pitch drop
$F -f lavfi -i "aevalsrc='0.7*sin(2*PI*(900-700*t*8)*t)*exp(-25*t)':d=0.18" pop2.wav
# cash ching: two high bells + noise sparkle
$F -f lavfi -i "aevalsrc='0.4*sin(2*PI*2093*t)*exp(-5*t)+0.35*sin(2*PI*2637*t)*exp(-5*(t-0.08))*gte(t,0.08)':d=0.9" -f lavfi -i "anoisesrc=d=0.15:c=white:a=0.15" -filter_complex "[1]highpass=f=5000,afade=t=out:d=0.15[n];[0][n]amix=inputs=2:duration=first" ching2.wav
# deep drum hit
$F -f lavfi -i "aevalsrc='0.9*sin(2*PI*(110-60*t)*t)*exp(-7*t)':d=0.8" drum2.wav
# camera click
$F -f lavfi -i "anoisesrc=d=0.08:c=white:a=0.6" -af "highpass=f=2000,afade=t=out:d=0.08" click2.wav
# stamp thud
$F -f lavfi -i "aevalsrc='0.8*sin(2*PI*(180-120*t)*t)*exp(-18*t)':d=0.3" -f lavfi -i "anoisesrc=d=0.1:c=brown:a=0.4" -filter_complex "[1]afade=t=out:d=0.1[n];[0][n]amix=inputs=2:duration=first" stamp2.wav
# soft "meh" tone (two descending notes)
$F -f lavfi -i "aevalsrc='0.35*sin(2*PI*392*t)*lt(t,0.25)*exp(-3*t)+0.35*sin(2*PI*330*(t-0.25))*gte(t,0.25)*exp(-3*(t-0.25))':d=0.8" meh2.wav
# twinkle (idea)
$F -f lavfi -i "aevalsrc='0.25*sin(2*PI*1568*t)*exp(-6*t)+0.25*sin(2*PI*2093*(t-0.1))*gte(t,0.1)*exp(-6*(t-0.1))+0.25*sin(2*PI*2637*(t-0.2))*gte(t,0.2)*exp(-6*(t-0.2))':d=1.0" twinkle2.wav
# tick (count-up)
$F -f lavfi -i "aevalsrc='0.4*sin(2*PI*1800*t)*exp(-60*t)':d=0.06" tick2.wav
ls
