#!/bin/zsh
# The two looping timelapses in the process section, from the screen recordings
# in ../pocket-drum/videos/screen-recordings. Needs ffmpeg. Takes a few minutes.
#
#   zsh scripts/make-timelapses.sh
#
# - timelapse-code.mp4: coding-timelapse/dev-timelapse-1.mov and p2.mov merged
#   (39 min). Only keyframes are decoded (about one a second), and every other
#   one is kept: 39 minutes plays in 41 seconds, about 58× faster.
# - timelapse-blender.mp4: the four Blender recordings merged, cropped to 16:10,
#   at 2× speed.
# Both are 1280 px wide, silent H.264, with a poster image from one frame.
# 1280 px also keeps small on-screen text (URLs, chat titles) hard to read.
set -euo pipefail
SRC=${0:A:h}/../../pocket-drum/videos/screen-recordings
OUT=${0:A:h}/../public/video
mkdir -p $OUT

ffmpeg -v error -y -skip_frame nokey -i $SRC/coding-timelapse/dev-timelapse-1.mov -skip_frame nokey -i $SRC/coding-timelapse/p2.mov \
  -filter_complex "[0:v]select='not(mod(n\,2))',scale=1280:-2:flags=lanczos,setpts=N/(30*TB)[a];[1:v]select='not(mod(n\,2))',scale=1280:-2:flags=lanczos,setpts=N/(30*TB)[b];[a][b]concat=n=2:v=1:a=0,format=yuv420p[v]" \
  -map "[v]" -r 30 -an -c:v libx264 -preset slow -crf 30 -tune stillimage -movflags +faststart $OUT/timelapse-code.mp4

F="scale=1280:800:force_original_aspect_ratio=increase:flags=lanczos,crop=1280:800,setsar=1,fps=30,setpts=(PTS-STARTPTS)/2"
ffmpeg -v error -y -i $SRC/b3-signal-mockup-wireframe.mov -i $SRC/b3-monolith-mockup-blender-screenrec.mov \
  -i $SRC/b3-graphite-mockup-blender-process.mov -i $SRC/blender-process.mov \
  -filter_complex "[0:v]${F}[a];[1:v]${F}[b];[2:v]${F}[c];[3:v]${F}[d];[a][b][c][d]concat=n=4:v=1:a=0,fps=30,format=yuv420p[v]" \
  -map "[v]" -an -c:v libx264 -preset slow -crf 28 -movflags +faststart $OUT/timelapse-blender.mp4

# Posters: shown before the video loads, and instead of it with reduced motion.
ffmpeg -v error -y -ss 20 -i $OUT/timelapse-code.mp4 -frames:v 1 -q:v 4 $OUT/timelapse-code.jpg
ffmpeg -v error -y -ss 18 -i $OUT/timelapse-blender.mp4 -frames:v 1 -q:v 4 $OUT/timelapse-blender.jpg

for f in $OUT/*.mp4; do print "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) s, $(( $(stat -f %z $f) / 1024 )) KB"; done
