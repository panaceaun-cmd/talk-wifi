#!/bin/bash
# Живые крики и стоны: записи Freedoom и LibreQuake (лицензия BSD, см. docs/NOTICES.md) → assets/duel/s-cryN.ogg
# bash cries.sh <папка с freedoom/ и LibreQuake/>
V=$1; O=$(dirname "$0")/../../android/app/src/main/assets/duel; F=$V/freedoom/sounds; L=$V/LibreQuake/lq1/sound
c() { # имя файл высота темп [отзвук]
  ffmpeg -v error -y -i "$2" -af "aresample=44100,highpass=f=90,rubberband=pitch=$3:tempo=$4:formant=shifted,silenceremove=start_periods=1:start_threshold=-45dB,aecho=0.9:0.5:${5:-38|71}:0.16|0.09,apad=pad_dur=0.15,areverse,afade=t=in:d=0.18,areverse,acompressor=threshold=-20dB:ratio=3:attack=3:release=80,loudnorm=I=-11:TP=-1:LRA=7,aresample=44100" -ac 1 -c:a libvorbis -q:a 4 "$O/s-$1.ogg"; }
c cry1 $F/dspldeth.wav 1 0.62
c cry2 $F/dspdiehi.wav 1 0.55
c cry3 $F/dspodth1.wav 1 1
c cry4 $F/dspodth2.wav 1 0.72
c cry5 $F/dspodth3.wav 1 0.7
c cry6 $F/dssgtdth.wav 1 0.95
c cry7 $L/soldier/death1.wav 0.93 0.95
c cry8 $L/knight/kdeath.wav 1 0.8
c cry9 $F/dspldeth.wav 0.8 0.55
c cry10 $F/dspdiehi.wav 0.82 0.6
c cry11 $F/dspodth3.wav 0.84 0.6
c cry12 $F/dspodth2.wav 1.14 0.6
c cry13 $L/soldier/pain1.wav 0.95 0.85
c cry14 $L/player/death4.wav 1 0.85
c ouch1 $F/dspopain.wav 1 0.9
c ouch2 $F/dsplpain.wav 1 1
c ouch3 $L/player/pain1.wav 1 0.85
c ouch4 $L/player/pain6.wav 1 0.85
